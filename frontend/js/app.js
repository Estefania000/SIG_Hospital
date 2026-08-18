// ==============================================================
// app.js - VERSION COMPLETA CON NUEVA PALETA DE COLORES
// ==============================================================

// ==============================================================
// CONFIGURACION
// ==============================================================

const API_URL = 'http://localhost:5000/api';

// ==============================================================
// NUEVA PALETA DE COLORES (VERDE/TEAL/NARANJA/MORADO - SIN AZUL)
// ==============================================================

const COLORES_GRAFICAS = [
    '#2e7d32',
    '#43a047',
    '#66bb6a',
    '#00838f',
    '#0097a7',
    '#26c6da',
    '#ef6c00',
    '#fb8c00',
    '#ffa726',
    '#6a1b9a',
    '#8e24aa',
    '#ab47bc',
    '#c62828',
    '#e53935',
    '#4e342e',
    '#455a64',
];

const COLORES_PASTEL = ['#2e7d32', '#00838f', '#ef6c00', '#6a1b9a', '#c62828', '#4e342e', '#f9a825', '#455a64'];

// ==============================================================
// FUNCIONES AUXILIARES
// ==============================================================

function mostrarAlerta(mensaje, tipo = 'success') {
    const alertaExistente = document.getElementById('alerta');
    if (alertaExistente) alertaExistente.remove();
    
    const alerta = document.createElement('div');
    alerta.id = 'alerta';
    alerta.className = `alert alert-${tipo}`;
    alerta.textContent = mensaje;
    alerta.style.display = 'block';
    alerta.style.position = 'fixed';
    alerta.style.top = '80px';
    alerta.style.right = '20px';
    alerta.style.zIndex = '9999';
    alerta.style.maxWidth = '400px';
    alerta.style.padding = '1rem 1.5rem';
    alerta.style.borderRadius = '8px';
    alerta.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    
    if (tipo === 'success') {
        alerta.style.background = '#e8f5e9';
        alerta.style.color = '#2e7d32';
        alerta.style.borderLeft = '4px solid #2e7d32';
    } else if (tipo === 'error') {
        alerta.style.background = '#ffebee';
        alerta.style.color = '#c62828';
        alerta.style.borderLeft = '4px solid #c62828';
    } else {
        alerta.style.background = '#e3f2fd';
        alerta.style.color = '#0d47a1';
        alerta.style.borderLeft = '4px solid #0d47a1';
    }
    
    document.body.appendChild(alerta);
    setTimeout(() => {
        alerta.style.opacity = '0';
        alerta.style.transition = 'opacity 0.5s';
        setTimeout(() => alerta.remove(), 500);
    }, 4000);
}

function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'flex';
}

function limpiarFormulario(formId) {
    const form = document.getElementById(formId);
    if (form) form.reset();
    const hiddenInputs = form?.querySelectorAll('input[type="hidden"]');
    if (hiddenInputs) {
        hiddenInputs.forEach(input => input.value = '');
    }
}

// ==============================================================
// FUNCIONES DE API
// ==============================================================

async function apiFetch(endpoint, options = {}) {
    try {
        const url = `${API_URL}${endpoint}`;
        console.log('[API] Llamando a:', url);
        
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
            },
            ...options,
        });
        
        console.log('[API] Estado:', response.status);
        
        if (!response.ok) {
            let errorMsg;
            try {
                const errorData = await response.json();
                errorMsg = errorData.error || 'Error en la peticion';
            } catch (e) {
                errorMsg = await response.text() || 'Error en la peticion';
            }
            throw new Error(errorMsg);
        }
        
        const data = await response.json();
        console.log('[API] Datos recibidos:', data);
        return data;
    } catch (error) {
        console.error('[API] Error:', error);
        mostrarAlerta('Error: ' + error.message, 'error');
        return null;
    }
}

// ==============================================================
// CARGAR DATOS PARA SELECTORES
// ==============================================================

let cachePacientes = null;
let cacheMedicos = null;

async function cargarPacientesParaSelect(forceRefresh = false) {
    if (cachePacientes && !forceRefresh) return cachePacientes;
    const pacientes = await apiFetch('/pacientes');
    if (!pacientes) return [];
    cachePacientes = pacientes.map(p => ({
        _id: p._id,
        nombre: `${p.nombre || ''} ${p.apellidos || ''}`.trim() || 'Sin nombre',
        email: p.email || ''
    }));
    return cachePacientes;
}

async function cargarMedicosParaSelect(forceRefresh = false) {
    if (cacheMedicos && !forceRefresh) return cacheMedicos;
    const medicos = await apiFetch('/medicos');
    if (!medicos) return [];
    cacheMedicos = medicos.map(m => ({
        _id: m._id,
        nombre: `${m.nombre || ''} ${m.apellidos || ''}`.trim() || 'Sin nombre',
        especialidad: m.especialidad || ''
    }));
    return cacheMedicos;
}

function llenarSelect(selectId, datos, mostrarCampo = 'nombre') {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    select.innerHTML = '<option value="">Seleccionar...</option>';
    datos.forEach(item => {
        const option = document.createElement('option');
        option.value = item._id;
        let texto = item[mostrarCampo] || '';
        if (item.especialidad) texto += ` - ${item.especialidad}`;
        if (item.email) texto += ` (${item.email})`;
        option.textContent = texto;
        select.appendChild(option);
    });
}

// ==============================================================
// INICIALIZACION DEL DASHBOARD
// ==============================================================

async function cargarDashboard() {
    console.log('[Dashboard] Cargando resumen...');
    try {
        const resumen = await apiFetch('/reportes/resumen');
        console.log('[Dashboard] Resumen recibido:', resumen);
        if (resumen) {
            const el = (id) => document.getElementById(id);
            if (el('totalPacientes')) el('totalPacientes').textContent = resumen.total_pacientes || 0;
            if (el('totalMedicos')) el('totalMedicos').textContent = resumen.total_medicos || 0;
            if (el('totalCitas')) el('totalCitas').textContent = resumen.total_citas || 0;
            if (el('totalHospitalizados')) el('totalHospitalizados').textContent = resumen.total_hospitalizados || 0;
        }
    } catch (error) {
        console.error('[Dashboard] Error:', error);
    }
}

// ==============================================================
// MODULO: PACIENTES
// ==============================================================

async function cargarPacientes() {
    console.log('[Pacientes] Iniciando carga...');
    const tbody = document.getElementById('tablaPacientes');
    if (!tbody) {
        console.error('[Pacientes] Elemento tablaPacientes NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Cargando pacientes...</td></tr>';
    
    const pacientes = await apiFetch('/pacientes');
    console.log('[Pacientes] Datos recibidos:', pacientes);
    
    if (!pacientes) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar pacientes</td></tr>';
        return;
    }
    
    if (pacientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #6c757d;">No hay pacientes registrados</td></tr>';
        return;
    }
    
    let html = '';
    pacientes.forEach(p => {
        html += `
            <tr>
                <td><strong>${p.nombre || ''} ${p.apellidos || ''}</strong></td>
                <td>${p.email || 'Sin email'}</td>
                <td>${p.telefono || 'Sin telefono'}</td>
                <td>${p.fecha_nacimiento || 'Sin fecha'}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarPaciente('${p._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarPaciente('${p._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Pacientes] Tabla renderizada con', pacientes.length, 'registros');
}

async function guardarPaciente() {
    console.log('[Pacientes] Guardando...');
    const nombre = document.getElementById('nombre')?.value?.trim() || '';
    const apellidos = document.getElementById('apellidos')?.value?.trim() || '';
    const email = document.getElementById('email')?.value?.trim() || '';
    const telefono = document.getElementById('telefono')?.value?.trim() || '';
    const fecha_nacimiento = document.getElementById('fecha_nacimiento')?.value || '';
    const genero = document.getElementById('genero')?.value || '';
    const direccion = document.getElementById('direccion')?.value?.trim() || '';
    const tipo_sangre = document.getElementById('tipo_sangre')?.value || '';
    const alergias = document.getElementById('alergias')?.value?.trim() || '';
    
    if (!nombre) { mostrarAlerta('El campo "Nombre" es obligatorio', 'error'); return; }
    if (!email) { mostrarAlerta('El campo "Email" es obligatorio', 'error'); return; }
    
    const data = { nombre, apellidos, email, telefono, fecha_nacimiento, genero, direccion, tipo_sangre, alergias };
    const id = document.getElementById('pacienteId')?.value;
    
    let result;
    if (id) {
        console.log('[Pacientes] Actualizando ID:', id);
        result = await apiFetch(`/pacientes/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Paciente actualizado correctamente');
    } else {
        console.log('[Pacientes] Creando nuevo paciente');
        result = await apiFetch('/pacientes', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Paciente registrado correctamente');
    }
    
    if (result) {
        limpiarFormulario('formPaciente');
        cerrarModal('modalPaciente');
        await cargarPacientes();
        await cargarDashboard();
        cachePacientes = null;
    }
}

async function editarPaciente(id) {
    console.log('[Pacientes] Editando ID:', id);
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
    
    document.querySelector('#modalPaciente .modal-title').textContent = 'Editar Paciente';
    abrirModal('modalPaciente');
}

async function eliminarPaciente(id) {
    if (!confirm('Esta seguro de eliminar este paciente?')) return;
    const result = await apiFetch(`/pacientes/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Paciente eliminado correctamente');
        await cargarPacientes();
        await cargarDashboard();
        cachePacientes = null;
    }
}

function nuevoPaciente() {
    limpiarFormulario('formPaciente');
    document.getElementById('pacienteId').value = '';
    document.querySelector('#modalPaciente .modal-title').textContent = 'Nuevo Paciente';
    abrirModal('modalPaciente');
}

window.nuevoPaciente = nuevoPaciente;
window.editarPaciente = editarPaciente;
window.guardarPaciente = guardarPaciente;
window.eliminarPaciente = eliminarPaciente;
window.cargarPacientes = cargarPacientes;

// ==============================================================
// MODULO: MEDICOS
// ==============================================================

async function cargarMedicos() {
    console.log('[Medicos] Iniciando carga...');
    const tbody = document.getElementById('tablaMedicos');
    if (!tbody) {
        console.error('[Medicos] Elemento tablaMedicos NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Cargando medicos...</td></tr>';
    
    const medicos = await apiFetch('/medicos');
    console.log('[Medicos] Datos recibidos:', medicos);
    
    if (!medicos) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar medicos</td></tr>';
        return;
    }
    
    if (medicos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #6c757d;">No hay medicos registrados</td></tr>';
        return;
    }
    
    let html = '';
    medicos.forEach(m => {
        html += `
            <tr>
                <td><strong>${m.nombre || ''} ${m.apellidos || ''}</strong></td>
                <td><span class="badge badge-info">${m.especialidad || 'Sin especialidad'}</span></td>
                <td>${m.cedula || 'Sin cedula'}</td>
                <td>${m.email || 'Sin email'}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarMedico('${m._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarMedico('${m._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Medicos] Tabla renderizada con', medicos.length, 'registros');
}

async function guardarMedico() {
    console.log('[Medicos] Guardando...');
    const nombre = document.getElementById('nombre_medico')?.value?.trim() || '';
    const apellidos = document.getElementById('apellidos_medico')?.value?.trim() || '';
    const especialidad = document.getElementById('especialidad')?.value?.trim() || '';
    const cedula = document.getElementById('cedula')?.value?.trim() || '';
    const email = document.getElementById('email_medico')?.value?.trim() || '';
    const telefono = document.getElementById('telefono_medico')?.value?.trim() || '';
    const horario_atencion = document.getElementById('horario_atencion')?.value?.trim() || '';
    const consultorio = document.getElementById('consultorio')?.value?.trim() || '';
    
    if (!nombre) { mostrarAlerta('El campo "Nombre" es obligatorio', 'error'); return; }
    if (!especialidad) { mostrarAlerta('El campo "Especialidad" es obligatorio', 'error'); return; }
    if (!cedula) { mostrarAlerta('El campo "Cedula" es obligatorio', 'error'); return; }
    
    const data = { nombre, apellidos, especialidad, cedula, email, telefono, horario_atencion, consultorio };
    const id = document.getElementById('medicoId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/medicos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Medico actualizado correctamente');
    } else {
        result = await apiFetch('/medicos', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Medico registrado correctamente');
    }
    
    if (result) {
        limpiarFormulario('formMedico');
        cerrarModal('modalMedico');
        await cargarMedicos();
        await cargarDashboard();
        cacheMedicos = null;
    }
}

async function editarMedico(id) {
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
    
    document.querySelector('#modalMedico .modal-title').textContent = 'Editar Medico';
    abrirModal('modalMedico');
}

async function eliminarMedico(id) {
    if (!confirm('Esta seguro de eliminar este medico?')) return;
    const result = await apiFetch(`/medicos/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Medico eliminado correctamente');
        await cargarMedicos();
        await cargarDashboard();
        cacheMedicos = null;
    }
}

function nuevoMedico() {
    limpiarFormulario('formMedico');
    document.getElementById('medicoId').value = '';
    document.querySelector('#modalMedico .modal-title').textContent = 'Nuevo Medico';
    abrirModal('modalMedico');
}

window.nuevoMedico = nuevoMedico;
window.editarMedico = editarMedico;
window.guardarMedico = guardarMedico;
window.eliminarMedico = eliminarMedico;
window.cargarMedicos = cargarMedicos;

// ==============================================================
// MODULO: CITAS
// ==============================================================

async function cargarCitas() {
    console.log('[Citas] Iniciando carga...');
    const tbody = document.getElementById('tablaCitas');
    if (!tbody) {
        console.error('[Citas] Elemento tablaCitas NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem;">Cargando citas...</td></tr>';
    
    const citas = await apiFetch('/citas');
    console.log('[Citas] Datos recibidos:', citas);
    
    if (!citas) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar citas</td></tr>';
        return;
    }
    
    if (citas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #6c757d;">No hay citas registradas</td></tr>';
        return;
    }
    
    const pacientes = await cargarPacientesParaSelect();
    const medicos = await cargarMedicosParaSelect();
    
    let html = '';
    citas.forEach(c => {
        const paciente = pacientes.find(p => p._id === c.paciente_id);
        const medico = medicos.find(m => m._id === c.medico_id);
        const nombrePaciente = paciente ? paciente.nombre : c.paciente_id || 'N/A';
        const nombreMedico = medico ? medico.nombre : c.medico_id || 'N/A';
        
        let estadoClass = 'badge-info';
        if (c.estado === 'Cancelada') estadoClass = 'badge-danger';
        else if (c.estado === 'Atendida') estadoClass = 'badge-success';
        else if (c.estado === 'Confirmada') estadoClass = 'badge-warning';
        
        html += `
            <tr>
                <td><strong>${nombrePaciente}</strong></td>
                <td>${nombreMedico}</td>
                <td>${c.fecha || ''}</td>
                <td>${c.hora || ''}</td>
                <td><span class="badge ${estadoClass}">${c.estado || 'Agendada'}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarCita('${c._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarCita('${c._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Citas] Tabla renderizada con', citas.length, 'registros');
}

async function guardarCita() {
    const paciente_id = document.getElementById('paciente_id_cita')?.value || '';
    const medico_id = document.getElementById('medico_id_cita')?.value || '';
    const fecha = document.getElementById('fecha_cita')?.value || '';
    const hora = document.getElementById('hora_cita')?.value || '';
    const motivo = document.getElementById('motivo_cita')?.value?.trim() || '';
    const estado = document.getElementById('estado_cita')?.value || 'Agendada';
    
    if (!paciente_id) { mostrarAlerta('Seleccione un paciente', 'error'); return; }
    if (!medico_id) { mostrarAlerta('Seleccione un medico', 'error'); return; }
    if (!fecha) { mostrarAlerta('Seleccione una fecha', 'error'); return; }
    if (!hora) { mostrarAlerta('Seleccione una hora', 'error'); return; }
    
    const data = { paciente_id, medico_id, fecha, hora, motivo, estado };
    const id = document.getElementById('citaId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/citas/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Cita actualizada correctamente');
    } else {
        result = await apiFetch('/citas', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Cita registrada correctamente');
    }
    
    if (result) {
        limpiarFormulario('formCita');
        cerrarModal('modalCita');
        await cargarCitas();
        await cargarDashboard();
    }
}

async function editarCita(id) {
    const cita = await apiFetch(`/citas/${id}`);
    if (!cita) return;
    
    document.getElementById('citaId').value = id;
    document.getElementById('paciente_id_cita').value = cita.paciente_id || '';
    document.getElementById('medico_id_cita').value = cita.medico_id || '';
    document.getElementById('fecha_cita').value = cita.fecha || '';
    document.getElementById('hora_cita').value = cita.hora || '';
    document.getElementById('motivo_cita').value = cita.motivo || '';
    document.getElementById('estado_cita').value = cita.estado || 'Agendada';
    
    document.querySelector('#modalCita .modal-title').textContent = 'Editar Cita';
    abrirModal('modalCita');
}

async function eliminarCita(id) {
    if (!confirm('Esta seguro de eliminar esta cita?')) return;
    const result = await apiFetch(`/citas/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Cita eliminada correctamente');
        await cargarCitas();
        await cargarDashboard();
    }
}

function nuevaCita() {
    limpiarFormulario('formCita');
    document.getElementById('citaId').value = '';
    document.querySelector('#modalCita .modal-title').textContent = 'Nueva Cita';
    Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]).then(([pacientes, medicos]) => {
        llenarSelect('paciente_id_cita', pacientes);
        llenarSelect('medico_id_cita', medicos);
    });
    abrirModal('modalCita');
}

window.nuevaCita = nuevaCita;
window.editarCita = editarCita;
window.guardarCita = guardarCita;
window.eliminarCita = eliminarCita;
window.cargarCitas = cargarCitas;

// ==============================================================
// MODULO: CONSULTAS
// ==============================================================

async function cargarConsultas() {
    console.log('[Consultas] Iniciando carga...');
    const tbody = document.getElementById('tablaConsultas');
    if (!tbody) {
        console.error('[Consultas] Elemento tablaConsultas NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem;">Cargando consultas...</td></tr>';
    
    const consultas = await apiFetch('/consultas');
    if (!consultas) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar consultas</td></tr>';
        return;
    }
    
    if (consultas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem; color: #6c757d;">No hay consultas registradas</td></tr>';
        return;
    }
    
    const pacientes = await cargarPacientesParaSelect();
    const medicos = await cargarMedicosParaSelect();
    
    let html = '';
    consultas.forEach(c => {
        const paciente = pacientes.find(p => p._id === c.paciente_id);
        const medico = medicos.find(m => m._id === c.medico_id);
        const nombrePaciente = paciente ? paciente.nombre : c.paciente_id || 'N/A';
        const nombreMedico = medico ? medico.nombre : c.medico_id || 'N/A';
        
        html += `
            <tr>
                <td><strong>${nombrePaciente}</strong></td>
                <td>${nombreMedico}</td>
                <td>${c.fecha || ''}</td>
                <td>${(c.diagnostico || '').substring(0, 30)}${c.diagnostico && c.diagnostico.length > 30 ? '...' : ''}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarConsulta('${c._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarConsulta('${c._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Consultas] Tabla renderizada con', consultas.length, 'registros');
}

async function guardarConsulta() {
    const paciente_id = document.getElementById('paciente_id_consulta')?.value || '';
    const medico_id = document.getElementById('medico_id_consulta')?.value || '';
    const fecha = document.getElementById('fecha_consulta')?.value || '';
    const sintomas = document.getElementById('sintomas')?.value?.trim() || '';
    const diagnostico = document.getElementById('diagnostico_consulta')?.value?.trim() || '';
    const tratamiento = document.getElementById('tratamiento_consulta')?.value?.trim() || '';
    const observaciones = document.getElementById('observaciones')?.value?.trim() || '';
    
    if (!paciente_id) { mostrarAlerta('Seleccione un paciente', 'error'); return; }
    if (!medico_id) { mostrarAlerta('Seleccione un medico', 'error'); return; }
    if (!fecha) { mostrarAlerta('Seleccione una fecha', 'error'); return; }
    if (!diagnostico) { mostrarAlerta('El diagnostico es obligatorio', 'error'); return; }
    
    const data = { paciente_id, medico_id, fecha, sintomas, diagnostico, tratamiento, observaciones };
    const id = document.getElementById('consultaId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/consultas/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Consulta actualizada correctamente');
    } else {
        result = await apiFetch('/consultas', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Consulta registrada correctamente');
    }
    
    if (result) {
        limpiarFormulario('formConsulta');
        cerrarModal('modalConsulta');
        await cargarConsultas();
        await cargarDashboard();
    }
}

async function editarConsulta(id) {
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
    
    document.querySelector('#modalConsulta .modal-title').textContent = 'Editar Consulta';
    abrirModal('modalConsulta');
}

async function eliminarConsulta(id) {
    if (!confirm('Esta seguro de eliminar esta consulta?')) return;
    const result = await apiFetch(`/consultas/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Consulta eliminada correctamente');
        await cargarConsultas();
        await cargarDashboard();
    }
}

function nuevaConsulta() {
    limpiarFormulario('formConsulta');
    document.getElementById('consultaId').value = '';
    document.querySelector('#modalConsulta .modal-title').textContent = 'Nueva Consulta';
    Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]).then(([pacientes, medicos]) => {
        llenarSelect('paciente_id_consulta', pacientes);
        llenarSelect('medico_id_consulta', medicos);
    });
    abrirModal('modalConsulta');
}

window.nuevaConsulta = nuevaConsulta;
window.editarConsulta = editarConsulta;
window.guardarConsulta = guardarConsulta;
window.eliminarConsulta = eliminarConsulta;
window.cargarConsultas = cargarConsultas;

// ==============================================================
// MODULO: DIAGNOSTICOS
// ==============================================================

async function cargarDiagnosticos() {
    console.log('[Diagnosticos] Iniciando carga...');
    const tbody = document.getElementById('tablaDiagnosticos');
    if (!tbody) {
        console.error('[Diagnosticos] Elemento tablaDiagnosticos NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem;">Cargando diagnosticos...</td></tr>';
    
    const diagnosticos = await apiFetch('/diagnosticos');
    if (!diagnosticos) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar diagnosticos</td></tr>';
        return;
    }
    
    if (diagnosticos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #6c757d;">No hay diagnosticos registrados</td></tr>';
        return;
    }
    
    const pacientes = await cargarPacientesParaSelect();
    const medicos = await cargarMedicosParaSelect();
    
    let html = '';
    diagnosticos.forEach(d => {
        const paciente = pacientes.find(p => p._id === d.paciente_id);
        const medico = medicos.find(m => m._id === d.medico_id);
        const nombrePaciente = paciente ? paciente.nombre : d.paciente_id || 'N/A';
        const nombreMedico = medico ? medico.nombre : d.medico_id || 'N/A';
        
        let gravedadClass = 'badge-success';
        if (d.gravedad === 'Critico') gravedadClass = 'badge-danger';
        else if (d.gravedad === 'Grave') gravedadClass = 'badge-warning';
        
        html += `
            <tr>
                <td><strong>${nombrePaciente}</strong></td>
                <td>${nombreMedico}</td>
                <td><strong>${d.enfermedad || ''}</strong></td>
                <td><span class="badge ${gravedadClass}">${d.gravedad || 'Leve'}</span></td>
                <td>${d.fecha || ''}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarDiagnostico('${d._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarDiagnostico('${d._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Diagnosticos] Tabla renderizada con', diagnosticos.length, 'registros');
}

async function guardarDiagnostico() {
    const paciente_id = document.getElementById('paciente_id_diagnostico')?.value || '';
    const medico_id = document.getElementById('medico_id_diagnostico')?.value || '';
    const enfermedad = document.getElementById('enfermedad')?.value?.trim() || '';
    const descripcion = document.getElementById('descripcion_diagnostico')?.value?.trim() || '';
    const gravedad = document.getElementById('gravedad')?.value || 'Leve';
    const fecha = document.getElementById('fecha_diagnostico')?.value || '';
    
    if (!paciente_id) { mostrarAlerta('Seleccione un paciente', 'error'); return; }
    if (!medico_id) { mostrarAlerta('Seleccione un medico', 'error'); return; }
    if (!enfermedad) { mostrarAlerta('La enfermedad es obligatoria', 'error'); return; }
    if (!fecha) { mostrarAlerta('Seleccione una fecha', 'error'); return; }
    
    const data = { paciente_id, medico_id, enfermedad, descripcion, gravedad, fecha };
    const id = document.getElementById('diagnosticoId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/diagnosticos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Diagnostico actualizado correctamente');
    } else {
        result = await apiFetch('/diagnosticos', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Diagnostico registrado correctamente');
    }
    
    if (result) {
        limpiarFormulario('formDiagnostico');
        cerrarModal('modalDiagnostico');
        await cargarDiagnosticos();
        await cargarDashboard();
    }
}

async function editarDiagnostico(id) {
    const diagnostico = await apiFetch(`/diagnosticos/${id}`);
    if (!diagnostico) return;
    
    document.getElementById('diagnosticoId').value = id;
    document.getElementById('paciente_id_diagnostico').value = diagnostico.paciente_id || '';
    document.getElementById('medico_id_diagnostico').value = diagnostico.medico_id || '';
    document.getElementById('enfermedad').value = diagnostico.enfermedad || '';
    document.getElementById('descripcion_diagnostico').value = diagnostico.descripcion || '';
    document.getElementById('gravedad').value = diagnostico.gravedad || '';
    document.getElementById('fecha_diagnostico').value = diagnostico.fecha || '';
    
    document.querySelector('#modalDiagnostico .modal-title').textContent = 'Editar Diagnostico';
    abrirModal('modalDiagnostico');
}

async function eliminarDiagnostico(id) {
    if (!confirm('Esta seguro de eliminar este diagnostico?')) return;
    const result = await apiFetch(`/diagnosticos/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Diagnostico eliminado correctamente');
        await cargarDiagnosticos();
        await cargarDashboard();
    }
}

function nuevoDiagnostico() {
    limpiarFormulario('formDiagnostico');
    document.getElementById('diagnosticoId').value = '';
    document.querySelector('#modalDiagnostico .modal-title').textContent = 'Nuevo Diagnostico';
    Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]).then(([pacientes, medicos]) => {
        llenarSelect('paciente_id_diagnostico', pacientes);
        llenarSelect('medico_id_diagnostico', medicos);
    });
    abrirModal('modalDiagnostico');
}

window.nuevoDiagnostico = nuevoDiagnostico;
window.editarDiagnostico = editarDiagnostico;
window.guardarDiagnostico = guardarDiagnostico;
window.eliminarDiagnostico = eliminarDiagnostico;
window.cargarDiagnosticos = cargarDiagnosticos;

// ==============================================================
// MODULO: TRATAMIENTOS
// ==============================================================

async function cargarTratamientos() {
    console.log('[Tratamientos] Iniciando carga...');
    const tbody = document.getElementById('tablaTratamientos');
    if (!tbody) {
        console.error('[Tratamientos] Elemento tablaTratamientos NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem;">Cargando tratamientos...</td></tr>';
    
    const tratamientos = await apiFetch('/tratamientos');
    if (!tratamientos) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar tratamientos</td></tr>';
        return;
    }
    
    if (tratamientos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #6c757d;">No hay tratamientos registrados</td></tr>';
        return;
    }
    
    const pacientes = await cargarPacientesParaSelect();
    const medicos = await cargarMedicosParaSelect();
    
    let html = '';
    tratamientos.forEach(t => {
        const paciente = pacientes.find(p => p._id === t.paciente_id);
        const medico = medicos.find(m => m._id === t.medico_id);
        const nombrePaciente = paciente ? paciente.nombre : t.paciente_id || 'N/A';
        const nombreMedico = medico ? medico.nombre : t.medico_id || 'N/A';
        
        html += `
            <tr>
                <td><strong>${nombrePaciente}</strong></td>
                <td>${nombreMedico}</td>
                <td><strong>${t.medicamento || ''}</strong></td>
                <td>${t.dosis || ''}</td>
                <td>${t.fecha_inicio || ''}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarTratamiento('${t._id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarTratamiento('${t._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Tratamientos] Tabla renderizada con', tratamientos.length, 'registros');
}

async function guardarTratamiento() {
    const paciente_id = document.getElementById('paciente_id_tratamiento')?.value || '';
    const medico_id = document.getElementById('medico_id_tratamiento')?.value || '';
    const medicamento = document.getElementById('medicamento')?.value?.trim() || '';
    const dosis = document.getElementById('dosis')?.value?.trim() || '';
    const duracion = document.getElementById('duracion')?.value?.trim() || '';
    const fecha_inicio = document.getElementById('fecha_inicio')?.value || '';
    const fecha_fin = document.getElementById('fecha_fin')?.value || '';
    const observaciones = document.getElementById('observaciones_tratamiento')?.value?.trim() || '';
    
    if (!paciente_id) { mostrarAlerta('Seleccione un paciente', 'error'); return; }
    if (!medico_id) { mostrarAlerta('Seleccione un medico', 'error'); return; }
    if (!medicamento) { mostrarAlerta('El medicamento es obligatorio', 'error'); return; }
    if (!fecha_inicio) { mostrarAlerta('Seleccione una fecha de inicio', 'error'); return; }
    
    const data = { paciente_id, medico_id, medicamento, dosis, duracion, fecha_inicio, fecha_fin, observaciones };
    const id = document.getElementById('tratamientoId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/tratamientos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Tratamiento actualizado correctamente');
    } else {
        result = await apiFetch('/tratamientos', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Tratamiento registrado correctamente');
    }
    
    if (result) {
        limpiarFormulario('formTratamiento');
        cerrarModal('modalTratamiento');
        await cargarTratamientos();
        await cargarDashboard();
    }
}

async function editarTratamiento(id) {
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
    
    document.querySelector('#modalTratamiento .modal-title').textContent = 'Editar Tratamiento';
    abrirModal('modalTratamiento');
}

async function eliminarTratamiento(id) {
    if (!confirm('Esta seguro de eliminar este tratamiento?')) return;
    const result = await apiFetch(`/tratamientos/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Tratamiento eliminado correctamente');
        await cargarTratamientos();
        await cargarDashboard();
    }
}

function nuevoTratamiento() {
    limpiarFormulario('formTratamiento');
    document.getElementById('tratamientoId').value = '';
    document.querySelector('#modalTratamiento .modal-title').textContent = 'Nuevo Tratamiento';
    Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]).then(([pacientes, medicos]) => {
        llenarSelect('paciente_id_tratamiento', pacientes);
        llenarSelect('medico_id_tratamiento', medicos);
    });
    abrirModal('modalTratamiento');
}

window.nuevoTratamiento = nuevoTratamiento;
window.editarTratamiento = editarTratamiento;
window.guardarTratamiento = guardarTratamiento;
window.eliminarTratamiento = eliminarTratamiento;
window.cargarTratamientos = cargarTratamientos;

// ==============================================================
// MODULO: HOSPITALIZACION
// ==============================================================

async function cargarHospitalizaciones() {
    console.log('[Hospitalizacion] Iniciando carga...');
    const tbody = document.getElementById('tablaHospitalizacion');
    if (!tbody) {
        console.error('[Hospitalizacion] Elemento tablaHospitalizacion NO encontrado');
        return;
    }
    
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem;">Cargando hospitalizaciones...</td></tr>';
    
    const hospitalizaciones = await apiFetch('/hospitalizacion');
    if (!hospitalizaciones) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #c62828;">Error al cargar hospitalizaciones</td></tr>';
        return;
    }
    
    if (hospitalizaciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #6c757d;">No hay hospitalizaciones registradas</td></tr>';
        return;
    }
    
    const pacientes = await cargarPacientesParaSelect();
    const medicos = await cargarMedicosParaSelect();
    
    let html = '';
    hospitalizaciones.forEach(h => {
        const paciente = pacientes.find(p => p._id === h.paciente_id);
        const medico = medicos.find(m => m._id === h.medico_id);
        const nombrePaciente = paciente ? paciente.nombre : h.paciente_id || 'N/A';
        const nombreMedico = medico ? medico.nombre : h.medico_id || 'N/A';
        
        html += `
            <tr>
                <td><strong>${nombrePaciente}</strong></td>
                <td>${nombreMedico}</td>
                <td>${h.fecha_ingreso || ''}</td>
                <td>${h.habitacion || ''}</td>
                <td><span class="badge ${h.estado === 'Alta' ? 'badge-success' : 'badge-danger'}">${h.estado || 'Activo'}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="editarHospitalizacion('${h._id}')">Editar</button>
                    ${h.estado !== 'Alta' ? `<button class="btn btn-success btn-sm" onclick="darAlta('${h._id}')">Dar Alta</button>` : ''}
                    <button class="btn btn-danger btn-sm" onclick="eliminarHospitalizacion('${h._id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    console.log('[Hospitalizacion] Tabla renderizada con', hospitalizaciones.length, 'registros');
}

async function guardarHospitalizacion() {
    const paciente_id = document.getElementById('paciente_id_hospitalizacion')?.value || '';
    const medico_id = document.getElementById('medico_id_hospitalizacion')?.value || '';
    const fecha_ingreso = document.getElementById('fecha_ingreso')?.value || '';
    const motivo = document.getElementById('motivo_hospitalizacion')?.value?.trim() || '';
    const habitacion = document.getElementById('habitacion')?.value?.trim() || '';
    const fecha_alta = document.getElementById('fecha_alta')?.value || '';
    const estado = document.getElementById('estado_hospitalizacion')?.value || 'Activo';
    
    if (!paciente_id) { mostrarAlerta('Seleccione un paciente', 'error'); return; }
    if (!medico_id) { mostrarAlerta('Seleccione un medico', 'error'); return; }
    if (!fecha_ingreso) { mostrarAlerta('Seleccione una fecha de ingreso', 'error'); return; }
    
    const data = { paciente_id, medico_id, fecha_ingreso, motivo, habitacion, fecha_alta, estado };
    const id = document.getElementById('hospitalizacionId')?.value;
    
    let result;
    if (id) {
        result = await apiFetch(`/hospitalizacion/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Hospitalizacion actualizada correctamente');
    } else {
        result = await apiFetch('/hospitalizacion', { method: 'POST', body: JSON.stringify(data) });
        if (result) mostrarAlerta('Hospitalizacion registrada correctamente');
    }
    
    if (result) {
        limpiarFormulario('formHospitalizacion');
        cerrarModal('modalHospitalizacion');
        await cargarHospitalizaciones();
        await cargarDashboard();
    }
}

async function editarHospitalizacion(id) {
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
    
    document.querySelector('#modalHospitalizacion .modal-title').textContent = 'Editar Hospitalizacion';
    abrirModal('modalHospitalizacion');
}

async function eliminarHospitalizacion(id) {
    if (!confirm('Esta seguro de eliminar esta hospitalizacion?')) return;
    const result = await apiFetch(`/hospitalizacion/${id}`, { method: 'DELETE' });
    if (result) {
        mostrarAlerta('Hospitalizacion eliminada correctamente');
        await cargarHospitalizaciones();
        await cargarDashboard();
    }
}

async function darAlta(id) {
    if (!confirm('Confirmar alta medica para este paciente?')) return;
    const data = {
        estado: 'Alta',
        fecha_alta: new Date().toISOString().split('T')[0]
    };
    const result = await apiFetch(`/hospitalizacion/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
    if (result) {
        mostrarAlerta('Alta medica registrada correctamente');
        await cargarHospitalizaciones();
        await cargarDashboard();
    }
}

function nuevaHospitalizacion() {
    limpiarFormulario('formHospitalizacion');
    document.getElementById('hospitalizacionId').value = '';
    document.querySelector('#modalHospitalizacion .modal-title').textContent = 'Nueva Hospitalizacion';
    Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]).then(([pacientes, medicos]) => {
        llenarSelect('paciente_id_hospitalizacion', pacientes);
        llenarSelect('medico_id_hospitalizacion', medicos);
    });
    abrirModal('modalHospitalizacion');
}

window.nuevaHospitalizacion = nuevaHospitalizacion;
window.editarHospitalizacion = editarHospitalizacion;
window.guardarHospitalizacion = guardarHospitalizacion;
window.eliminarHospitalizacion = eliminarHospitalizacion;
window.darAlta = darAlta;
window.cargarHospitalizaciones = cargarHospitalizaciones;

// ==============================================================
// MODULO: REPORTES CON GRAFICAS Y CONCLUSIONES
// ==============================================================

// ==============================================================
// FUNCION PARA GENERAR CONCLUSIONES INDIVIDUALES
// ==============================================================

function generarConclusionIndividual(tipo, datos) {
    const elementoId = `conclusion${tipo}`;
    const elemento = document.getElementById(elementoId);
    if (!elemento) {
        console.warn(`Elemento "${elementoId}" no encontrado`);
        return;
    }
    
    let texto = '';
    const total = datos.reduce((sum, d) => sum + (d.valor || 0), 0);
    
    if (total === 0) {
        texto = 'No hay datos suficientes para generar una conclusion.';
    } else {
        const max = datos.reduce((max, d) => d.valor > max.valor ? d : max, datos[0]);
        const pct = ((max.valor / total) * 100).toFixed(1);
        
        switch(tipo) {
            case 'Histograma':
                texto = `Se analizaron <strong>${total}</strong> pacientes. El rango de edad con mayor concentracion es <strong>${max.label}</strong> con ${max.valor} pacientes (${pct}% del total).`;
                break;
            case 'Especialidades':
                texto = `Se registran <strong>${total}</strong> medicos. La especialidad con mayor demanda es <strong>${max.label}</strong> con ${max.valor} (${pct}%).`;
                break;
            case 'Diagnosticos':
                texto = `Se registraron <strong>${total}</strong> diagnosticos. El mas frecuente es <strong>${max.label}</strong> con ${max.valor} casos (${pct}%).`;
                break;
            // ==============================================================
// CONCLUSIÓN PARA EVOLUCIÓN - MEJORADA
// ==============================================================

case 'Evolucion':
    if (datos && datos.length > 0) {
        const total = datos.reduce((sum, d) => sum + d.valor, 0);
        if (total > 0) {
            const max = datos.reduce((max, d) => d.valor > max.valor ? d : max, datos[0]);
            const mesesConDatos = datos.filter(d => d.valor > 0);
            const promedio = (total / datos.length).toFixed(1);
            
            texto = `Se registraron <strong>${total}</strong> citas en total. `;
            
            if (mesesConDatos.length === 1) {
                // Solo un mes con datos
                texto += `El único mes con actividad fue <strong>${max.label}</strong> con ${max.valor} citas. `;
                texto += `El promedio mensual es de <strong>${promedio}</strong>. `;
                texto += 'Se recomienda continuar registrando datos para identificar tendencias.';
            } else {
                // Múltiples meses
                const min = datos.reduce((min, d) => d.valor > 0 && d.valor < min.valor ? d : min, max);
                texto += `El mes con mayor demanda fue <strong>${max.label}</strong> con ${max.valor} citas. `;
                if (min.valor > 0 && min.label !== max.label) {
                    texto += `El mes con menor actividad fue <strong>${min.label}</strong> con ${min.valor} citas. `;
                }
                texto += `El promedio mensual de citas es de <strong>${promedio}</strong>. `;
                
                // Tendencia
                const firstHalf = datos.slice(0, Math.floor(datos.length/2)).reduce((sum, d) => sum + d.valor, 0);
                const secondHalf = datos.slice(Math.floor(datos.length/2)).reduce((sum, d) => sum + d.valor, 0);
                if (secondHalf > firstHalf && total > 0) {
                    texto += 'Se observa una <strong>tendencia positiva</strong> en la demanda de servicios médicos.';
                } else if (secondHalf < firstHalf && total > 0) {
                    texto += 'Se observa una <strong>tendencia negativa</strong> en la demanda de servicios médicos.';
                } else if (total > 0) {
                    texto += 'La demanda de servicios médicos se ha <strong>mantenido estable</strong>.';
                }
            }
        } else {
            texto = 'No hay citas registradas en el período analizado.';
        }
    } else {
        texto = 'No hay datos disponibles para este análisis.';
    }
    break;
            case 'Pastel':
                texto = `De <strong>${total}</strong> citas, <strong>${max.label}</strong> representa el ${pct}% (${max.valor} citas).`;
                break;
            case 'Medicamentos':
                texto = `El medicamento mas recetado es <strong>${max.label}</strong> con ${max.valor} recetas (${pct}%).`;
                break;
            default:
                texto = `Analisis completado: ${total} registros analizados.`;
        }
    }
    
    elemento.innerHTML = `<strong>Conclusion:</strong> ${texto}`;
    console.log(`Conclusion ${tipo} generada:`, texto);
}

// ==============================================================
// FUNCION PRINCIPAL DE REPORTES
// ==============================================================

async function cargarReportes() {
    console.log('[Reportes] Iniciando carga...');
    
    try {
        // ==============================================================
        // 1. CARGAR RESUMEN
        // ==============================================================
        const resumen = await apiFetch('/reportes/resumen');
        if (resumen) {
            const el = (id) => document.getElementById(id);
            if (el('resumenPacientes')) el('resumenPacientes').textContent = resumen.total_pacientes || 0;
            if (el('resumenMedicos')) el('resumenMedicos').textContent = resumen.total_medicos || 0;
            if (el('resumenCitas')) el('resumenCitas').textContent = resumen.total_citas || 0;
            if (el('resumenHospitalizados')) el('resumenHospitalizados').textContent = resumen.total_hospitalizados || 0;
        }
        
        // ==============================================================
        // 2. CARGAR ESPECIALIDADES
        // ==============================================================
        const especialidades = await apiFetch('/reportes/especialidades');
        let datosEspecialidades = [];
        const tbodyEsp = document.getElementById('tablaEspecialidades');
        
        if (especialidades && especialidades.length > 0) {
            const total = especialidades.reduce((s, e) => s + (e.total || 0), 0);
            datosEspecialidades = especialidades.map(e => ({
                label: e._id || 'Sin especificar',
                valor: e.total || 0
            }));
            
            if (tbodyEsp) {
                tbodyEsp.innerHTML = especialidades.map(e => {
                    const pct = total > 0 ? ((e.total / total) * 100).toFixed(1) : 0;
                    return `<tr><td><strong>${e._id || 'Sin especificar'}</strong></td><td>${e.total || 0}</td><td>${pct}%</td></tr>`;
                }).join('');
            }
            
            dibujarBarrasVerticales('graficaEspecialidades', datosEspecialidades, 
                'Distribucion por Especialidad Medica', 'Cantidad de medicos por especialidad');
            generarConclusionIndividual('Especialidades', datosEspecialidades);
        } else if (tbodyEsp) {
            tbodyEsp.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 0.8rem; color: #6c757d;">No hay datos disponibles</td></tr>';
        }
        
        // ==============================================================
        // 3. CARGAR DIAGNOSTICOS
        // ==============================================================
        const diagnosticos = await apiFetch('/reportes/diagnosticos');
        let datosDiagnosticos = [];
        const tbodyDiag = document.getElementById('tablaDiagnosticosPopulares');
        
        if (diagnosticos && diagnosticos.length > 0) {
            const total = diagnosticos.reduce((s, d) => s + (d.total || 0), 0);
            datosDiagnosticos = diagnosticos.map(d => ({
                label: d._id || 'Sin especificar',
                valor: d.total || 0
            }));
            
            if (tbodyDiag) {
                tbodyDiag.innerHTML = diagnosticos.map(d => {
                    const pct = total > 0 ? ((d.total / total) * 100).toFixed(1) : 0;
                    return `<tr><td><strong>${d._id || 'Sin especificar'}</strong></td><td>${d.total || 0}</td><td>${pct}%</td></tr>`;
                }).join('');
            }
            
            dibujarBarrasHorizontales('graficaDiagnosticos', datosDiagnosticos,
                'Diagnosticos Mas Frecuentes', 'Top enfermedades diagnosticadas');
            generarConclusionIndividual('Diagnosticos', datosDiagnosticos);
        } else if (tbodyDiag) {
            tbodyDiag.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 0.8rem; color: #6c757d;">No hay datos disponibles</td></tr>';
        }
        
// ==============================================================
// 4. CARGAR CITAS PARA EVOLUCIÓN
// ==============================================================

const citas = await apiFetch('/citas');
let datosEvolucion = [];
let datosPastel = [];

if (citas && citas.length > 0) {
    console.log(`📋 [Reportes] ${citas.length} citas encontradas`);
    
    // Evolución de citas por mes
    const meses = {};
    citas.forEach(c => {
        if (c.fecha) {
            const mes = c.fecha.substring(0, 7);
            meses[mes] = (meses[mes] || 0) + 1;
            console.log(`📅 Cita en: ${mes}`);
        }
    });
    
    const keys = Object.keys(meses).sort();
    console.log(`📊 Meses encontrados: ${keys.length}`);
    
    if (keys.length > 0) {
        const mesesNombres = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        datosEvolucion = keys.map(k => {
            const [year, month] = k.split('-');
            return { 
                label: mesesNombres[parseInt(month) - 1] + ' ' + year, 
                valor: meses[k] 
            };
        });
        console.log('📊 Datos de evolución:', datosEvolucion);
    } else {
        // Si no hay fechas, usar datos de ejemplo
        datosEvolucion = [
            { label: 'Ene 2026', valor: 0 },
            { label: 'Feb 2026', valor: 0 },
            { label: 'Mar 2026', valor: 0 },
            { label: 'Abr 2026', valor: 0 },
            { label: 'May 2026', valor: 0 },
            { label: 'Jun 2026', valor: 0 },
            { label: 'Jul 2026', valor: 0 },
            { label: 'Ago 2026', valor: citas.length }
        ];
    }
    
    // Dibujar gráfica de evolución
    setTimeout(() => {
        dibujarGraficoLineas('graficaEvolucion', datosEvolucion,
            'Demanda de Servicios Médicos', 'Evolución de citas por mes - Periodo 2026');
        generarConclusionIndividual('Evolucion', datosEvolucion);
    }, 100);
    
    // Estados de citas (Pastel)
    const estados = {};
    citas.forEach(c => {
        const estado = c.estado || 'Agendada';
        estados[estado] = (estados[estado] || 0) + 1;
    });
    datosPastel = Object.entries(estados).map(([label, valor]) => ({ label, valor }));
    
    setTimeout(() => {
        dibujarGraficoPastel('graficaPastel', datosPastel,
            'Cancelación de Citas', 'Distribución por estado de cita');
        generarConclusionIndividual('Pastel', datosPastel);
    }, 200);
    
} else {
    console.warn('⚠️ No hay citas registradas');
    // Datos de ejemplo para mostrar
    datosEvolucion = [
        { label: 'Ene 2026', valor: 0 },
        { label: 'Feb 2026', valor: 0 },
        { label: 'Mar 2026', valor: 0 },
        { label: 'Abr 2026', valor: 0 },
        { label: 'May 2026', valor: 0 },
        { label: 'Jun 2026', valor: 0 },
        { label: 'Jul 2026', valor: 0 },
        { label: 'Ago 2026', valor: 0 }
    ];
    
    setTimeout(() => {
        dibujarGraficoLineas('graficaEvolucion', datosEvolucion,
            'Demanda de Servicios Médicos', 'Evolución de citas por mes - Periodo 2026');
        generarConclusionIndividual('Evolucion', datosEvolucion);
    }, 100);
}
        
        // ==============================================================
        // 5. CARGAR PACIENTES PARA HISTOGRAMA
        // ==============================================================
        const pacientes = await apiFetch('/pacientes');
        let datosHistograma = [];
        
        if (pacientes && pacientes.length > 0) {
            const rangos = { '0-17': 0, '18-30': 0, '31-45': 0, '46-60': 0, '60+': 0 };
            pacientes.forEach(p => {
                if (p.fecha_nacimiento) {
                    const edad = calcularEdad(p.fecha_nacimiento);
                    if (edad < 18) rangos['0-17']++;
                    else if (edad <= 30) rangos['18-30']++;
                    else if (edad <= 45) rangos['31-45']++;
                    else if (edad <= 60) rangos['46-60']++;
                    else rangos['60+']++;
                }
            });
            datosHistograma = Object.entries(rangos).map(([label, valor]) => ({ label, valor }));
            
            dibujarHistograma('graficaHistograma', datosHistograma,
                'Distribucion de Pacientes por Rango de Edad', 'Periodo Enero - Diciembre 2026');
            generarConclusionIndividual('Histograma', datosHistograma);
        }
        
        // ==============================================================
        // 6. CARGAR MEDICAMENTOS
        // ==============================================================
        const tratamientos = await apiFetch('/tratamientos');
        let datosMedicamentos = [];
        const tbodyMed = document.getElementById('tablaMedicamentos');
        
        if (tratamientos && tratamientos.length > 0) {
            const medicamentos = {};
            tratamientos.forEach(t => {
                if (t.medicamento) {
                    medicamentos[t.medicamento] = (medicamentos[t.medicamento] || 0) + 1;
                }
            });
            const sorted = Object.entries(medicamentos).sort((a, b) => b[1] - a[1]).slice(0, 5);
            datosMedicamentos = sorted.map(([label, valor]) => ({ label, valor }));
            
            if (tbodyMed && sorted.length > 0) {
                const total = sorted.reduce((s, d) => s + d[1], 0);
                tbodyMed.innerHTML = sorted.map(([label, valor]) => {
                    const pct = total > 0 ? ((valor / total) * 100).toFixed(1) : 0;
                    return `<tr><td><strong>${label}</strong></td><td>${valor}</td><td>${pct}%</td></tr>`;
                }).join('');
            }
            
            dibujarBarrasVerticales('graficaMedicamentos', datosMedicamentos,
                'Uso de Medicamentos', 'Top 5 medicamentos mas recetados');
            generarConclusionIndividual('Medicamentos', datosMedicamentos);
        } else if (tbodyMed) {
            tbodyMed.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 0.8rem; color: #6c757d;">No hay datos disponibles</td></tr>';
        }
        
        // ==============================================================
        // 7. CONCLUSION FINAL
        // ==============================================================
        const conclusion = document.getElementById('conclusionFinal');
        if (conclusion) {
            let texto = '';
            const totalPacientes = pacientes ? pacientes.length : 0;
            const totalCitas = citas ? citas.length : 0;
            
            texto += `El sistema SIG-Hospital ha procesado <strong>${totalPacientes}</strong> pacientes. `;
            
            if (citas && citas.length > 0) {
                const atendidas = citas.filter(c => c.estado === 'Atendida').length;
                const tasa = totalCitas > 0 ? ((atendidas / totalCitas) * 100).toFixed(1) : 0;
                texto += `Se registraron <strong>${totalCitas}</strong> citas con tasa de atencion del <strong>${tasa}%</strong>. `;
            }
            
            if (diagnosticos && diagnosticos.length > 0) {
                const maxDiag = diagnosticos.reduce((max, d) => d.total > max.total ? d : max, diagnosticos[0]);
                texto += `El diagnostico mas frecuente es <strong>${maxDiag._id || 'Sin especificar'}</strong> con ${maxDiag.total} casos.`;
            }
            
            if (especialidades && especialidades.length > 0) {
                const maxEsp = especialidades.reduce((max, e) => e.total > max.total ? e : max, especialidades[0]);
                texto += ` La especialidad con mayor demanda es <strong>${maxEsp._id || 'Sin especificar'}</strong> con ${maxEsp.total} medicos.`;
            }
            
            conclusion.innerHTML = texto;
        }
        
        console.log('[Reportes] Carga completada con conclusiones');
        
    } catch (error) {
        console.error('[Reportes] Error:', error);
        mostrarAlerta('Error al cargar los reportes', 'error');
    }
}

// ==============================================================
// FUNCIONES DE GRAFICAS CON NUEVA PALETA DE COLORES
// ==============================================================

// ==============================================================
// 1. HISTOGRAMA - ALINEADO A LA IZQUIERDA
// ==============================================================

function dibujarHistograma(canvasId, datos, titulo, subtitulo) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const width = rect.width;
    const height = rect.height;
    const padding = { top: 8, right: 15, bottom: 35, left: 45 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    if (!datos || datos.length === 0 || datos.every(d => d.valor === 0)) {
        ctx.fillStyle = '#999';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    const maxValue = Math.max(...datos.map(d => d.valor || 0), 1);
    const barWidth = Math.min(chartWidth / datos.length * 0.6, 40);
    const gap = chartWidth / datos.length;
    
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const y = padding.top + chartHeight - (i / 4) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
        ctx.fillStyle = '#666';
        ctx.font = '8px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(Math.round((i / 4) * maxValue), padding.left - 4, y + 2);
    }
    
    datos.forEach((item, i) => {
        if (item.valor === 0) return;
        const x = padding.left + (i * gap) + (gap - barWidth) / 2;
        const barHeight = (item.valor / maxValue) * chartHeight;
        const y = padding.top + chartHeight - barHeight;
        
        const colorIdx = i % COLORES_GRAFICAS.length;
        ctx.fillStyle = COLORES_GRAFICAS[colorIdx];
        
        ctx.shadowColor = 'rgba(0,0,0,0.05)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        const radius = 2;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + barWidth - radius, y);
        ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
        ctx.lineTo(x + barWidth, padding.top + chartHeight);
        ctx.lineTo(x, padding.top + chartHeight);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 8px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.valor, x + barWidth / 2, y - 4);
        
        ctx.fillStyle = '#555';
        ctx.font = '7px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.label, x + barWidth / 2, padding.top + chartHeight + 14);
    });
}

// ==============================================================
// 2. BARRAS VERTICALES - ALINEADO A LA IZQUIERDA
// ==============================================================

function dibujarBarrasVerticales(canvasId, datos, titulo, subtitulo) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const width = rect.width;
    const height = rect.height;
    const padding = { top: 8, right: 15, bottom: 35, left: 45 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    if (!datos || datos.length === 0 || datos.every(d => d.valor === 0)) {
        ctx.fillStyle = '#999';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    const maxValue = Math.max(...datos.map(d => d.valor || 0), 1);
    const barWidth = Math.min(chartWidth / datos.length * 0.5, 35);
    const gap = chartWidth / datos.length;
    
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const y = padding.top + chartHeight - (i / 4) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
        ctx.fillStyle = '#666';
        ctx.font = '8px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(Math.round((i / 4) * maxValue), padding.left - 4, y + 2);
    }
    
    datos.forEach((item, i) => {
        if (item.valor === 0) return;
        const x = padding.left + (i * gap) + (gap - barWidth) / 2;
        const barHeight = (item.valor / maxValue) * chartHeight;
        const y = padding.top + chartHeight - barHeight;
        
        const colorIdx = i % COLORES_GRAFICAS.length;
        ctx.fillStyle = COLORES_GRAFICAS[colorIdx];
        
        ctx.shadowColor = 'rgba(0,0,0,0.05)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        const radius = 2;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + barWidth - radius, y);
        ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
        ctx.lineTo(x + barWidth, padding.top + chartHeight);
        ctx.lineTo(x, padding.top + chartHeight);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 8px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.valor, x + barWidth / 2, y - 4);
        
        ctx.fillStyle = '#555';
        ctx.font = '7px Arial';
        ctx.textAlign = 'center';
        const label = item.label || '';
        ctx.fillText(label.length > 12 ? label.substring(0, 10) + '...' : label, 
                     x + barWidth / 2, padding.top + chartHeight + 14);
    });
}

// ==============================================================
// 3. BARRAS HORIZONTALES - ALINEADO A LA IZQUIERDA
// ==============================================================

function dibujarBarrasHorizontales(canvasId, datos, titulo, subtitulo) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const width = rect.width;
    const height = rect.height;
    const padding = { top: 8, right: 15, bottom: 15, left: 75 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    if (!datos || datos.length === 0 || datos.every(d => d.valor === 0)) {
        ctx.fillStyle = '#999';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    const maxValue = Math.max(...datos.map(d => d.valor || 0), 1);
    const barHeight = Math.min(chartHeight / datos.length * 0.6, 22);
    const gap = chartHeight / datos.length;
    
    datos.forEach((item, i) => {
        if (item.valor === 0) return;
        const y = padding.top + (i * gap) + (gap - barHeight) / 2;
        const barWidth = (item.valor / maxValue) * chartWidth;
        const x = padding.left;
        
        const colorIdx = i % COLORES_GRAFICAS.length;
        ctx.fillStyle = COLORES_GRAFICAS[colorIdx];
        
        ctx.shadowColor = 'rgba(0,0,0,0.05)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        const radius = 2;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + barWidth - radius, y);
        ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
        ctx.lineTo(x + barWidth, y + barHeight - radius);
        ctx.quadraticCurveTo(x + barWidth, y + barHeight, x + barWidth - radius, y + barHeight);
        ctx.lineTo(x + radius, y + barHeight);
        ctx.quadraticCurveTo(x, y + barHeight, x, y + barHeight - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 8px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(item.valor, x + barWidth + 4, y + barHeight / 2 + 3);
        
        ctx.fillStyle = '#555';
        ctx.font = '7px Arial';
        ctx.textAlign = 'right';
        const label = item.label || '';
        ctx.fillText(label.length > 20 ? label.substring(0, 18) + '...' : label, 
                     x - 4, y + barHeight / 2 + 3);
    });
}

// ==============================================================
// 4. GRÁFICA DE LÍNEAS - CORREGIDA (CON 1 PUNTO)
// ==============================================================

function dibujarGraficoLineas(canvasId, datos, titulo, subtitulo) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
        console.error(`❌ Canvas "${canvasId}" no encontrado`);
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Asegurar que el canvas tiene tamaño
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 700;
    const height = rect.height || 220;
    
    canvas.width = width;
    canvas.height = height;
    
    console.log(`📊 Dibujando gráfica de líneas en "${canvasId}" con ${datos ? datos.length : 0} datos`);
    
    const padding = { top: 15, right: 20, bottom: 35, left: 45 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // Verificar datos
    if (!datos || datos.length === 0) {
        ctx.fillStyle = '#999';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    const values = datos.map(d => d.valor || 0);
    const maxValue = Math.max(...values, 1);
    
    // Si todos los valores son 0, mostrar mensaje
    if (maxValue === 0) {
        ctx.fillStyle = '#999';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay citas registradas', width / 2, height / 2);
        return;
    }
    
    // Cuadrícula
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const y = padding.top + chartHeight - (i / 4) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
        ctx.fillStyle = '#666';
        ctx.font = '8px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(Math.round((i / 4) * maxValue), padding.left - 4, y + 2);
    }
    
    // Filtrar solo meses con datos (valor > 0)
    const datosConValor = datos.filter(d => d.valor > 0);
    const valuesConValor = datosConValor.map(d => d.valor);
    
    // Si solo hay 1 mes con datos, dibujar barra en lugar de línea
    if (datosConValor.length === 1) {
        // Dibujar barra para el único mes con datos
        const item = datosConValor[0];
        const index = datos.indexOf(item);
        const x = padding.left + (index / (datos.length - 1 || 1)) * chartWidth;
        const barHeight = (item.valor / maxValue) * chartHeight;
        const y = padding.top + chartHeight - barHeight;
        const barWidth = Math.min(chartWidth / datos.length * 0.5, 40);
        
        // Barra
        ctx.shadowColor = 'rgba(0,0,0,0.05)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        const grad = ctx.createLinearGradient(x - barWidth/2, y, x - barWidth/2, padding.top + chartHeight);
        grad.addColorStop(0, '#2e7d32');
        grad.addColorStop(1, '#66bb6a');
        ctx.fillStyle = grad;
        
        const radius = 2;
        const bx = x - barWidth/2;
        ctx.beginPath();
        ctx.moveTo(bx + radius, y);
        ctx.lineTo(bx + barWidth - radius, y);
        ctx.quadraticCurveTo(bx + barWidth, y, bx + barWidth, y + radius);
        ctx.lineTo(bx + barWidth, padding.top + chartHeight);
        ctx.lineTo(bx, padding.top + chartHeight);
        ctx.lineTo(bx, y + radius);
        ctx.quadraticCurveTo(bx, y, bx + radius, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#2e7d32';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Valor
        ctx.fillStyle = '#2e7d32';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.valor, x, y - 8);
        
        // Etiqueta
        ctx.fillStyle = '#555';
        ctx.font = '8px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.label || '', x, padding.top + chartHeight + 16);
        
        // Mensaje de "Solo un mes con datos"
        ctx.fillStyle = '#888';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Solo hay datos para un mes', width / 2, height - 5);
        
    } else if (valuesConValor.length >= 2) {
        // Dibujar línea normal con múltiples puntos
        const points = datos.map((d, i) => ({
            x: padding.left + (i / (datos.length - 1)) * chartWidth,
            y: padding.top + chartHeight - (d.valor / maxValue) * chartHeight,
            valor: d.valor
        }));
        
        // Área bajo la curva
        const gradFill = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
        gradFill.addColorStop(0, 'rgba(46, 125, 50, 0.12)');
        gradFill.addColorStop(1, 'rgba(46, 125, 50, 0.02)');
        ctx.fillStyle = gradFill;
        ctx.beginPath();
        ctx.moveTo(points[0].x, padding.top + chartHeight);
        points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
        ctx.closePath();
        ctx.fill();
        
        // Línea
        ctx.strokeStyle = '#2e7d32';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = 'rgba(46, 125, 50, 0.2)';
        ctx.shadowBlur = 4;
        ctx.beginPath();
        points.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        
        // Puntos
        points.forEach((p, i) => {
            ctx.shadowColor = 'rgba(0,0,0,0.08)';
            ctx.shadowBlur = 3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#2e7d32';
            ctx.fill();
            
            ctx.shadowColor = 'transparent';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = 'white';
            ctx.fill();
            
            if (p.valor > 0) {
                ctx.fillStyle = '#2e7d32';
                ctx.font = 'bold 8px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(p.valor, p.x, p.y - 10);
            }
        });
        
        // Etiquetas del eje X
        datos.forEach((item, i) => {
            const x = padding.left + (i / (datos.length - 1)) * chartWidth;
            ctx.fillStyle = '#555';
            ctx.font = '7px Arial';
            ctx.textAlign = 'center';
            const label = item.label || '';
            ctx.fillText(label.length > 10 ? label.substring(0, 8) + '...' : label, 
                         x, padding.top + chartHeight + 14);
        });
    }
    
    console.log(`✅ Gráfica de líneas "${canvasId}" dibujada correctamente`);
}
// ==============================================================
// 5. GRAFICA DE PASTEL - ALINEADO A LA IZQUIERDA
// ==============================================================

function dibujarGraficoPastel(canvasId, datos, titulo, subtitulo) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2 - 20;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 30;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    if (!datos || datos.length === 0 || datos.every(d => d.valor === 0)) {
        ctx.fillStyle = '#999';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    const total = datos.reduce((s, d) => s + (d.valor || 0), 0);
    if (total === 0) {
        ctx.fillStyle = '#999';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No hay datos disponibles', width / 2, height / 2);
        return;
    }
    
    let startAngle = -Math.PI / 2;
    
    datos.forEach((item, i) => {
        const sliceAngle = (item.valor / total) * Math.PI * 2;
        const endAngle = startAngle + sliceAngle;
        
        ctx.shadowColor = 'rgba(0,0,0,0.05)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = COLORES_PASTEL[i % COLORES_PASTEL.length];
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        const pct = ((item.valor / total) * 100).toFixed(1);
        if (pct > 3) {
            const midAngle = startAngle + sliceAngle / 2;
            const textX = centerX + Math.cos(midAngle) * radius * 0.6;
            const textY = centerY + Math.sin(midAngle) * radius * 0.6;
            ctx.fillStyle = 'white';
            ctx.font = 'bold 8px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pct + '%', textX, textY);
        }
        
        const legendX = width - 85;
        const legendY = 20 + i * 18;
        ctx.fillStyle = COLORES_PASTEL[i % COLORES_PASTEL.length];
        ctx.fillRect(legendX, legendY, 12, 10);
        ctx.fillStyle = '#333';
        ctx.font = '7px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const label = item.label || '';
        ctx.fillText(label.length > 10 ? label.substring(0, 8) + '...' : label + ' (' + pct + '%)', 
                     legendX + 16, legendY + 5);
        
        startAngle = endAngle;
    });
}

// ==============================================================
// FUNCION PARA CALCULAR EDAD
// ==============================================================

function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad;
}

// ==============================================================
// FUNCIONES PARA ACCIONES DE REPORTES
// ==============================================================

window.generarResumenEjecutivo = function() {
    mostrarAlerta('Resumen ejecutivo generado correctamente', 'success');
};

window.exportarReporte = function() {
    mostrarAlerta('Reporte exportado correctamente', 'success');
};

window.cargarReportes = cargarReportes;
window.generarResumenEjecutivo = generarResumenEjecutivo;
window.exportarReporte = exportarReporte;

// ==============================================================
// INICIALIZACION
// ==============================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('========================================');
    console.log('SIG-Hospital Iniciado');
    console.log('Pagina:', window.location.pathname);
    console.log('========================================');
    
    const page = window.location.pathname.split('/').pop();
    console.log('Pagina actual:', page);
    
    if (['citas.html', 'consultas.html', 'diagnosticos.html', 'tratamientos.html', 'hospitalizacion.html'].includes(page)) {
        Promise.all([cargarPacientesParaSelect(), cargarMedicosParaSelect()]);
    }
    
    switch(page) {
        case 'index.html':
        case '':
        case '/':
            console.log('Cargando dashboard...');
            cargarDashboard();
            break;
        case 'pacientes.html':
            console.log('Cargando pacientes...');
            setTimeout(cargarPacientes, 100);
            break;
        case 'medicos.html':
            console.log('Cargando medicos...');
            setTimeout(cargarMedicos, 100);
            break;
        case 'citas.html':
            console.log('Cargando citas...');
            setTimeout(cargarCitas, 100);
            break;
        case 'consultas.html':
            console.log('Cargando consultas...');
            setTimeout(cargarConsultas, 100);
            break;
        case 'diagnosticos.html':
            console.log('Cargando diagnosticos...');
            setTimeout(cargarDiagnosticos, 100);
            break;
        case 'tratamientos.html':
            console.log('Cargando tratamientos...');
            setTimeout(cargarTratamientos, 100);
            break;
        case 'hospitalizacion.html':
            console.log('Cargando hospitalizaciones...');
            setTimeout(cargarHospitalizaciones, 100);
            break;
        case 'reportes.html':
            console.log('Cargando reportes...');
            setTimeout(cargarReportes, 200);
            break;
        default:
            console.log('Pagina sin carga automatica:', page);
    }
    
    console.log('SIG-Hospital listo');
    console.log('========================================');
});

window.addEventListener('resize', function() {
    if (window.location.pathname.includes('reportes.html')) {
        cargarReportes();
    }
});