document.addEventListener("DOMContentLoaded", function() {

    const secoes = document.querySelectorAll("main section");
    const links = document.querySelectorAll(".menu a");

    window.addEventListener("scroll", function() {

        let secaoAtual = "";
        secoes.forEach(function(secao) {
            const topo = secao.offsetTop;
            if (window.scrollY >= topo - 150) {
                secaoAtual = secao.getAttribute("id");
            }
        });
        links.forEach(function(link) {
            link.classList.remove("ativo");
            if (link.getAttribute("href") === "#" + secaoAtual) {
                link.classList.add("ativo");
            }
        });
    });
});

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

document.addEventListener("DOMContentLoaded", function() {

    const mensagem = document.getElementById("mensagem");

    mensagem.addEventListener("input", function() {

        mensagem.style.height = "auto";

        mensagem.style.height = mensagem.scrollHeight + "px";

    });

});

document.addEventListener("DOMContentLoaded", function() {

    const botaoEstudante = document.getElementById("botao-estudante");
    const botaoVoluntario = document.getElementById("botao-voluntario");
    const tipoInteresse = document.getElementById("tipo-interesse");

    botaoEstudante.addEventListener("click", function() {
        tipoInteresse.value = "estudante";
    });

    botaoVoluntario.addEventListener("click", function() {
        tipoInteresse.value = "voluntario";
    });

});