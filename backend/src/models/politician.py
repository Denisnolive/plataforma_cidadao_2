from src.models import db

class Politician(db.Model):
    __tablename__ = 'politicians'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    position = db.Column(db.String(100))
    party = db.Column(db.String(50))
    city = db.Column(db.String(100))
    state = db.Column(db.String(2))
    bio = db.Column(db.Text)
    contact_email = db.Column(db.String(120))
    contact_phone = db.Column(db.String(20))
    followers_count = db.Column(db.Integer, default=0)
    
    # Chave estrangeira
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    
    # Relações
    projects = db.relationship('Project', backref='politician', lazy=True)
    followers = db.relationship('PoliticianFollower', backref='politician', lazy=True)

class Project(db.Model):
    __tablename__ = 'projects'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    
    # Chave estrangeira
    politician_id = db.Column(db.Integer, db.ForeignKey('politicians.id'), nullable=False)
    
    status = db.Column(db.String(50))
    category = db.Column(db.String(50))
    followers_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    
    # Relações
    timeline = db.relationship('ProjectTimeline', backref='project', lazy=True)
    followers = db.relationship('ProjectFollower', backref='project', lazy=True)

class ProjectTimeline(db.Model):
    __tablename__ = 'project_timelines'
    
    id = db.Column(db.Integer, primary_key=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.id'), nullable=False)
    event = db.Column(db.String(200), nullable=False)
    date = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

class PoliticianFollower(db.Model):
    __tablename__ = 'politician_followers'
    
    id = db.Column(db.Integer, primary_key=True)
    politician_id = db.Column(db.Integer, db.ForeignKey('politicians.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

class ProjectFollower(db.Model):
    __tablename__ = 'project_followers'
    
    id = db.Column(db.Integer, primary_key=True)
    project_id = db.Column(db.Integer, db.ForeignKey('projects.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())