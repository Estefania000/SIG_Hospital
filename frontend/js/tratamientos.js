// ==============================================================
// tratamientos.js - Funciones específicas para el módulo de tratamientos
// ==============================================================

async function editarTratamiento(id) {
    try {
        const tratamiento = await apiFetch(`/tratamientos/${id}`);
        if (!tratamiento) return;
        
        document.getElementById('tratamientoId').value = id;
        document.getElementById('paciente_id_tratamiento').value = tratamiento.paciente_id || '';
        document.getElementById('medico_id_tratamiento').value = tratamiento.medico_id || '';
        document.getElementById('medicamento').value = tratamiento.medicamento || '';
        document.getElementById('dosis').value = tratamiento.dosis || '';
        document.getElementById('duracion').value = tratamiento.duracion || '';
        document.getElementById('fecha_inicio').value = tratamiento.fecha_inicio || '';
        document.getElementById('fecha_fin').value = tratamiento.fecha_fin || '';
        document.getElementById('observaciones_tratamiento').value = tratamiento.observaciones || '';
        
        abrirModal('modalTratamiento');
        document.querySelector('#modalTratamiento .modal-title').textContent = 'Editar Tratamiento';
    } catch (error) {
        console.error('Error al editar tratamiento:', error);
        mostrarAlerta('Error al cargar los datos del tratamiento', 'error');
    }
}

function nuevoTratamiento() {
    limpiarFormulario('formTratamiento');
    document.getElementById('tratamientoId').value = '';
    document.querySelector('#modalTratamiento .modal-title').textContent = 'Nuevo Tratamiento';
    abrirModal('modalTratamiento');
}

window.nuevoTratamiento = nuevoTratamiento;
window.editarTratamiento = editarTratamiento;
window.guardarTratamiento = guardarTratamiento;
window.eliminarTratamiento = eliminarTratamiento;