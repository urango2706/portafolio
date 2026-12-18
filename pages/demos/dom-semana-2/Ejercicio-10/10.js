const cr = document.getElementById('rojo')
const ca = document.getElementById('amarillo')
const cv = document.getElementById('verde')

const estado = document.getElementById('estado')

const br = document.getElementById('br')
const ba = document.getElementById('ba')
const bv = document.getElementById('bv')

function apagarLuces(){
    cr.style.backgroundColor = "gray"
    ca.style.backgroundColor = "gray"
    cv.style.backgroundColor = "gray"
}

br.addEventListener('click', function(){
    apagarLuces()
    estado.textContent = "Detente"
    cr.style.backgroundColor = "red"
})

ba.addEventListener('click', function(){
    apagarLuces()
    estado.textContent = "Precaución"
    ca.style.backgroundColor = "yellow"
})

bv.addEventListener('click', function(){
    apagarLuces()
    estado.textContent = "Avanza"
    cv.style.backgroundColor = "green"
})