let dniActual = '';

vistas.sufragio = function () {
  dniActual = '';
  document.getElementById('sufragio').innerHTML = `
    <h2 class="centro">Sufragio</h2>
    <form id="formDni" class="centro">
      <label for="inputDni">Ingrese DNI</label>
      <div class="fila centro">
        <input id="inputDni" maxlength="8" inputmode="numeric" placeholder="8 dígitos">
        <button type="submit">Buscar</button>
      </div>
    </form>
    <p id="msgSuf" class="centro"></p>
    <div id="resultadoSuf"></div>`;

  document.getElementById('formDni').addEventListener('submit', buscarDni);
};

function mostrarMensajeSuf(texto) {
  const msg = document.getElementById('msgSuf');
  msg.textContent = texto;
  msg.className = 'centro error';
}

async function buscarDni(evento) {
  evento.preventDefault();
  const dni = document.getElementById('inputDni').value.trim();

  document.getElementById('msgSuf').textContent = '';
  document.getElementById('resultadoSuf').innerHTML = '';
  dniActual = '';

  if (!/^\d{8}$/.test(dni)) {
    mostrarMensajeSuf('El DNI debe tener 8 dígitos');
    return;
  }

  try {
    await consultar(dni);
  } catch (error) {
    mostrarMensajeSuf(error.message);   // ej.: "DNI no registrado"
  }
}

// Pregunta al servidor la situación de esa persona y dibuja la pantalla correspondiente
async function consultar(dni) {
  const datos = await api('/api/votos/verificar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dni })
  });
  dniActual = dni;
  pintarSufragio(datos);
}

function pintarSufragio(datos) {
  const caja = document.getElementById('resultadoSuf');
  const encabezado = `
    <h2 class="nombre-votante">${esc(datos.trabajador.apellidos)}, ${esc(datos.trabajador.nombres)}</h2>
    <hr>`;

  // Caso 1: no hay proceso activo
  if (!datos.proceso) {
    caja.innerHTML = encabezado +
      '<p class="vacio grande">No existen comicios activos en este momento</p>';
    return;
  }

  const titulo = `Comité ${esc(datos.proceso.nombrecom)} ${esc(datos.proceso.periodo)}`;

  // Caso 2: ya votó
  if (datos.yaVoto) {
    caja.innerHTML = encabezado +
      `<p class="vacio grande">Ya registraste tu voto en <strong>${titulo}</strong>. ¡Gracias por participar!</p>`;
    return;
  }

  // Caso 3: puede votar
  caja.innerHTML = encabezado + `
    <p class="centro"><strong>${titulo}</strong><br>Haz clic en tu candidato para votar</p>
    <div class="tarjetas">
      ${datos.candidatos.map(c => `
        <button class="candidato" data-id="${c.idcandidato}" data-nombre="${esc(c.nombres + ' ' + c.apellidos)}">
          <strong>${esc(c.nombres)} ${esc(c.apellidos)}</strong>
          <small>"${esc(c.slogan)}"</small>
        </button>`).join('')}
    </div>`;

  caja.querySelectorAll('.candidato').forEach(boton => {
    boton.addEventListener('click', () => votar(boton.dataset.id, boton.dataset.nombre));
  });
}

async function votar(idcandidato, nombre) {
  if (!confirm(`¿Está seguro que desea votar por ${nombre}?\nEsta acción no se puede deshacer.`)) return;

  const caja = document.getElementById('resultadoSuf');
  // Evita doble clic mientras el servidor responde
  caja.querySelectorAll('button').forEach(b => { b.disabled = true; });

  try {
    await api('/api/votos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dni: dniActual, idcandidato: Number(idcandidato) })
    });

    document.getElementById('msgSuf').textContent = '';
    caja.innerHTML = '<p class="exito grande centro">¡Voto registrado correctamente! Gracias por participar.</p>';
    setTimeout(vistas.sufragio, 3000);   // reinicia la pantalla para la siguiente persona
  } catch (error) {
    mostrarMensajeSuf(error.message);
    try { await consultar(dniActual); } catch (e) { /* si falla, dejamos el mensaje */ }
  }
}