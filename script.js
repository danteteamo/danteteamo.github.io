function cambiarColor(el) {
    const colores = ["pink", "red", "hotpink", "purple", "white"];
    let actual = el.style.color;
    let index = colores.indexOf(actual);
    el.style.color = colores[(index + 1) % colores.length];

    // animación de "latido"
    el.classList.add("palpita");
    setTimeout(() => el.classList.remove("palpita"), 300);
}

function toggleCarta(id) {
    const carta = document.getElementById(id);
    carta.style.display = (carta.style.display === "none" || carta.style.display === "") 
    ? "block" 
    : "none";
}
