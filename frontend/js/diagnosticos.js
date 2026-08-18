// ==============================================================
// diagnosticos.js - Funciones específicas para el módulo de diagnósticos
// ==============================================================

async function editarDiagnostico(id) {
    try {
        const diagnostico = await apiFetch(`/diagnosticos/${id}`);
        if (!diagnostico) return;
        
        document.getElementById('diagnosticoId').value = id;
        document.getElementById('paciente_id_diagnostico').value = diagnostico.paciente_id || '';
        document.getElementById('medico_id_diagnostico').value = diagnostico.medico_id || '';
        document.getElementById('enfermedad').value = diagnostico.enfermedad || '';
        document.getElementById('descripcion_diagnostico').value = diagnostico.descripcion || '';
        document.getElementById('gravedad').value = diagnostico.gravedad || '';
        document.getElementById('fecha_diagnostico').value = diagnostico.fecha || '';
        
        abrirModal('modalDiagnostico');
        document.querySelector('#modalDiagnostico .modal-title').textContent = 'Editar Diagnóstico';
    } catch (error) {
        console.error('Error al editar diagnóstico:', error);
        mostrarAlerta('Error al cargar los datos del diagnóstico', 'error');
    }
}

function nuevoDiagnostico() {
    limpiarFormulario('formDiagnostico');
    document.getElementById('diagnosticoId').value = '';
    document.querySelector('#modalDiagnostico .modal-title').textContent = 'Nuevo Diagnóstico';
    abrirModal('modalDiagnostico');
}

window.nuevoDiagnostico = nuevoDiagnostico;
window.editarDiagnostico = editarDiagnostico;
window.guardarDiagnostico = guardarDiagnostico;
window.eliminarDiagnostico = eliminarDiagnostico;