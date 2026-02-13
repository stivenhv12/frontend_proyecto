const token = localStorage.getItem("token");
const rol = localStorage.getItem("rol");
const nombre = localStorage.getItem("nombre");

// Verificar sesión
if (!token) {
    window.location.href = "index.html";
}

// Mostrar información del usuario si existe el elemento
const titulo = document.getElementById("titulo");
if (titulo) {
    titulo.innerText = `Bienvenido ${nombre} (${rol})`;
}

// Si estás usando el header nuevo con usuarioInfo
const usuarioInfo = document.getElementById("usuarioInfo");
if (usuarioInfo) {
    usuarioInfo.innerText = `👤 ${nombre} (${rol})`;
}

// Navegación
function irHerramientas() {
    window.location.href = "herramientas.html";
}

function irReservas() {
    window.location.href = "reservas.html";
}

