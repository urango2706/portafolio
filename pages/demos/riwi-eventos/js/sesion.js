
const USUARIO = "riwi";
const CONTRASENA = "123456";
const CLAVE_SESION = "riwiSesion";
const pagina = document.body.dataset.pagina;

// sessionStorage conserva el acceso al recargar esta pestaña.
function haySesion() {
    try {
        return sessionStorage.getItem(CLAVE_SESION) === "activa";
    } catch {
        return false;
    }
}

if (pagina === "login") {
    if (haySesion()) {
        window.location.replace("index.html");
    }

    const formulario = document.getElementById("formulario-login");
    const mensaje = document.getElementById("mensaje");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const usuario = document.getElementById("usuario").value.trim();
        const contrasena = document.getElementById("contrasena").value;

        if (usuario !== USUARIO || contrasena !== CONTRASENA) {
            mensaje.textContent = "Usuario o contraseña incorrectos. Inténtalo de nuevo.";
            return;
        }

        try {
            sessionStorage.setItem(CLAVE_SESION, "activa");
            window.location.replace("index.html");
        } catch {
            mensaje.textContent = "No se pudo guardar la sesión. Permite el almacenamiento del navegador e inténtalo de nuevo.";
        }
    });

    formulario.addEventListener("input", function () {
        mensaje.textContent = "";
    });

    document.getElementById("iniciar-sesion").disabled = false;
}

if (pagina === "inicio") {
    const contenido = document.getElementById("contenido");

    // También comprueba el acceso al regresar con el botón Atrás.
    function comprobarAcceso() {
        if (!haySesion()) {
            contenido.hidden = true;
            window.location.replace("login.html");
            return;
        }
        contenido.hidden = false;
    }

    comprobarAcceso();
    window.addEventListener("pageshow", comprobarAcceso);
    window.addEventListener("pagehide", function () {
        contenido.hidden = true;
    });

    document.getElementById("cerrar-sesion").addEventListener("click", function () {
        sessionStorage.removeItem(CLAVE_SESION);
        contenido.hidden = true;
        window.location.replace("login.html");
    });
}
