from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# Importar todos os modelos para garantir que as tabelas sejam criadas
from .user import User
from .problem import Problem, ProblemVote, ProblemImage
from .comment import Comment, CommentLike
from .politician import Politician, Project, ProjectTimeline, PoliticianFollower, ProjectFollower
from .poll import Poll, PollOption, PollVote
