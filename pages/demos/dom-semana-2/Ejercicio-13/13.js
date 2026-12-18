const principal = document.getElementById('principal')
const titulo = document.getElementById('titulo')
const miniaturas = document.querySelectorAll('.miniatura')

miniaturas.forEach(function(miniatura) {
    miniatura.addEventListener('click', function() {
        const imagen = miniatura.querySelector('img')
        principal.src = imagen.src
        principal.alt = miniatura.dataset.titulo
        titulo.textContent = miniatura.dataset.titulo
        // Solo una miniatura puede estar activa.
        miniaturas.forEach(function(boton) {
            boton.classList.remove('activa')
            boton.setAttribute('aria-pressed', 'false')
        })
        miniatura.classList.add('activa')
        miniatura.setAttribute('aria-pressed', 'true')
    })
})
