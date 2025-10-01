from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from src.models.user import db, User
from src.models.problem import Problem, ProblemVote, ProblemImage
from src.models.comment import Comment
from datetime import datetime
import os

problems_bp = Blueprint('problems', __name__)

@problems_bp.route('/problems', methods=['GET'])
@cross_origin()
def get_problems():
    """Listar problemas com filtros e paginação"""
    try:
        # Parâmetros de query
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        category = request.args.get('category')
        urgency = request.args.get('urgency')
        status = request.args.get('status')
        city = request.args.get('city')
        sort_by = request.args.get('sort_by', 'created_at')  # created_at, votes_count, comments_count
        order = request.args.get('order', 'desc')  # asc, desc
        
        # Query base
        query = Problem.query
        
        # Aplicar filtros
        if category:
            query = query.filter(Problem.category == category)
        if urgency:
            query = query.filter(Problem.urgency == urgency)
        if status:
            query = query.filter(Problem.status == status)
        if city:
            query = query.filter(Problem.location.contains(city))
        
        # Aplicar ordenação
        if sort_by == 'votes_count':
            if order == 'desc':
                query = query.order_by(Problem.votes_count.desc())
            else:
                query = query.order_by(Problem.votes_count.asc())
        elif sort_by == 'comments_count':
            if order == 'desc':
                query = query.order_by(Problem.comments_count.desc())
            else:
                query = query.order_by(Problem.comments_count.asc())
        else:  # created_at
            if order == 'desc':
                query = query.order_by(Problem.created_at.desc())
            else:
                query = query.order_by(Problem.created_at.asc())
        
        # Paginação
        problems = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'success': True,
            'problems': [problem.to_dict() for problem in problems.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': problems.total,
                'pages': problems.pages,
                'has_next': problems.has_next,
                'has_prev': problems.has_prev
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems', methods=['POST'])
@cross_origin()
def create_problem():
    """Criar novo problema"""
    try:
        data = request.get_json()
        
        # Validação básica
        required_fields = ['title', 'description', 'category', 'author_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        # Verificar se o usuário existe
        user = User.query.get(data['author_id'])
        if not user:
            return jsonify({'success': False, 'error': 'Usuário não encontrado'}), 404
        
        # Criar problema
        problem = Problem(
            title=data['title'],
            description=data['description'],
            location=data.get('location'),
            category=data['category'],
            urgency=data.get('urgency', 'medium'),
            author_id=data['author_id']
        )
        
        db.session.add(problem)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'problem': problem.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems/<int:problem_id>', methods=['GET'])
@cross_origin()
def get_problem(problem_id):
    """Obter detalhes de um problema específico"""
    try:
        problem = Problem.query.get_or_404(problem_id)
        
        # Incrementar contador de visualizações
        problem.views_count += 1
        db.session.commit()
        
        return jsonify({
            'success': True,
            'problem': problem.to_dict()
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems/<int:problem_id>/vote', methods=['POST'])
@cross_origin()
def vote_problem(problem_id):
    """Votar em um problema"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'success': False, 'error': 'user_id é obrigatório'}), 400
        
        problem = Problem.query.get_or_404(problem_id)
        user = User.query.get_or_404(user_id)
        
        # Verificar se já votou
        existing_vote = ProblemVote.query.filter_by(
            problem_id=problem_id,
            user_id=user_id
        ).first()
        
        if existing_vote:
            # Remover voto (toggle)
            db.session.delete(existing_vote)
            problem.votes_count = max(0, problem.votes_count - 1)
            action = 'removed'
        else:
            # Adicionar voto
            vote = ProblemVote(problem_id=problem_id, user_id=user_id)
            db.session.add(vote)
            problem.votes_count += 1
            action = 'added'
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'action': action,
            'votes_count': problem.votes_count
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems/<int:problem_id>/comments', methods=['GET'])
@cross_origin()
def get_problem_comments(problem_id):
    """Obter comentários de um problema"""
    try:
        problem = Problem.query.get_or_404(problem_id)
        
        # Buscar comentários principais (sem parent_id)
        comments = Comment.query.filter_by(
            problem_id=problem_id,
            parent_id=None
        ).order_by(Comment.created_at.desc()).all()
        
        return jsonify({
            'success': True,
            'comments': [comment.to_dict() for comment in comments]
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems/<int:problem_id>/comments', methods=['POST'])
@cross_origin()
def add_problem_comment(problem_id):
    """Adicionar comentário a um problema"""
    try:
        data = request.get_json()
        
        required_fields = ['content', 'author_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        problem = Problem.query.get_or_404(problem_id)
        user = User.query.get_or_404(data['author_id'])
        
        comment = Comment(
            content=data['content'],
            author_id=data['author_id'],
            problem_id=problem_id,
            parent_id=data.get('parent_id'),
            is_official=data.get('is_official', False)
        )
        
        db.session.add(comment)
        
        # Atualizar contador de comentários do problema
        problem.comments_count += 1
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'comment': comment.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@problems_bp.route('/problems/stats', methods=['GET'])
@cross_origin()
def get_problems_stats():
    """Obter estatísticas dos problemas"""
    try:
        city = request.args.get('city')
        
        # Query base
        query = Problem.query
        if city:
            query = query.filter(Problem.location.contains(city))
        
        # Estatísticas gerais
        total_problems = query.count()
        active_problems = query.filter(Problem.status.in_(['open', 'in_analysis', 'in_progress'])).count()
        resolved_problems = query.filter(Problem.status == 'resolved').count()
        
        # Problemas por categoria
        categories = db.session.query(
            Problem.category,
            db.func.count(Problem.id).label('count')
        ).group_by(Problem.category).all()
        
        # Problemas por urgência
        urgency_stats = db.session.query(
            Problem.urgency,
            db.func.count(Problem.id).label('count')
        ).group_by(Problem.urgency).all()
        
        return jsonify({
            'success': True,
            'stats': {
                'total_problems': total_problems,
                'active_problems': active_problems,
                'resolved_problems': resolved_problems,
                'categories': [{'category': cat[0], 'count': cat[1]} for cat in categories],
                'urgency': [{'urgency': urg[0], 'count': urg[1]} for urg in urgency_stats]
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

