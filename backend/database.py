# ==============================================================
# database.py - Configuración de conexión a MongoDB
# ==============================================================

from pymongo import MongoClient
import os

# Configuración de conexión
MONGO_URI = "mongodb://localhost:27017/"
DB_NAME = "sig_hospital"

# Cliente MongoDB
client = MongoClient(MONGO_URI)
db = client[DB_NAME]

# Colecciones
pacientes_collection = db["pacientes"]
medicos_collection = db["medicos"]
citas_collection = db["citas"]
consultas_collection = db["consultas"]
diagnosticos_collection = db["diagnosticos"]
tratamientos_collection = db["tratamientos"]
hospitalizacion_collection = db["hospitalizacion"]

# ==============================================================
# FUNCIONES PARA CREAR ÍNDICES
# ==============================================================

def crear_indices():
    """Crea índices para optimizar las consultas"""
    try:
        pacientes_collection.create_index("email", unique=True)
        pacientes_collection.create_index("telefono")
        medicos_collection.create_index("especialidad")
        citas_collection.create_index("fecha")
        citas_collection.create_index("paciente_id")
        citas_collection.create_index("medico_id")
        consultas_collection.create_index("paciente_id")
        diagnosticos_collection.create_index("paciente_id")
        tratamientos_collection.create_index("paciente_id")
        hospitalizacion_collection.create_index("paciente_id")
        print("✅ Índices creados correctamente")
    except Exception as e:
        print(f"⚠️ Error al crear índices: {e}")

def inicializar_db():
    """Inicializa la base de datos"""
    print("🔄 Inicializando base de datos...")
    try:
        client.admin.command('ping')
        print("✅ Conexión a MongoDB establecida")
        collections = db.list_collection_names()
        print(f"📋 Colecciones encontradas: {collections}")
        crear_indices()
        print("✅ Base de datos inicializada correctamente")
    except Exception as e:
        print(f"❌ Error al conectar a MongoDB: {e}")
        print("⚠️ Asegúrate de que MongoDB esté ejecutándose")
        print("   Comando: mongod --dbpath /ruta/a/tu/data")