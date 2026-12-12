let listaTrabajadores = [];   
let idEditando = null;        

vistas.trabajadores = async function () {
  const cont = document.getElementById('trabajadores');
  idEditando = null;

  cont.innerHTML = `
    <h2>Trabajadores</h2>
    <p id="msgTrab"></p>
    <div class="fila"><button id="btnNuevo">Nuevo trabajador</button></div>

    <form id="formTrab" class="tarjeta" hidden>
      <h3 id="tituloForm"></h3>
      <div class="campos">
        <label>DNI <input id="fDni" maxlength="8" inputmode="numeric" required></label>
        <label>Apellidos <input id="fApellidos" maxlength="60" required></label>
        <label>Nombres <input id="fNombres" maxlength="60" required></label>
        <label>Género
          <select id="fGenero">
            <option value="M">M</option>
            <option value="F">F</option>
          </select>
        </label>
        <label>Fecha de nacimiento <input id="fFechanac" type="date" required></label>
        <label>Tipo de contrato
          <select id="fContrato">
            <option value="DIRECTO">Directo</option>
            <option value="TERCERO">Tercero</option>
          </select>
        </label>
      </div>
      <div class="fila">
        <button type="submit">Guardar</button>
        <button type="button" id="btnCancelar" class="secundario">Cancelar</button>
      </div>
    </form>

    <div id="tablaTrab" class="tabla-scroll"></div>`;

  document.getElementById('btnNuevo').addEventListener('click', () => abrirFormulario(null));
  document.getElementById('btnCancelar').addEventListener('click', cerrarFormulario);
  document.getElementById('formTrab').addEventListener('submit', guardarTrabajador);
  document.getElementById('tablaTrab').addEventListener('click', clicTabla);

  await cargarTrabajadores();
};

function mostrarMensaje(texto, esError) {
  const msg = document.getElementById('msgTrab');
  msg.textContent = texto;
  msg.className = esError ? 'error' : 'exito';
}

async function cargarTrabajadores() {
  const caja = document.getElementById('tablaTrab');
  try {
    listaTrabajadores = await api('/api/trabajadores');
    caja.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>DNI</th><th>Apellidos</th><th>Nombres</th><th>Género</th>
            <th>Nacimiento</th><th>Contrato</th><th></th>
          </tr>
        </thead>
        <tbody>
          ${listaTrabajadores.map(t => `
            <tr>
              <td>${esc(t.dni)}</td>
              <td>${esc(t.apellidos)}</td>
              <td>${esc(t.nombres)}</td>
              <td>${esc(t.genero)}</td>
              <td>${fechaCorta(t.fechanac)}</td>
              <td>${esc(t.tipocontrato)}</td>
              <td class="acciones">
                <button class="secundario" data-accion="editar" data-id="${t.idtrabajador}">Editar</button>
                <button class="peligro" data-accion="eliminar" data-id="${t.idtrabajador}">Eliminar</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  } catch (error) {
    caja.innerHTML = `<p class="error">${esc(error.message)}</p>`;
  }
}

// Un solo "oído" para todos los botones de la tabla
function clicTabla(evento) {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const trabajador = listaTrabajadores.find(t => t.idtrabajador === id);

  if (boton.dataset.accion === 'editar') abrirFormulario(trabajador);
  if (boton.dataset.accion === 'eliminar') eliminarTrabajador(trabajador);
}

function abrirFormulario(t) {
  idEditando = t ? t.idtrabajador : null;
  document.getElementById('tituloForm').textContent = t ? 'Editar trabajador' : 'Nuevo trabajador';
  document.getElementById('fDni').value = t ? t.dni : '';
  document.getElementById('fApellidos').value = t ? t.apellidos : '';
  document.getElementById('fNombres').value = t ? t.nombres : '';
  document.getElementById('fGenero').value = t ? t.genero : 'M';
  document.getElementById('fFechanac').value = t ? t.fechanac : '';
  document.getElementById('fContrato').value = t ? t.tipocontrato : 'DIRECTO';

  mostrarMensaje('', false);
  document.getElementById('formTrab').hidden = false;
  document.getElementById('fDni').focus();
}

function cerrarFormulario() {
  document.getElementById('formTrab').hidden = true;
  idEditando = null;
}

async function guardarTrabajador(evento) {
  evento.preventDefault();   // evita que el navegador recargue la página al enviar el formulario

  const datos = {
    dni: document.getElementById('fDni').value.trim(),
    apellidos: document.getElementById('fApellidos').value.trim(),
    nombres: document.getElementById('fNombres').value.trim(),
    genero: document.getElementById('fGenero').value,
    fechanac: document.getElementById('fFechanac').value,
    tipocontrato: document.getElementById('fContrato').value
  };

  const editando = idEditando !== null;
  const url = editando ? '/api/trabajadores/' + idEditando : '/api/trabajadores';

  try {
    await api(url, {
      method: editando ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    cerrarFormulario();
    mostrarMensaje(editando ? 'Trabajador actualizado' : 'Trabajador creado', false);
    await cargarTrabajadores();
  } catch (error) {
    mostrarMensaje(error.message, true);   // el formulario sigue abierto para corregir
  }
}

async function eliminarTrabajador(t) {
  if (!confirm(`¿Eliminar a ${t.nombres} ${t.apellidos}?`)) return;

  try {
    await api('/api/trabajadores/' + t.idtrabajador, { method: 'DELETE' });
    mostrarMensaje('Trabajador eliminado', false);
    await cargarTrabajadores();
  } catch (error) {
    mostrarMensaje(error.message, true);   // ej.: "No se puede eliminar: es candidato o ya votó"
  }
}