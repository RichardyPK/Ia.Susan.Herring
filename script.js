function enviarMensagem() {

    let input = document.getElementById("mensagem");

    let chatBox = document.getElementById("chatBox");

    let texto = input.value.trim();

    // Não envia mensagem vazia
    if (texto === "") {
        return;
    }


    /* ================================
       MENSAGEM DO USUÁRIO
    ================================= */

    let mensagemUsuario = document.createElement("div");

    mensagemUsuario.className = "mensagem usuario";

    mensagemUsuario.textContent = texto;

    chatBox.appendChild(mensagemUsuario);


    /* Limpa o campo */

    input.value = "";


    /* ================================
       RESPOSTA DA IA
    ================================= */

    setTimeout(function() {

        let resposta = responder(texto);

        let mensagemIA = document.createElement("div");

        mensagemIA.className = "mensagem ia";

        mensagemIA.textContent = resposta;

        chatBox.appendChild(mensagemIA);


        /* Desce automaticamente o chat */

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 600);


    chatBox.scrollTop = chatBox.scrollHeight;
}


/* =====================================
   RESPOSTAS DA IA
===================================== */

function responder(pergunta) {

    pergunta = pergunta.toLowerCase();


    if (
        pergunta.includes("quem é susan") ||
        pergunta.includes("quem e susan")
    ) {

        return "Susan Herring é uma pesquisadora conhecida por seus estudos sobre comunicação mediada por computador, linguagem e interação nas tecnologias digitais.";
    }


    if (
        pergunta.includes("contribuição") ||
        pergunta.includes("contribuicao")
    ) {

        return "Susan Herring contribuiu para o estudo da comunicação digital, analisando como as pessoas utilizam a linguagem e interagem em ambientes mediados pela tecnologia.";
    }


    if (
        pergunta.includes("ciência") ||
        pergunta.includes("ciencia")
    ) {

        return "Sua pesquisa ajuda a compreender a relação entre linguagem, comunicação, sociedade e tecnologias digitais.";
    }


    if (
        pergunta.includes("tecnologia")
    ) {

        return "Susan Herring estudou diferentes formas de comunicação mediadas por computadores e outras tecnologias digitais.";
    }


    if (
        pergunta.includes("barreiras")
    ) {

        return "Como acontece com muitas pesquisadoras, a trajetória científica envolve desafios relacionados ao reconhecimento, acesso a oportunidades e valorização da pesquisa.";
    }


    if (
        pergunta.includes("impacto")
    ) {

        return "O trabalho de Susan Herring possui impacto nos estudos de comunicação digital, linguagem, interação online e tecnologia.";
    }


    if (
        pergunta.includes("escola") ||
        pergunta.includes("educação") ||
        pergunta.includes("educacao")
    ) {

        return "Os estudos sobre comunicação digital podem contribuir para entender como estudantes e professores utilizam tecnologias para aprender, comunicar e compartilhar informações.";
    }


    if (
        pergunta.includes("olá") ||
        pergunta.includes("ola") ||
        pergunta.includes("oi")
    ) {

        return "Olá! Sou a Susan Herring AI. Faça uma pergunta sobre Susan Herring, suas pesquisas ou suas contribuições.";
    }


    return "Ainda estou aprendendo sobre esse assunto. Tente perguntar sobre quem é Susan Herring, suas contribuições, ciência, tecnologia, impacto ou barreiras.";
}


/* =====================================
   ENTER PARA ENVIAR
===================================== */

document
    .getElementById("mensagem")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            enviarMensagem();

        }

    });