const entrada = document.getElementById('entrada')
const salida = document.getElementById('p')

entrada.addEventListener('keydown', function(evento){
    if(evento.key === "Enter"){
        salida.textContent = entrada.value;
    }    

})