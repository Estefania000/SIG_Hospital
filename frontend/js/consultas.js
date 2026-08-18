// ==============================================================
// consultas.js - Funciones específicas para el módulo de consultas
// ==============================================================

async function editarConsulta(id) {
    try {
        const consulta = await apiFetch(`/consultas/${id}`);
        if (!consulta) return;
        
        document.getElementById('consultaId').value = id;
        document.getElementById('paciente_id_consulta').value = consulta.paciente_id || '';
        document.getElementById('medico_id_consulta').value = consulta.medico_id || '';
        document.getElementById('fecha_consulta').value = consulta.fecha || '';
        document.getElementById('sintomas').value = consulta.sintomas || '';
        document.getElementById('diagnostico_consulta').value = consulta.diagnostico || '';
        document.getElementById('tratamiento_consulta').value = consulta.tratamiento || '';
        document.getElementById('observaciones').value = consulta.observaciones || '';
        
        abrirModal('modalConsulta');
        document.querySelector('#modalConsulta .modal-title').textContent = 'Editar Consulta';
    } catch (error) {
        console.error('Error al editar consulta:', error);
        mostrarAlerta('Error al cargar los datos de la consulta', 'error');
    }
}

function nuevaConsulta() {
    limpiarFormulario('formConsulta');
    document.getElementById('consultaId').value = '';
    document.querySelector('#modalConsulta .modal-title').textContent = 'Nueva Consulta';
    abrirModal('modalConsulta');
}

window.nuevaConsulta = nuevaConsulta;
window.editarConsulta = editarConsulta;
window.guardarConsulta = guardarConsulta;
window.eliminarConsulta = eliminarConsulta;