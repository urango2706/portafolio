const kg = document.getElementById('kg')
const m = document.getElementById('m')
const calcular = document.getElementsByTagName('button')[0]
const pegar = document.getElementById('imc')

calcular.addEventListener("click", function(){
    const peso = Number(kg.value)
    const estatura = Number(m.value)

    const imc = peso / estatura ** 2;
    pegar.textContent = imc.toFixed(2);
})