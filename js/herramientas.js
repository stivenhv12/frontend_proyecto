const rol = localStorage.getItem("rol");

async function cargarHerramientas() {

    const herramientas = await apiRequest("/herramientas");
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    herramientas.forEach(h => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="https://source.unsplash.com/300x200/?tools" />
            <h4>${h.nombre}</h4>
            <p>Categoría: ${h.categoria}</p>
        `;

        // 👇 Botón dinámico según rol
        if (rol === "ADMIN") {
            const btn = document.createElement("button");
            btn.className = "btn-danger";
            btn.innerText = "Eliminar";
            btn.onclick = () => eliminarHerramienta(h.id);
            card.appendChild(btn);
        }

        if (rol === "PROVEEDOR") {
            const btn = document.createElement("button");
            btn.className = "btn-danger";
            btn.innerText = "Eliminar";
            btn.onclick = () => eliminarHerramienta(h.id);
            card.appendChild(btn);
        }

        if (rol === "CLIENTE") {
            const btn = document.createElement("button");
            btn.className = "btn-primary";
            btn.innerText = "Reservar";
            btn.onclick = () => reservar(h.id);
            card.appendChild(btn);
        }

        lista.appendChild(card);
    });
}

async function eliminarHerramienta(id) {
    await apiRequest(`/herramientas/${id}`, "DELETE");
    cargarHerramientas();
}

function reservar(id) {
    localStorage.setItem("herramientaSeleccionada", id);
    window.location.href = "reservas.html";
}

cargarHerramientas();


