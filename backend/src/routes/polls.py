from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from src.models.user import db, User
from src.models.poll import Poll, PollOption, PollVote

polls_bp = Blueprint('polls', __name__)

@polls_bp.route('/polls', methods=['GET'])
@cross_origin()
def get_polls():
    """Listar enquetes (versão simples compatível com o modelo atual)."""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)

        query = Poll.query.order_by(Poll.created_at.desc())
        polls = query.paginate(page=page, per_page=per_page, error_out=False)

        def poll_dict(pl):
            return {
                'id': pl.id,
                'question': pl.question,
                'description': pl.description,
                'user_id': pl.user_id,
                'created_at': pl.created_at.isoformat() if pl.created_at else None,
            }

        return jsonify({
            'success': True,
            'polls': [poll_dict(pl) for pl in polls.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': polls.total,
                'pages': polls.pages,
                'has_next': polls.has_next,
                'has_prev': polls.has_prev
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@polls_bp.route('/polls', methods=['POST'])
@cross_origin()
def create_poll():
    """Criar nova enquete (compatível com o modelo atual)."""
    try:
        data = request.get_json() or {}

        required_fields = ['question', 'options', 'user_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400

        if len(data['options']) < 2:
            return jsonify({'success': False, 'error': 'Enquete deve ter pelo menos 2 opções'}), 400

        User.query.get_or_404(data['user_id'])

        # Criar enquete
        poll = Poll(
            question=data['question'],
            description=data.get('description'),
            user_id=data['user_id']
        )

        db.session.add(poll)
        db.session.flush()  # Para obter o ID da enquete

        # Criar opções
        for option_text in data['options']:
            option = PollOption(
                poll_id=poll.id,
                option_text=option_text,
            )
            db.session.add(option)

        db.session.commit()

        return jsonify({
            'success': True,
            'poll': {
                'id': poll.id,
                'question': poll.question,
                'description': poll.description,
                'user_id': poll.user_id,
                'created_at': poll.created_at.isoformat() if poll.created_at else None,
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@polls_bp.route('/polls/<int:poll_id>', methods=['GET'])
@cross_origin()
def get_poll(poll_id):
    """Obter detalhes de uma enquete e suas opções."""
    try:
        pl = Poll.query.get_or_404(poll_id)
        options = PollOption.query.filter_by(poll_id=pl.id).all()
        return jsonify({
            'success': True,
            'poll': {
                'id': pl.id,
                'question': pl.question,
                'description': pl.description,
                'user_id': pl.user_id,
                'created_at': pl.created_at.isoformat() if pl.created_at else None,
                'options': [
                    {
                        'id': op.id,
                        'option_text': op.option_text,
                        'votes_count': op.votes_count,
                    } for op in options
                ]
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@polls_bp.route('/polls/<int:poll_id>/vote', methods=['POST'])
@cross_origin()
def vote_poll(poll_id):
    """Votar em uma enquete (atualiza contadores da opção)."""
    try:
        data = request.get_json() or {}

        required_fields = ['user_id', 'option_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Campo {field} é obrigatório'}), 400

        Poll.query.get_or_404(poll_id)
        User.query.get_or_404(data['user_id'])
        option = PollOption.query.get_or_404(data['option_id'])

        if option.poll_id != poll_id:
            return jsonify({'success': False, 'error': 'Opção não pertence a esta enquete'}), 400

        # Verificar se o usuário já votou nesta enquete
        existing_vote = PollVote.query.filter_by(
            poll_id=poll_id,
            user_id=data['user_id']
        ).first()

        if existing_vote:
            # Atualizar voto existente
            if existing_vote.option_id != option.id:
                old_option = PollOption.query.get(existing_vote.option_id)
                if old_option:
                    old_option.votes_count = max(0, old_option.votes_count - 1)
                existing_vote.option_id = option.id
                option.votes_count += 1
                action = 'updated'
            else:
                action = 'no_change'
        else:
            # Novo voto
            vote = PollVote(
                poll_id=poll_id,
                option_id=option.id,
                user_id=data['user_id']
            )
            db.session.add(vote)
            option.votes_count += 1
            action = 'added'

        db.session.commit()

        return jsonify({
            'success': True,
            'action': action,
            'option': {
                'id': option.id,
                'votes_count': option.votes_count
            }
        })

    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@polls_bp.route('/polls/<int:poll_id>/results', methods=['GET'])
@cross_origin()
def get_poll_results(poll_id):
    """Resultados simples da enquete (agregados por opção)."""
    try:
        pl = Poll.query.get_or_404(poll_id)
        options = PollOption.query.filter_by(poll_id=pl.id).all()
        total_votes = sum(op.votes_count or 0 for op in options)
        return jsonify({
            'success': True,
            'results': {
                'poll_id': pl.id,
                'question': pl.question,
                'total_votes': total_votes,
                'options': [
                    {
                        'id': op.id,
                        'option_text': op.option_text,
                        'votes_count': op.votes_count,
                    } for op in options
                ]
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# Endpoint de "fechar" enquete não é compatível com o modelo atual; omitido para evitar erros.

@polls_bp.route('/polls/stats', methods=['GET'])
@cross_origin()
def get_polls_stats():
    """Estatísticas básicas de enquetes."""
    try:
        total_polls = Poll.query.count()
        total_votes = db.session.query(db.func.sum(PollOption.votes_count)).scalar() or 0
        return jsonify({
            'success': True,
            'stats': {
                'total_polls': total_polls,
                'total_votes': total_votes
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

