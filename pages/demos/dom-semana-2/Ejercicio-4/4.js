const tarjeta = document.querySelector('.card')
const cambio = document.getElementsByTagName('select')[0]
console.log(tarjeta);

cambio.addEventListener("change", function(){
    if(cambio.value === "1"){
        tarjeta.style.backgroundColor = "blue";
    }
    else if (cambio.value === "2"){
        tarjeta.style.backgroundColor = "green"
    }
    else if (cambio.value === "3"){
        tarjeta.style.backgroundColor = "yellow"
    }
    else if(cambio.value ==="4"){
        tarjeta.style.backgroundColor = "pink"
    }


}); 