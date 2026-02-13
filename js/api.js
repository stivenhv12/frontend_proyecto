const API_URL = "http://localhost:8081";

function getToken() {
    return localStorage.getItem("token");
}

async function apiRequest(endpoint, method = "GET", body = null) {
    const response = await fetch(API_URL + endpoint, {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + getToken()
        },
        body: body ? JSON.stringify(body) : null
    });

    if (!response.ok) {
        throw new Error("Error en la petición");
    }

    return response.json();
}
