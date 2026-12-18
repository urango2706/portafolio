const producto = document.getElementById('producto')
const boton = document.getElementById('boton')
const lista = document.getElementById('lista')

boton.addEventListener('click', function(){
    const elemento = document.createElement('li')
    elemento.textContent = producto.value
    lista.appendChild(elemento)
    producto.value = "";
})