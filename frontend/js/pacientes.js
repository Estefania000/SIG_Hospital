// ==============================================================
// pacientes.js - Funciones específicas para el módulo de pacientes
// ==============================================================

async function editarPaciente(id) {
    try {
        const paciente = await apiFetch(`/pacientes/${id}`);
        if (!paciente) return;
        
        document.getElementById('pacienteId').value = id;
        document.getElementById('nombre').value = paciente.nombre || '';
        document.getElementById('apellidos').value = paciente.apellidos || '';
        document.getElementById('email').value = paciente.email || '';
        document.getElementById('telefono').value = paciente.telefono || '';
        document.getElementById('fecha_nacimiento').value = paciente.fecha_nacimiento || '';
        document.getElementById('genero').value = paciente.genero || '';
        document.getElementById('direccion').value = paciente.direccion || '';
        document.getElementById('tipo_sangre').value = paciente.tipo_sangre || '';
        document.getElementById('alergias').value = paciente.alergias || '';
        
        abrirModal('modalPaciente');
        document.querySelector('#modalPaciente .modal-title').textContent = 'Editar Paciente';
    } catch (error) {
        console.error('Error al editar paciente:', error);
        mostrarAlerta('Error al cargar los datos del paciente', 'error');
    }
}

function nuevoPaciente() {
    limpiarFormulario('formPaciente');
    document.getElementById('pacienteId').value = '';
    document.querySelector('#modalPaciente .modal-title').textContent = 'Nuevo Paciente';
    abrirModal('modalPaciente');
}

// Asignar funciones globales
window.nuevoPaciente = nuevoPaciente;
window.editarPaciente = editarPaciente;
window.guardarPaciente = guardarPaciente;
window.eliminarPaciente = eliminarPaciente;