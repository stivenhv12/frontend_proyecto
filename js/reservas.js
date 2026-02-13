const API_URL = "http://localhost:8081";
const token = localStorage.getItem("token");

// Verificar sesión
if (!token) {
    alert("Debes iniciar sesión");
    window.location.href = "index.html";
}

// Crear reserva
document.getElementById("reservaForm")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const herramientaId = document.getElementById("herramientaId").value;
    const fechaInicio = document.getElementById("fechaInicio").value;
    const fechaFin = document.getElementById("fechaFin").value;

    const reservaData = {
        herramientaId,
        fechaInicio,
        fechaFin
    };

    try {
        const response = await fetch(`${API_URL}/reservas`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(reservaData)
        });

        if (!response.ok) {
            throw new Error("Error al crear reserva");
        }

        document.getElementById("mensaje").innerText = "✅ Reserva creada correctamente";
        document.getElementById("reservaForm").reset();

        cargarReservas(); // recargar lista automáticamente

    } catch (error) {
        document.getElementById("mensaje").innerText = "❌ Error al crear reserva";
        console.error(error);
    }
});


// Cargar reservas del usuario
async function cargarReservas() {

    try {
        const response = await fetch(`${API_URL}/reservas/mis-reservas`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Error al cargar reservas");
        }

        const reservas = await response.json();
        const lista = document.getElementById("listaReservas");
        lista.innerHTML = "";

        reservas.forEach(reserva => {
            const li = document.createElement("li");
            li.innerText = `ID: ${reserva.id} | Herramienta: ${reserva.herramientaId} | ${reserva.fechaInicio} - ${reserva.fechaFin}`;
            lista.appendChild(li);
        });

    } catch (error) {
        console.error(error);
        alert("Error al cargar reservas");
    }
}

// Cargar automáticamente al entrar a la página
cargarReservas();

