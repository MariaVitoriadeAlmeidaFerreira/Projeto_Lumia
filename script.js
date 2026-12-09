document.addEventListener("DOMContentLoaded", function() {

    const secoes = document.querySelectorAll("main section");
    const links = document.querySelectorAll(".menu a");
    let travado = null;

    function marcar(id) {
        links.forEach(function(link) {
            link.classList.remove("ativo");
            if (link.getAttribute("href") === "#" + id) {
                link.classList.add("ativo");
            }
        });
    }

    function atualizar() {

        if (travado) {
            marcar(travado);
            return;
        }

        let atual = "";

        secoes.forEach(function(secao) {
            if (secao.getBoundingClientRect().top <= 150) {
                atual = secao.id;
            }
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
            atual = secoes[secoes.length - 1].id;
        }

        marcar(atual);
    }

    ["wheel", "touchmove", "keydown"].forEach(function(evento) {
        window.addEventListener(evento, function() {
            travado = null;
        }, { passive: true });
    });

    window.addEventListener("scroll", atualizar);

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            travado = link.getAttribute("href").slice(1);
            marcar(travado);
        });
    });

    atualizar();
});

document.addEventListener("DOMContentLoaded", function() {

    function configurarCarrossel(listaId, voltarId, avancarId) {

        const lista = document.getElementById(listaId);
        const voltar = document.getElementById(voltarId);
        const avancar = document.getElementById(avancarId);

        if (!lista || !voltar || !avancar) {
            console.log("Erro: não encontrei algum elemento do carrossel.");
            return;
        }

        avancar.addEventListener("click", function() {
            lista.scrollBy({
                left: 305,
                behavior: "smooth"
            });
        });

        voltar.addEventListener("click", function() {
            lista.scrollBy({
                left: -305,
                behavior: "smooth"
            });
        });
    }

    // Carrossel de sistemas
    configurarCarrossel(
        "lista-sistemas",
        "voltar-sistemas",
        "avancar-sistemas"
    );

    // Carrossel de outros projetos
    configurarCarrossel(
        "lista-outros-projetos",
        "voltar-projetos",
        "avancar-projetos"
    );

});

document.addEventListener("DOMContentLoaded", function() {

    const mensagem = document.getElementById("mensagem");

    mensagem.addEventListener("input", function() {

        mensagem.style.height = "auto";

        mensagem.style.height = mensagem.scrollHeight + "px";

    });

});

document.addEventListener("DOMContentLoaded", function() {

    const botaoEmpresa = document.getElementById("botao-empresa");
    const botaoVoluntario = document.getElementById("botao-voluntario");
    const tipoInteresse = document.getElementById("tipo-interesse");

    botaoEmpresa.addEventListener("click", function() {
        tipoInteresse.value = "empresa";
    });

    botaoVoluntario.addEventListener("click", function() {
        tipoInteresse.value = "voluntario";
    });

});


document.addEventListener("DOMContentLoaded", function() {

    const botaoAumentar = document.getElementById("aumentar-fonte");
    const botaoDiminuir = document.getElementById("diminuir-fonte");

    let nivel = 1;

    // Recupera o tamanho escolhido da última visita
    try {
        const salvo = parseFloat(localStorage.getItem("lumia-zoom"));
        if (!isNaN(salvo)) nivel = salvo;
    } catch (erro) {}

    function aplicar() {
        document.documentElement.style.zoom = nivel;
        try {
            localStorage.setItem("lumia-zoom", nivel);
        } catch (erro) {}
    }

    botaoAumentar.addEventListener("click", function() {
        nivel = Math.min(nivel + 0.1, 1.5);
        aplicar();
    });

    botaoDiminuir.addEventListener("click", function() {
        nivel = Math.max(nivel - 0.1, 0.8);
        aplicar();
    });

    aplicar();
});

document.addEventListener("DOMContentLoaded", function() {

    const botoes = document.querySelectorAll(".estudantes-opcoes button");

    botoes.forEach(function(botao) {
        botao.addEventListener("click", function() {

            botoes.forEach(function(outro) {
                outro.classList.remove("selecionado");
                outro.setAttribute("aria-pressed", "false");
            });

            botao.classList.add("selecionado");
            botao.setAttribute("aria-pressed", "true");
        });
    });

});

document.addEventListener("DOMContentLoaded", function() {

    const secoes = document.querySelectorAll("main section");
    const links = document.querySelectorAll(".menu a");

    function marcar(id) {
        links.forEach(function(link) {
            link.classList.remove("ativo");
            if (link.getAttribute("href") === "#" + id) {
                link.classList.add("ativo");
            }
        });
    }

    function atualizar() {
        let atual = "";

        secoes.forEach(function(secao) {
            if (secao.getBoundingClientRect().top <= 150) {
                atual = secao.id;
            }
        });

        // chegou no fim da página: marca a última seção (Contato)
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
            atual = secoes[secoes.length - 1].id;
        }

        marcar(atual);
    }

    window.addEventListener("scroll", atualizar);
    atualizar();

    // ao clicar no menu, já fica roxo na hora
    links.forEach(function(link) {
        link.addEventListener("click", function() {
            marcar(link.getAttribute("href").slice(1));
        });
    });
});