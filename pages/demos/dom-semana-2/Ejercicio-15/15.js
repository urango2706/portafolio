const formulario = document.getElementById('formulario')
const tarea = document.getElementById('tarea')
const prioridad = document.getElementById('prioridad')
const mensaje = document.getElementById('mensaje')
const pendientes = document.getElementById('pendientes')
const filtro = document.getElementById('filtro')
const lista = document.getElementById('lista')
const ayuda = document.getElementById('ayuda')

function actualizarLista() {
    let contador = 0
    Array.from(lista.children).forEach(function(elemento) {
        const completada = elemento.classList.contains('completada')
        if (!completada) contador++
        elemento.hidden = (filtro.value === 'pendientes' && completada) || (filtro.value === 'completadas' && !completada)
    })
    pendientes.textContent = contador
    ayuda.textContent = ''
}

filtro.addEventListener('change', actualizarLista)

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault()
    mensaje.textContent = ''
    if (tarea.value.trim() === '') {
        mensaje.textContent = 'Escribe una tarea antes de agregarla'
        return
    }
    const elemento = document.createElement('li')
    elemento.className = 'list-group-item'
    const texto = document.createElement('span')
    texto.className = 'texto-tarea'
    texto.textContent = tarea.value.trim()
    const etiqueta = document.createElement('span')
    etiqueta.className = 'badge ms-2 ' + ({ baja: 'text-bg-success', media: 'text-bg-warning', alta: 'text-bg-danger' })[prioridad.value]
    etiqueta.textContent = 'Prioridad ' + prioridad.value
    const botones = document.createElement('div')
    botones.className = 'd-flex gap-2 mt-2'
    const completar = document.createElement('button')
    completar.type = 'button'
    completar.className = 'btn btn-success btn-sm'
    completar.textContent = 'Completar'
    const eliminar = document.createElement('button')
    eliminar.type = 'button'
    eliminar.className = 'btn btn-outline-danger btn-sm'
    eliminar.textContent = 'Eliminar'

    completar.addEventListener('click', function() {
        elemento.classList.add('completada')
        completar.textContent = 'Completada'
        completar.disabled = true
        actualizarLista()
    })
    eliminar.addEventListener('click', function() {
        elemento.remove()
        actualizarLista()
    })
    function mostrarAyuda() {
        ayuda.textContent = elemento.classList.contains('completada') ? 'Esta tarea ya está completada' : 'Puedes completar o eliminar esta tarea'
    }
    elemento.addEventListener('mouseenter', mostrarAyuda)
    elemento.addEventListener('mouseleave', function() { ayuda.textContent = '' })
    elemento.addEventListener('focusin', mostrarAyuda)
    elemento.addEventListener('focusout', function() { ayuda.textContent = '' })
    botones.append(completar, eliminar)
    elemento.append(texto, etiqueta, botones)
    lista.appendChild(elemento)
    tarea.value = ''
    actualizarLista()
    tarea.focus()
})
