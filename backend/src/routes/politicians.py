from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from src.models.user import db, User
from src.models.politician import Politician, Project, ProjectTimeline, PoliticianFollower, ProjectFollower
from datetime import datetime

politicians_bp = Blueprint('politicians', __name__)

@politicians_bp.route('/politicians', methods=['GET'])
@cross_origin()
def get_politicians():
    """Listar políticos"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        city = request.args.get('city')
        state = request.args.get('state')
        position = request.args.get('position')
        
        query = Politician.query
        
        if city:
            query = query.filter(Politician.city == city)
        if state:
            query = query.filter(Politician.state == state)
        if position:
            query = query.filter(Politician.position == position)
        
        politicians = query.paginate(
            page=page,
            per_page=per_page,
            error_out=False
        )
        
        def politician_dict(p):
            return {
                'id': p.id,
                'name': p.name,
                'position': p.position,
                'party': p.party,
                'city': p.city,
                'state': p.state,
                'bio': p.bio,
                'contact_email': p.contact_email,
                'contact_phone': p.contact_phone,
                'followers_count': p.followers_count,
                'user_id': p.user_id,
                'created_at': p.created_at.isoformat() if p.created_at else None,
            }
        
        return jsonify({
            'success': True,
            'politicians': [politician_dict(p) for p in politicians.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': politicians.total,
                'pages': politicians.pages,
                'has_next': politicians.has_next,
                'has_prev': politicians.has_prev
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/politicians/<int:politician_id>', methods=['GET'])
@cross_origin()
def get_politician(politician_id):
    """Obter detalhes de um político"""
    try:
        p = Politician.query.get_or_404(politician_id)
        data = {
            'id': p.id,
            'name': p.name,
            'position': p.position,
            'party': p.party,
            'city': p.city,
            'state': p.state,
            'bio': p.bio,
            'contact_email': p.contact_email,
            'contact_phone': p.contact_phone,
            'followers_count': p.followers_count,
            'user_id': p.user_id,
            'created_at': p.created_at.isoformat() if p.created_at else None,
        }
        return jsonify({'success': True, 'politician': data})
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/politicians/<int:politician_id>/follow', methods=['POST'])
@cross_origin()
def follow_politician(politician_id):
    """Seguir/deixar de seguir um político"""
    try:
        data = request.get_json() or {}
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'success': False, 'error': 'user_id é obrigatório'}), 400
        
        Politician.query.get_or_404(politician_id)
        User.query.get_or_404(user_id)
        
        existing_follow = PoliticianFollower.query.filter_by(
            politician_id=politician_id,
            user_id=user_id
        ).first()
        
        if existing_follow:
            # Deixar de seguir
            db.session.delete(existing_follow)
            action = 'unfollowed'
        else:
            # Seguir
            follow = PoliticianFollower(politician_id=politician_id, user_id=user_id)
            db.session.add(follow)
            action = 'followed'
        
        db.session.commit()
        
        # Recalcular seguidores
        followers_count = PoliticianFollower.query.filter_by(politician_id=politician_id).count()
        p = Politician.query.get(politician_id)
        p.followers_count = followers_count
        db.session.commit()
        
        return jsonify({
            'success': True,
            'action': action,
            'followers_count': followers_count
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

# ROTAS PARA PROJETOS

@politicians_bp.route('/projects', methods=['GET'])
@cross_origin()
def get_projects():
    """Listar projetos"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        politician_id = request.args.get('politician_id', type=int)
        status = request.args.get('status')
        category = request.args.get('category')
        
        query = Project.query
        
        if politician_id:
            query = query.filter(Project.politician_id == politician_id)
        if status:
            query = query.filter(Project.status == status)
        if category:
            query = query.filter(Project.category == category)
        
        query = query.order_by(Project.created_at.desc())
        
        projects = query.paginate(
            page=page,
            per_page=per_page,
            error_out=False
        )
        
        def project_dict(pr):
            return {
                'id': pr.id,
                'title': pr.title,
                'description': pr.description,
                'politician_id': pr.politician_id,
                'status': pr.status,
                'category': pr.category,
                'followers_count': pr.followers_count,
                'created_at': pr.created_at.isoformat() if pr.created_at else None,
            }
        
        return jsonify({
            'success': True,
            'projects': [project_dict(pr) for pr in projects.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': projects.total,
                'pages': projects.pages,
                'has_next': projects.has_next,
                'has_prev': projects.has_prev
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/projects', methods=['POST'])
@cross_origin()
def create_project():
    """Criar novo projeto"""
    try:
        data = request.get_json() or {}
        
        required_fields = ['title', 'description', 'politician_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400
        
        Politician.query.get_or_404(data['politician_id'])
        
        project = Project(
            title=data['title'],
            description=data['description'],
            politician_id=data['politician_id'],
            category=data.get('category'),
            status=data.get('status')
        )
        
        db.session.add(project)
        db.session.flush()  # Para obter o ID do projeto
        
        # Criar entrada inicial na timeline (compatível com o modelo atual)
        timeline_entry = ProjectTimeline(
            project_id=project.id,
            event=f'Projeto "{project.title}" criado',
            date=datetime.utcnow()
        )
        db.session.add(timeline_entry)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'project': {
                'id': project.id,
                'title': project.title,
                'description': project.description,
                'politician_id': project.politician_id,
                'status': project.status,
                'category': project.category,
                'followers_count': project.followers_count,
                'created_at': project.created_at.isoformat() if project.created_at else None,
            }
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/projects/<int:project_id>', methods=['GET'])
@cross_origin()
def get_project(project_id):
    """Obter detalhes de um projeto"""
    try:
        pr = Project.query.get_or_404(project_id)
        return jsonify({
            'success': True,
            'project': {
                'id': pr.id,
                'title': pr.title,
                'description': pr.description,
                'politician_id': pr.politician_id,
                'status': pr.status,
                'category': pr.category,
                'followers_count': pr.followers_count,
                'created_at': pr.created_at.isoformat() if pr.created_at else None,
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/projects/<int:project_id>/follow', methods=['POST'])
@cross_origin()
def follow_project(project_id):
    """Seguir/deixar de seguir um projeto"""
    try:
        data = request.get_json() or {}
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'success': False, 'error': 'user_id é obrigatório'}), 400
        
        Project.query.get_or_404(project_id)
        User.query.get_or_404(user_id)
        
        existing_follow = ProjectFollower.query.filter_by(
            project_id=project_id,
            user_id=user_id
        ).first()
        
        if existing_follow:
            # Deixar de seguir
            db.session.delete(existing_follow)
            action = 'unfollowed'
        else:
            # Seguir
            follow = ProjectFollower(project_id=project_id, user_id=user_id)
            db.session.add(follow)
            action = 'followed'
        
        db.session.commit()
        
        # Recalcular seguidores
        followers_count = ProjectFollower.query.filter_by(project_id=project_id).count()
        pr = Project.query.get(project_id)
        pr.followers_count = followers_count
        db.session.commit()
        
        return jsonify({
            'success': True,
            'action': action,
            'followers_count': followers_count
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@politicians_bp.route('/projects/<int:project_id>/timeline', methods=['POST'])
@cross_origin()
def add_project_timeline(project_id):
    """Adicionar entrada na timeline do projeto"""
    try:
        data = request.get_json() or {}
        
        # Aceita tanto {event, date} quanto {status, description}
        event = data.get('event')
        if not event:
            status = data.get('status')
            description = data.get('description')
            if status and description:
                event = f"{status}: {description}"
            elif status:
                event = status
            elif description:
                event = description
        
        if not event:
            return jsonify({'success': False, 'error': 'Campo event (ou status/description) é obrigatório'}), 400
        
        pr = Project.query.get_or_404(project_id)
        
        timeline_entry = ProjectTimeline(
            project_id=project_id,
            event=event,
            date=datetime.utcnow()
        )
        
        db.session.add(timeline_entry)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'timeline_entry': {
                'id': timeline_entry.id,
                'project_id': timeline_entry.project_id,
                'event': timeline_entry.event,
                'date': timeline_entry.date.isoformat() if timeline_entry.date else None,
            },
            'project': {
                'id': pr.id,
                'title': pr.title,
                'description': pr.description,
                'politician_id': pr.politician_id,
                'status': pr.status,
                'category': pr.category,
                'followers_count': pr.followers_count,
                'created_at': pr.created_at.isoformat() if pr.created_at else None,
            }
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

