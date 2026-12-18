const formulario = document.getElementById('formulario')
const numero = document.getElementById('numero')
const mensaje = document.getElementById('mensaje')
const resultados = document.getElementById('resultados')

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault()
    // Borramos la tabla anterior antes de crear una nueva.
    resultados.replaceChildren()
    mensaje.textContent = ''
    const valor = numero.valueAsNumber
    if (numero.value === '' || !Number.isFinite(valor) || !Number.isFinite(valor * 10)) {
        mensaje.textContent = 'Escribe un número válido que permita calcular la tabla'
        return
    }

    const tabla = document.createElement('table')
    tabla.className = 'table table-striped'
    const titulo = document.createElement('caption')
    titulo.textContent = 'Tabla del ' + valor
    tabla.appendChild(titulo)
    const encabezado = document.createElement('thead')
    const filaTitulos = document.createElement('tr')
    for (const texto of ['Operación', 'Resultado']) {
        const columna = document.createElement('th')
        columna.scope = 'col'
        columna.textContent = texto
        filaTitulos.appendChild(columna)
    }
    encabezado.appendChild(filaTitulos)
    tabla.appendChild(encabezado)
    const cuerpo = document.createElement('tbody')
    for (let i = 1; i <= 10; i++) {
        const fila = document.createElement('tr')
        const operacion = document.createElement('td')
        const producto = document.createElement('td')
        operacion.textContent = valor + ' × ' + i
        producto.textContent = Number((valor * i).toPrecision(12))
        fila.append(operacion, producto)
        cuerpo.appendChild(fila)
    }
    tabla.appendChild(cuerpo)
    resultados.appendChild(tabla)
})
