vistas.equipos = async function () {
  const cont = document.getElementById('equipos');
  cont.innerHTML = '<p class="vacio">Cargando...</p>';

  try {
    const procesos = await api('/api/procesos');

    cont.innerHTML = `
      <h2>Equipos</h2>
      <label for="selEquipo">Comicios</label><br>
      <div class="fila">
        <select id="selEquipo">
          ${procesos.map(p => `
            <option value="${p.idproceso}">
              ${esc(p.nombrecom)} ${esc(p.periodo)} (${fechaCorta(p.diahorainicio)})
            </option>`).join('')}
        </select>
        <button id="btnMostrar">Mostrar</button>
      </div>
      <p id="infoEquipo"></p>
      <div id="listaEquipos" class="tarjetas"></div>`;

    document.getElementById('btnMostrar').addEventListener('click', mostrarEquipos);
    mostrarEquipos();
  } catch (error) {
    cont.innerHTML = `<p class="error">${esc(error.message)}</p>`;
  }
};

async function mostrarEquipos() {
  const idproceso = document.getElementById('selEquipo').value;
  const info = document.getElementById('infoEquipo');
  const lista = document.getElementById('listaEquipos');
  if (!idproceso) return;

  try {
    const datos = await api(`/api/procesos/${idproceso}/candidatos`);
    const p = datos.proceso;

    info.textContent = `${p.objetivo} · ${fechaCorta(p.diahorainicio)}, ${horaCorta(p.diahorainicio)} a ${horaCorta(p.diahorafin)}`;

    lista.innerHTML = datos.candidatos.map(c => `
      <div class="tarjeta">
        <h3>${esc(c.nombres)} ${esc(c.apellidos)}</h3>
        <p class="slogan">"${esc(c.slogan)}"</p>
        <ul>
          ${c.propuestas.map(prop => `<li>${esc(prop)}</li>`).join('')}
        </ul>
      </div>`).join('');
  } catch (error) {
    info.textContent = '';
    lista.innerHTML = `<p class="error">${esc(error.message)}</p>`;
  }
}