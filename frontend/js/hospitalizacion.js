// ==============================================================
// hospitalizacion.js - Funciones específicas para el módulo de hospitalización
// ==============================================================

async function editarHospitalizacion(id) {
    try {
        const hospitalizacion = await apiFetch(`/hospitalizacion/${id}`);
        if (!hospitalizacion) return;
        
        document.getElementById('hospitalizacionId').value = id;
        document.getElementById('paciente_id_hospitalizacion').value = hospitalizacion.paciente_id || '';
        document.getElementById('medico_id_hospitalizacion').value = hospitalizacion.medico_id || '';
        document.getElementById('fecha_ingreso').value = hospitalizacion.fecha_ingreso || '';
        document.getElementById('motivo_hospitalizacion').value = hospitalizacion.motivo || '';
        document.getElementById('habitacion').value = hospitalizacion.habitacion || '';
        document.getElementById('fecha_alta').value = hospitalizacion.fecha_alta || '';
        document.getElementById('estado_hospitalizacion').value = hospitalizacion.estado || 'Activo';
        
        abrirModal('modalHospitalizacion');
        document.querySelector('#modalHospitalizacion .modal-title').textContent = 'Editar Hospitalización';
    } catch (error) {
        console.error('Error al editar hospitalización:', error);
        mostrarAlerta('Error al cargar los datos de la hospitalización', 'error');
    }
}

function nuevaHospitalizacion() {
    limpiarFormulario('formHospitalizacion');
    document.getElementById('hospitalizacionId').value = '';
    document.querySelector('#modalHospitalizacion .modal-title').textContent = 'Nueva Hospitalización';
    abrirModal('modalHospitalizacion');
}

function darAlta(id) {
    if (!confirm('¿Confirmar alta médica para este paciente?')) return;
    
    const data = {
        estado: 'Alta',
        fecha_alta: new Date().toISOString().split('T')[0]
    };
    
    apiFetch(`/hospitalizacion/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    }).then(result => {
        if (result) {
            mostrarAlerta('Alta médica registrada correctamente');
            cargarHospitalizaciones();
            cargarDashboard();
        }
    });
}

window.nuevaHospitalizacion = nuevaHospitalizacion;
window.editarHospitalizacion = editarHospitalizacion;
window.guardarHospitalizacion = guardarHospitalizacion;
window.eliminarHospitalizacion = eliminarHospitalizacion;
window.darAlta = darAlta;