const formulario = document.getElementById('formulario')
const nombre = document.getElementById('nombre')
const correo = document.getElementById('correo')
const edad = document.getElementById('edad')
const errorNombre = document.getElementById('errorNombre')
const errorCorreo = document.getElementById('errorCorreo')
const errorEdad = document.getElementById('errorEdad')
const resultado = document.getElementById('resultado')

function mostrarError(campo, mensaje, texto) {
    mensaje.textContent = texto
    campo.classList.toggle('is-invalid', texto !== '')
    campo.setAttribute('aria-invalid', texto !== '')
}

formulario.addEventListener('submit', function(evento) {
    // Evita el envío automático y la recarga de la página.
    evento.preventDefault()
    resultado.textContent = ''
    mostrarError(nombre, errorNombre, '')
    mostrarError(correo, errorCorreo, '')
    mostrarError(edad, errorEdad, '')
    let valido = true

    if (nombre.value.trim() === '') {
        mostrarError(nombre, errorNombre, 'Escribe tu nombre')
        valido = false
    }
    if (correo.value.trim() === '' || !correo.value.includes('@') || correo.validity.typeMismatch) {
        mostrarError(correo, errorCorreo, 'Escribe un correo válido')
        valido = false
    }
    if (edad.value === '' || !Number.isInteger(edad.valueAsNumber) || edad.valueAsNumber < 18) {
        mostrarError(edad, errorEdad, 'Escribe una edad válida de 18 años o más')
        valido = false
    }
    if (valido) {
        resultado.textContent = 'Registro completado correctamente'
    }
})

formulario.addEventListener('input', function() {
    resultado.textContent = ''
})
