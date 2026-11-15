
document.addEventListener("DOMContentLoaded", function() {

    const projetos = document.getElementById("lista-projetos");
    const avancar = document.getElementById("avancar");
    const voltar = document.getElementById("voltar");

    // Verifica se encontrou os elementos
    if (!projetos || !avancar || !voltar) {
        console.log("Erro: não encontrei algum elemento do carrossel.");
        return;
    }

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

});
