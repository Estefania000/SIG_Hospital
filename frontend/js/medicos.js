// ==============================================================
// medicos.js - Funciones específicas para el módulo de médicos
// ==============================================================

async function editarMedico(id) {
    try {
        const medico = await apiFetch(`/medicos/${id}`);
        if (!medico) return;
        
        document.getElementById('medicoId').value = id;
        document.getElementById('nombre_medico').value = medico.nombre || '';
        document.getElementById('apellidos_medico').value = medico.apellidos || '';
        document.getElementById('especialidad').value = medico.especialidad || '';
        document.getElementById('cedula').value = medico.cedula || '';
        document.getElementById('email_medico').value = medico.email || '';
        document.getElementById('telefono_medico').value = medico.telefono || '';
        document.getElementById('horario_atencion').value = medico.horario_atencion || '';
        document.getElementById('consultorio').value = medico.consultorio || '';
        
        abrirModal('modalMedico');
        document.querySelector('#modalMedico .modal-title').textContent = 'Editar Médico';
    } catch (error) {
        console.error('Error al editar médico:', error);
        mostrarAlerta('Error al cargar los datos del médico', 'error');
    }
}

function nuevoMedico() {
    limpiarFormulario('formMedico');
    document.getElementById('medicoId').value = '';
    document.querySelector('#modalMedico .modal-title').textContent = 'Nuevo Médico';
    abrirModal('modalMedico');
}

window.nuevoMedico = nuevoMedico;
window.editarMedico = editarMedico;
window.guardarMedico = guardarMedico;
window.eliminarMedico = eliminarMedico;