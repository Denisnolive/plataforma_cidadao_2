import os
import sys
from flask import Flask, render_template, send_from_directory, jsonify
from flask_cors import CORS

BASE_DIR = os.path.abspath(os.path.dirname(__file__))  # Pasta backend

STATIC_DIR = os.path.join(BASE_DIR, 'static')
TEMPLATE_DIR = os.path.join(BASE_DIR, 'templates')

app = Flask(__name__, template_folder=TEMPLATE_DIR, static_folder=STATIC_DIR)

DATABASE_PATH = os.path.join(BASE_DIR, 'src', 'models', 'database', 'app.db')
os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)

app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{DATABASE_PATH}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

from src.models import db
db.init_app(app)
CORS(app)

# Blueprints
try:
    from src.routes.auth_routes import auth_bp
    from src.routes.user import user_bp
    from src.routes.problems import problems_bp
    from src.routes.politicians import politicians_bp
    from src.routes.polls import polls_bp
    api_prefix = '/api'
    app.register_blueprint(auth_bp, url_prefix=api_prefix)
    app.register_blueprint(user_bp, url_prefix=api_prefix)
    app.register_blueprint(problems_bp, url_prefix=api_prefix)
    app.register_blueprint(politicians_bp, url_prefix=api_prefix)
    app.register_blueprint(polls_bp, url_prefix=api_prefix)
    print("✅ Blueprints registrados com sucesso!")
except ImportError as e:
    print(f"⚠️  Erro ao importar blueprints: {e}")

@app.route("/")
def index():
    return render_template("index.html")

# Servir arquivos estáticos do React
@app.route('/assets/<path:filename>')
def assets(filename):
    return send_from_directory(os.path.join(STATIC_DIR, 'assets'), filename)

# Rota catch-all para o React Router
@app.route('/<path:path>')
def catch_all(path):
    return render_template("index.html")

@app.route('/api/health')
def health_check():
    return jsonify({'status': 'ok', 'message': 'API funcionando'})

def create_tables():
    try:
        with app.app_context():
            db.create_all()
            print("✅ Tabelas criadas com sucesso!")
            return True
    except Exception as e:
        print(f"❌ Erro ao criar tabelas: {e}")
        return False

if __name__ == '__main__':
    print("🚀 Iniciando aplicação Flask...")
    if create_tables():
        print("🌐 Servidor iniciando na porta 5000")
        app.run(host='0.0.0.0', port=5000, debug=False)
    else:
        print("❌ Falha ao iniciar o servidor")
