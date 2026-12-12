vistas.home = async function () {
  const cont = document.getElementById('home');
  cont.innerHTML = '<p class="vacio">Cargando...</p>';

  try {
    // En el Home solo tiene sentido ver procesos ya iniciados (activo o finalizado)
    const procesos = (await api('/api/procesos')).filter(p => p.estado !== 'PROXIMO');

    if (procesos.length === 0) {
      cont.innerHTML = '<p class="vacio">Aún no hay comicios para mostrar.</p>';
      return;
    }

    // Por defecto: el activo, o si no hay, el más reciente
    const inicial = procesos.find(p => p.estado === 'ACTIVO') || procesos[0];

    cont.innerHTML = `
      <h2>Resumen de resultados</h2>
      <label for="selProceso">Comicios</label><br>
      <select id="selProceso">
        ${procesos.map(p => `
          <option value="${p.idproceso}" ${p.idproceso === inicial.idproceso ? 'selected' : ''}>
            ${esc(p.nombrecom)} ${esc(p.periodo)} (${fechaCorta(p.diahorainicio)}) - ${p.estado}
          </option>`).join('')}
      </select>
      <div id="resultados" class="tarjeta"></div>`;

    const selector = document.getElementById('selProceso');
    selector.addEventListener('change', () => mostrarResultados(selector.value));
    mostrarResultados(inicial.idproceso);
  } catch (error) {
    cont.innerHTML = `<p class="error">${esc(error.message)}</p>`;
  }
};

async function mostrarResultados(idproceso) {
  const caja = document.getElementById('resultados');
  caja.innerHTML = '<p class="vacio">Cargando...</p>';

  try {
    const datos = await api('/api/votos/resultados/' + idproceso);
    const p = datos.proceso;

    caja.innerHTML = `
      <h3>${esc(p.nombrecom)} ${esc(p.periodo)}</h3>
      <p>
        ${esc(p.objetivo)}<br>
        ${fechaCorta(p.diahorainicio)} · ${horaCorta(p.diahorainicio)} - ${horaCorta(p.diahorafin)}
        · Total de votos: <strong>${datos.total}</strong>
      </p>
      <table>
        <thead>
          <tr><th>Candidato</th><th>Puntos</th><th>%</th></tr>
        </thead>
        <tbody>
          ${datos.resultados.map(r => `
            <tr>
              <td>${esc(r.apellidos)}, ${esc(r.nombres)}<br><small>${esc(r.slogan)}</small></td>
              <td>${r.puntos}</td>
              <td>
                ${r.porcentaje}%
                <div class="barra"><span style="width:${r.porcentaje}%"></span></div>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  } catch (error) {
    caja.innerHTML = `<p class="error">${esc(error.message)}</p>`;
  }
}