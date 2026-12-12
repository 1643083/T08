// Registro de vistas: cada archivo agrega aquí su función (vistas.home = ..., etc.)
const vistas = {};

// Llama a la API y devuelve los datos. Si el servidor responde con error, lanza una excepción con su mensaje.
async function api(url, opciones) {
  const respuesta = await fetch(url, opciones);
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new Error((datos && datos.error) || 'Error en el servidor');
  }
  return datos;
}

// Convierte caracteres especiales en texto seguro antes de meterlos en el HTML
function esc(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

// "2026-12-03 08:00:00" -> "03-12-2026"
function fechaCorta(texto) {
  const [anio, mes, dia] = texto.slice(0, 10).split('-');
  return `${dia}-${mes}-${anio}`;
}

// "2026-12-03 08:00:00" -> "08:00"
function horaCorta(texto) {
  return texto.slice(11, 16);
}

// Muestra la vista que indica el # de la dirección y marca el enlace actual del navbar
const VISTAS_VALIDAS = ['home', 'trabajadores', 'equipos', 'sufragio'];

function navegar() {
  const pedida = location.hash.replace('#', '');
  const nombre = VISTAS_VALIDAS.includes(pedida) ? pedida : 'home';

  document.querySelectorAll('.vista').forEach(s => {
    s.classList.toggle('activa', s.id === nombre);
  });
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.toggle('actual', a.getAttribute('href') === '#' + nombre);
  });

  if (vistas[nombre]) vistas[nombre]();
}

window.addEventListener('hashchange', navegar);
window.addEventListener('load', navegar);