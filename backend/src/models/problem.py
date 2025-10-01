from src.models import db

class Problem(db.Model):
    __tablename__ = 'problems'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    location = db.Column(db.String(200))
    category = db.Column(db.String(50))
    urgency = db.Column(db.String(20))
    
    # Chave estrangeira corretamente definida
    author_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    
    votes_count = db.Column(db.Integer, default=0)
    comments_count = db.Column(db.Integer, default=0)
    views_count = db.Column(db.Integer, default=0)
    status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    
    # Relações
    votes = db.relationship('ProblemVote', backref='problem', lazy=True)
    images = db.relationship('ProblemImage', backref='problem', lazy=True)
    comments = db.relationship('Comment', backref='problem', lazy=True)

class ProblemVote(db.Model):
    __tablename__ = 'problem_votes'
    
    id = db.Column(db.Integer, primary_key=True)
    problem_id = db.Column(db.Integer, db.ForeignKey('problems.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    vote_type = db.Column(db.String(10))
    created_at = db.Column(db.DateTime, server_default=db.func.now())

class ProblemImage(db.Model):
    __tablename__ = 'problem_images'
    
    id = db.Column(db.Integer, primary_key=True)
    problem_id = db.Column(db.Integer, db.ForeignKey('problems.id'), nullable=False)
    image_url = db.Column(db.String(300), nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())