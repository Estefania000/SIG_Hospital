# ==============================================================
# routes.py - Rutas de la API REST
# ==============================================================

from flask import request, jsonify
from bson import ObjectId
from datetime import datetime
import database as db

# ==============================================================
# FUNCIONES AUXILIARES
# ==============================================================

def format_document(doc):
    if doc is None:
        return None
    if '_id' in doc:
        doc['_id'] = str(doc['_id'])
    return doc

def format_documents(docs):
    return [format_document(doc) for doc in docs]

# ==============================================================
# RUTAS - PACIENTES
# ==============================================================

def init_pacientes_routes(app):
    @app.route('/api/pacientes', methods=['GET'])
    def get_pacientes():
        try:
            pacientes = list(db.pacientes_collection.find())
            return jsonify(format_documents(pacientes))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/pacientes/<id>', methods=['GET'])
    def get_paciente(id):
        try:
            paciente = db.pacientes_collection.find_one({"_id": ObjectId(id)})
            if paciente:
                return jsonify(format_document(paciente))
            return jsonify({"error": "Paciente no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/pacientes', methods=['POST'])
    def create_paciente():
        try:
            data = request.json
            if not data.get('nombre'):
                return jsonify({"error": "El nombre es requerido"}), 400
            data["fecha_registro"] = datetime.now().isoformat()
            result = db.pacientes_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/pacientes/<id>', methods=['PUT'])
    def update_paciente(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.pacientes_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Paciente actualizado"})
            elif result.matched_count > 0:
                return jsonify({"message": "No se realizaron cambios"})
            else:
                return jsonify({"error": "Paciente no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/pacientes/<id>', methods=['DELETE'])
    def delete_paciente(id):
        try:
            result = db.pacientes_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Paciente eliminado"})
            return jsonify({"error": "Paciente no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - MÉDICOS
# ==============================================================

def init_medicos_routes(app):
    @app.route('/api/medicos', methods=['GET'])
    def get_medicos():
        try:
            medicos = list(db.medicos_collection.find())
            return jsonify(format_documents(medicos))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/medicos/<id>', methods=['GET'])
    def get_medico(id):
        try:
            medico = db.medicos_collection.find_one({"_id": ObjectId(id)})
            if medico:
                return jsonify(format_document(medico))
            return jsonify({"error": "Médico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/medicos', methods=['POST'])
    def create_medico():
        try:
            data = request.json
            if not data.get('nombre'):
                return jsonify({"error": "El nombre es requerido"}), 400
            result = db.medicos_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/medicos/<id>', methods=['PUT'])
    def update_medico(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.medicos_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Médico actualizado"})
            elif result.matched_count > 0:
                return jsonify({"message": "No se realizaron cambios"})
            else:
                return jsonify({"error": "Médico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/medicos/<id>', methods=['DELETE'])
    def delete_medico(id):
        try:
            result = db.medicos_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Médico eliminado"})
            return jsonify({"error": "Médico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - CITAS
# ==============================================================

def init_citas_routes(app):
    @app.route('/api/citas', methods=['GET'])
    def get_citas():
        try:
            citas = list(db.citas_collection.find())
            return jsonify(format_documents(citas))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/citas/<id>', methods=['GET'])
    def get_cita(id):
        try:
            cita = db.citas_collection.find_one({"_id": ObjectId(id)})
            if cita:
                return jsonify(format_document(cita))
            return jsonify({"error": "Cita no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/citas', methods=['POST'])
    def create_cita():
        try:
            data = request.json
            if not data.get('paciente_id') or not data.get('medico_id'):
                return jsonify({"error": "Paciente y médico son requeridos"}), 400
            result = db.citas_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/citas/<id>', methods=['PUT'])
    def update_cita(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.citas_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Cita actualizada"})
            return jsonify({"error": "Cita no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/citas/<id>', methods=['DELETE'])
    def delete_cita(id):
        try:
            result = db.citas_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Cita eliminada"})
            return jsonify({"error": "Cita no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - CONSULTAS
# ==============================================================

def init_consultas_routes(app):
    @app.route('/api/consultas', methods=['GET'])
    def get_consultas():
        try:
            consultas = list(db.consultas_collection.find())
            return jsonify(format_documents(consultas))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/consultas/<id>', methods=['GET'])
    def get_consulta(id):
        try:
            consulta = db.consultas_collection.find_one({"_id": ObjectId(id)})
            if consulta:
                return jsonify(format_document(consulta))
            return jsonify({"error": "Consulta no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/consultas', methods=['POST'])
    def create_consulta():
        try:
            data = request.json
            if not data.get('paciente_id') or not data.get('medico_id'):
                return jsonify({"error": "Paciente y médico son requeridos"}), 400
            if not data.get('diagnostico'):
                return jsonify({"error": "El diagnóstico es requerido"}), 400
            result = db.consultas_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/consultas/<id>', methods=['PUT'])
    def update_consulta(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.consultas_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Consulta actualizada"})
            return jsonify({"error": "Consulta no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/consultas/<id>', methods=['DELETE'])
    def delete_consulta(id):
        try:
            result = db.consultas_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Consulta eliminada"})
            return jsonify({"error": "Consulta no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - DIAGNÓSTICOS
# ==============================================================

def init_diagnosticos_routes(app):
    @app.route('/api/diagnosticos', methods=['GET'])
    def get_diagnosticos():
        try:
            diagnosticos = list(db.diagnosticos_collection.find())
            return jsonify(format_documents(diagnosticos))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/diagnosticos/<id>', methods=['GET'])
    def get_diagnostico(id):
        try:
            diagnostico = db.diagnosticos_collection.find_one({"_id": ObjectId(id)})
            if diagnostico:
                return jsonify(format_document(diagnostico))
            return jsonify({"error": "Diagnóstico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/diagnosticos', methods=['POST'])
    def create_diagnostico():
        try:
            data = request.json
            if not data.get('paciente_id') or not data.get('medico_id'):
                return jsonify({"error": "Paciente y médico son requeridos"}), 400
            if not data.get('enfermedad'):
                return jsonify({"error": "La enfermedad es requerida"}), 400
            result = db.diagnosticos_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/diagnosticos/<id>', methods=['PUT'])
    def update_diagnostico(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.diagnosticos_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Diagnóstico actualizado"})
            return jsonify({"error": "Diagnóstico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/diagnosticos/<id>', methods=['DELETE'])
    def delete_diagnostico(id):
        try:
            result = db.diagnosticos_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Diagnóstico eliminado"})
            return jsonify({"error": "Diagnóstico no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - TRATAMIENTOS
# ==============================================================

def init_tratamientos_routes(app):
    @app.route('/api/tratamientos', methods=['GET'])
    def get_tratamientos():
        try:
            tratamientos = list(db.tratamientos_collection.find())
            return jsonify(format_documents(tratamientos))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/tratamientos/<id>', methods=['GET'])
    def get_tratamiento(id):
        try:
            tratamiento = db.tratamientos_collection.find_one({"_id": ObjectId(id)})
            if tratamiento:
                return jsonify(format_document(tratamiento))
            return jsonify({"error": "Tratamiento no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/tratamientos', methods=['POST'])
    def create_tratamiento():
        try:
            data = request.json
            if not data.get('paciente_id') or not data.get('medico_id'):
                return jsonify({"error": "Paciente y médico son requeridos"}), 400
            if not data.get('medicamento'):
                return jsonify({"error": "El medicamento es requerido"}), 400
            result = db.tratamientos_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/tratamientos/<id>', methods=['PUT'])
    def update_tratamiento(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.tratamientos_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Tratamiento actualizado"})
            return jsonify({"error": "Tratamiento no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/tratamientos/<id>', methods=['DELETE'])
    def delete_tratamiento(id):
        try:
            result = db.tratamientos_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Tratamiento eliminado"})
            return jsonify({"error": "Tratamiento no encontrado"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - HOSPITALIZACIÓN
# ==============================================================

def init_hospitalizacion_routes(app):
    @app.route('/api/hospitalizacion', methods=['GET'])
    def get_hospitalizaciones():
        try:
            hospitalizaciones = list(db.hospitalizacion_collection.find())
            return jsonify(format_documents(hospitalizaciones))
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/hospitalizacion/<id>', methods=['GET'])
    def get_hospitalizacion(id):
        try:
            hospitalizacion = db.hospitalizacion_collection.find_one({"_id": ObjectId(id)})
            if hospitalizacion:
                return jsonify(format_document(hospitalizacion))
            return jsonify({"error": "Hospitalización no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/hospitalizacion', methods=['POST'])
    def create_hospitalizacion():
        try:
            data = request.json
            if not data.get('paciente_id') or not data.get('medico_id'):
                return jsonify({"error": "Paciente y médico son requeridos"}), 400
            result = db.hospitalizacion_collection.insert_one(data)
            return jsonify({"_id": str(result.inserted_id)}), 201
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/hospitalizacion/<id>', methods=['PUT'])
    def update_hospitalizacion(id):
        try:
            data = request.json
            if '_id' in data:
                del data['_id']
            result = db.hospitalizacion_collection.update_one(
                {"_id": ObjectId(id)},
                {"$set": data}
            )
            if result.modified_count > 0:
                return jsonify({"message": "Hospitalización actualizada"})
            return jsonify({"error": "Hospitalización no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/hospitalizacion/<id>', methods=['DELETE'])
    def delete_hospitalizacion(id):
        try:
            result = db.hospitalizacion_collection.delete_one({"_id": ObjectId(id)})
            if result.deleted_count > 0:
                return jsonify({"message": "Hospitalización eliminada"})
            return jsonify({"error": "Hospitalización no encontrada"}), 404
        except Exception as e:
            return jsonify({"error": str(e)}), 500

# ==============================================================
# RUTAS - REPORTES
# ==============================================================

def init_reportes_routes(app):
    @app.route('/api/reportes/resumen', methods=['GET'])
    def get_resumen():
        try:
            total_pacientes = db.pacientes_collection.count_documents({})
            total_medicos = db.medicos_collection.count_documents({})
            total_citas = db.citas_collection.count_documents({})
            total_hospitalizados = db.hospitalizacion_collection.count_documents({"estado": "Activo"})
            return jsonify({
                "total_pacientes": total_pacientes,
                "total_medicos": total_medicos,
                "total_citas": total_citas,
                "total_hospitalizados": total_hospitalizados
            })
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/reportes/especialidades', methods=['GET'])
    def get_especialidades():
        try:
            pipeline = [
                {"$group": {"_id": "$especialidad", "total": {"$sum": 1}}},
                {"$sort": {"total": -1}}
            ]
            result = list(db.medicos_collection.aggregate(pipeline))
            return jsonify(result)
        except Exception as e:
            return jsonify({"error": str(e)}), 500
    
    @app.route('/api/reportes/diagnosticos', methods=['GET'])
    def get_diagnosticos_populares():
        try:
            pipeline = [
                {"$group": {"_id": "$enfermedad", "total": {"$sum": 1}}},
                {"$sort": {"total": -1}},
                {"$limit": 10}
            ]
            result = list(db.diagnosticos_collection.aggregate(pipeline))
            return jsonify(result)
        except Exception as e:
            return jsonify({"error": str(e)}), 500