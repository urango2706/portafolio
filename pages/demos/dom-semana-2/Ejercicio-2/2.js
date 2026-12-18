const sumar = document.getElementById('suma')
const reiniciar = document.getElementById('reiniciar')
const numero = document.getElementById('numero')
let contador = 0;

sumar.addEventListener("click", function(){
    contador += 1
    numero.textContent = contador;
    if(contador>10){
        numero.style.color = "green"
    }
})

reiniciar.addEventListener("click", function(){
    contador = 0
    numero.textContent = contador;
    numero.style.color = "black"
})