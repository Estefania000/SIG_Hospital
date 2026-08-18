# ==============================================================
# models.py - Modelos de datos para el sistema hospitalario
# ==============================================================

from datetime import datetime

# ==============================================================
# MODELO PACIENTE
# ==============================================================
class Paciente:
    def __init__(self, nombre, apellidos, email, telefono, fecha_nacimiento, 
                 genero, direccion, tipo_sangre, alergias, fecha_registro=None):
        self.nombre = nombre
        self.apellidos = apellidos
        self.email = email
        self.telefono = telefono
        self.fecha_nacimiento = fecha_nacimiento
        self.genero = genero
        self.direccion = direccion
        self.tipo_sangre = tipo_sangre
        self.alergias = alergias
        self.fecha_registro = fecha_registro or datetime.now().isoformat()
    
    def to_dict(self):
        return {
            "nombre": self.nombre,
            "apellidos": self.apellidos,
            "email": self.email,
            "telefono": self.telefono,
            "fecha_nacimiento": self.fecha_nacimiento,
            "genero": self.genero,
            "direccion": self.direccion,
            "tipo_sangre": self.tipo_sangre,
            "alergias": self.alergias,
            "fecha_registro": self.fecha_registro
        }

# ==============================================================
# MODELO MÉDICO
# ==============================================================
class Medico:
    def __init__(self, nombre, apellidos, especialidad, cedula, email, 
                 telefono, horario_atencion, consultorio):
        self.nombre = nombre
        self.apellidos = apellidos
        self.especialidad = especialidad
        self.cedula = cedula
        self.email = email
        self.telefono = telefono
        self.horario_atencion = horario_atencion
        self.consultorio = consultorio
    
    def to_dict(self):
        return {
            "nombre": self.nombre,
            "apellidos": self.apellidos,
            "especialidad": self.especialidad,
            "cedula": self.cedula,
            "email": self.email,
            "telefono": self.telefono,
            "horario_atencion": self.horario_atencion,
            "consultorio": self.consultorio
        }

# ==============================================================
# MODELO CITA
# ==============================================================
class Cita:
    def __init__(self, paciente_id, medico_id, fecha, hora, motivo, 
                 estado="Agendada"):
        self.paciente_id = paciente_id
        self.medico_id = medico_id
        self.fecha = fecha
        self.hora = hora
        self.motivo = motivo
        self.estado = estado
    
    def to_dict(self):
        return {
            "paciente_id": self.paciente_id,
            "medico_id": self.medico_id,
            "fecha": self.fecha,
            "hora": self.hora,
            "motivo": self.motivo,
            "estado": self.estado
        }

# ==============================================================
# MODELO CONSULTA
# ==============================================================
class Consulta:
    def __init__(self, paciente_id, medico_id, fecha, sintomas, 
                 diagnostico, tratamiento, observaciones):
        self.paciente_id = paciente_id
        self.medico_id = medico_id
        self.fecha = fecha
        self.sintomas = sintomas
        self.diagnostico = diagnostico
        self.tratamiento = tratamiento
        self.observaciones = observaciones
    
    def to_dict(self):
        return {
            "paciente_id": self.paciente_id,
            "medico_id": self.medico_id,
            "fecha": self.fecha,
            "sintomas": self.sintomas,
            "diagnostico": self.diagnostico,
            "tratamiento": self.tratamiento,
            "observaciones": self.observaciones
        }

# ==============================================================
# MODELO DIAGNÓSTICO
# ==============================================================
class Diagnostico:
    def __init__(self, paciente_id, medico_id, enfermedad, descripcion, 
                 gravedad, fecha):
        self.paciente_id = paciente_id
        self.medico_id = medico_id
        self.enfermedad = enfermedad
        self.descripcion = descripcion
        self.gravedad = gravedad
        self.fecha = fecha
    
    def to_dict(self):
        return {
            "paciente_id": self.paciente_id,
            "medico_id": self.medico_id,
            "enfermedad": self.enfermedad,
            "descripcion": self.descripcion,
            "gravedad": self.gravedad,
            "fecha": self.fecha
        }

# ==============================================================
# MODELO TRATAMIENTO
# ==============================================================
class Tratamiento:
    def __init__(self, paciente_id, medico_id, medicamento, dosis, 
                 duracion, fecha_inicio, fecha_fin=None, observaciones=""):
        self.paciente_id = paciente_id
        self.medico_id = medico_id
        self.medicamento = medicamento
        self.dosis = dosis
        self.duracion = duracion
        self.fecha_inicio = fecha_inicio
        self.fecha_fin = fecha_fin
        self.observaciones = observaciones
    
    def to_dict(self):
        return {
            "paciente_id": self.paciente_id,
            "medico_id": self.medico_id,
            "medicamento": self.medicamento,
            "dosis": self.dosis,
            "duracion": self.duracion,
            "fecha_inicio": self.fecha_inicio,
            "fecha_fin": self.fecha_fin,
            "observaciones": self.observaciones
        }

# ==============================================================
# MODELO HOSPITALIZACIÓN
# ==============================================================
class Hospitalizacion:
    def __init__(self, paciente_id, medico_id, fecha_ingreso, motivo, 
                 habitacion, fecha_alta=None, estado="Activo"):
        self.paciente_id = paciente_id
        self.medico_id = medico_id
        self.fecha_ingreso = fecha_ingreso
        self.motivo = motivo
        self.habitacion = habitacion
        self.fecha_alta = fecha_alta
        self.estado = estado
    
    def to_dict(self):
        return {
            "paciente_id": self.paciente_id,
            "medico_id": self.medico_id,
            "fecha_ingreso": self.fecha_ingreso,
            "motivo": self.motivo,
            "habitacion": self.habitacion,
            "fecha_alta": self.fecha_alta,
            "estado": self.estado
        }