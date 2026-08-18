# ==============================================================
# app.py - Archivo principal del servidor Flask
# ==============================================================

from flask import Flask, send_from_directory
from flask_cors import CORS
import os

# Importar módulos
from database import inicializar_db
from routes import (
    init_pacientes_routes,
    init_medicos_routes,
    init_citas_routes,
    init_consultas_routes,
    init_diagnosticos_routes,
    init_tratamientos_routes,
    init_hospitalizacion_routes,
    init_reportes_routes
)

# ==============================================================
# CONFIGURACIÓN DE LA APLICACIÓN
# ==============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(os.path.dirname(BASE_DIR), 'frontend')

app = Flask(__name__, 
            static_folder=FRONTEND_DIR,
            static_url_path='')
CORS(app)

# ==============================================================
# INICIALIZAR RUTAS
# ==============================================================

init_pacientes_routes(app)
init_medicos_routes(app)
init_citas_routes(app)
init_consultas_routes(app)
init_diagnosticos_routes(app)
init_tratamientos_routes(app)
init_hospitalizacion_routes(app)
init_reportes_routes(app)

# ==============================================================
# RUTA PRINCIPAL - SIRVE EL FRONTEND
# ==============================================================

@app.route('/')
def index():
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(FRONTEND_DIR, path)

# ==============================================================
# INICIALIZAR BASE DE DATOS
# ==============================================================

inicializar_db()

# ==============================================================
# EJECUTAR SERVIDOR
# ==============================================================

if __name__ == '__main__':
    print("=" * 60)
    print("   SIG-Hospital - Sistema Integral de Gestión Hospitalaria")
    print("=" * 60)
    print(f"   Servidor iniciado en: http://localhost:5000")
    print(f"   API disponible en: http://localhost:5000/api/")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)