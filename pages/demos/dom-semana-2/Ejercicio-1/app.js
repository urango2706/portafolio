const boton = document.querySelector('.btn');

boton.addEventListener('click', function () {
    const input = document.getElementById('input');
    const p = document.getElementById('p');

    const nombre = input.value.trim();

    p.innerText = '¡Hola, ' + nombre + '! Bienvenida.';
});
