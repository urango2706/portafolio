let letras = document.getElementById('text')
let replica = document.getElementsByTagName('p')[0];

letras.addEventListener("input", function(){
    let contenido = letras.value;
    replica.textContent = contenido;
    
})

