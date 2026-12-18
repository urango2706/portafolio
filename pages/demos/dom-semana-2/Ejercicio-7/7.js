const contraseña = document.getElementById('c')
const mostrar = document.getElementById('caf')


contraseña.addEventListener("input", function(){
    const cantidad = contraseña.value.length;
    if(cantidad<6){
        mostrar.textContent = "contraseña debil"
        mostrar.style.color = "red"
    }
    else if(cantidad<10){
        mostrar.textContent = "contraseña aceptable"
        mostrar.style.color = "yellow"
    }
    else {
        mostrar.textContent = "contraseña fuerte"
        mostrar.style.color = "green"
    }
})