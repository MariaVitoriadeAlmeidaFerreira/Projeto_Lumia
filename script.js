const projetos = document.getElementById("lista-projetos");

const avancar = document.getElementById("avancar");
const voltar = document.getElementById("voltar");

avancar.addEventListener("click", function() {
    projetos.scrollBy({
        left: 305,
        behavior: "smooth"
    });
});

voltar.addEventListener("click", function() {
    projetos.scrollBy({
        left: -305,
        behavior: "smooth"
    });
});