const tema = document.getElementById("tema");
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado) {
    tema.value = temaGuardado;

    if (temaGuardado === "1") {
        document.body.classList.add("modo-oscuro");
    }
}
tema.addEventListener("change", function() {
    localStorage.setItem("tema", tema.value);

    if (tema.value === "1") {
        document.body.classList.add("modo-oscuro");
    } else {
        document.body.classList.remove("modo-oscuro");
    }
});