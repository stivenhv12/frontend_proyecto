function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
}

document.getElementById("loginForm")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:8081/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            throw new Error("Credenciales incorrectas");
        }

        const data = await response.json();

        const token = data.token;
        localStorage.setItem("token", token);

        // 🔥 Decodificamos el token
        const payload = parseJwt(token);

        // Guardamos datos del usuario desde el token
        localStorage.setItem("rol", payload.rol);
        localStorage.setItem("nombre", payload.nombre);

        window.location.href = "dashboard.html";

    } catch (error) {
        document.getElementById("error").innerText = error.message;
        console.error(error);
    }
});


function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}





