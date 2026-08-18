// ==============================================================
// citas.js - Funciones específicas para el módulo de citas
// ==============================================================

async function editarCita(id) {
    try {
        const cita = await apiFetch(`/citas/${id}`);
        if (!cita) return;
        
        document.getElementById('citaId').value = id;
        document.getElementById('paciente_id_cita').value = cita.paciente_id || '';
        document.getElementById('medico_id_cita').value = cita.medico_id || '';
        document.getElementById('fecha_cita').value = cita.fecha || '';
        document.getElementById('hora_cita').value = cita.hora || '';
        document.getElementById('motivo_cita').value = cita.motivo || '';
        document.getElementById('estado_cita').value = cita.estado || 'Agendada';
        
        abrirModal('modalCita');
        document.querySelector('#modalCita .modal-title').textContent = 'Editar Cita';
    } catch (error) {
        console.error('Error al editar cita:', error);
        mostrarAlerta('Error al cargar los datos de la cita', 'error');
    }
}

function nuevaCita() {
    limpiarFormulario('formCita');
    document.getElementById('citaId').value = '';
    document.querySelector('#modalCita .modal-title').textContent = 'Nueva Cita';
    abrirModal('modalCita');
}

window.nuevaCita = nuevaCita;
window.editarCita = editarCita;
window.guardarCita = guardarCita;
window.eliminarCita = eliminarCita;