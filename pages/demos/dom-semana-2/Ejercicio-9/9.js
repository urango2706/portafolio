const nombre = document.getElementById('nombre')
const profesion = document.getElementById('profesion')
const url = document.getElementById('url')

const mostrarNombre = document.getElementById('mostrarNombre')
const mostrarProfesion = document.getElementById('mostrarProfesion')
const foto = document.getElementById('foto')

nombre.addEventListener("input", function(){
    mostrarNombre.textContent = nombre.value
})

profesion.addEventListener("input", function(){
    mostrarProfesion.textContent = profesion.value
})

url.addEventListener("input", function(){
    foto.src = url.value
    foto.style.width = "100"
})

