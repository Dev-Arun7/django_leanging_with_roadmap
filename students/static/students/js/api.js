
const LOGIN_URL = "/students/jwt-login/";
const REFRESH_URL = "/api/token/refresh/";

// Send API requests with JWT authentication
async function apiFetch(url, options = {}) {

    let accessToken = sessionStorage.getItem("access_token");

    if (!accessToken) {
        window.location.href = LOGIN_URL;
        return;
    }

    // Send the original request
    let response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": `Bearer ${accessToken}`
        }
    });

    // If the access token expired, try refreshing it
    if (response.status === 401) {

        const refreshToken = sessionStorage.getItem("refresh_token");

        if (!refreshToken) {
            logout();
            return;
        }

        const refreshResponse = await fetch(REFRESH_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                refresh: refreshToken
            })
        });

        if (!refreshResponse.ok) {
            logout();
            return;
        }

        const refreshData = await refreshResponse.json();

        // Store the new access token
        sessionStorage.setItem("access_token", refreshData.access);

        accessToken = refreshData.access;

        // Retry the original request with the new token
        response = await fetch(url, {
            ...options,
            headers: {
                ...options.headers,
                "Authorization": `Bearer ${accessToken}`
            }
        });
    }

    return response;
}


// Clear tokens and return to login
function logout() {

    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    window.location.href = LOGIN_URL;
}
