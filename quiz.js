// quiz.js (VERSÃO CORRIGIDA PARA AMBOS OS ERROS)

document.addEventListener("DOMContentLoaded", () => {
  const quizzesDB = JSON.parse(localStorage.getItem("quizzesDB"));
  const urlParams = new URLSearchParams(window.location.search);
  const quizId = parseInt(urlParams.get("id"));
  const quizAtual = quizzesDB.find((quiz) => quiz.id === quizId);

  let perguntaAtualIndex = 0;
  let pontuacao = 0;

  const tituloQuizEl = document.getElementById("titulo-quiz");
  const perguntaTextoEl = document.getElementById("pergunta-texto");
  const opcoesContainerEl = document.getElementById("opcoes-container");
  const proximaPerguntaBtn = document.getElementById("proxima-pergunta");
  const mensagemFeedbackEl = document.getElementById("mensagem-feedback");
  const placarEl = document.getElementById("placar");

  function carregarPergunta() {
    // Esconde a mensagem de feedback no início de cada pergunta
    mensagemFeedbackEl.style.display = "none";
    mensagemFeedbackEl.classList.remove("sucesso", "erro"); // Limpa as classes de estado

    proximaPerguntaBtn.style.display = "none";
    opcoesContainerEl.innerHTML = "";

    if (perguntaAtualIndex < quizAtual.perguntas.length) {
      const pergunta = quizAtual.perguntas[perguntaAtualIndex];
      tituloQuizEl.textContent = `${quizAtual.titulo} (${
        perguntaAtualIndex + 1
      }/${quizAtual.perguntas.length})`;
      perguntaTextoEl.textContent = pergunta.pergunta;

      pergunta.opcoes.forEach((opcao) => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.className = "opcao-btn";
        botao.addEventListener("click", () =>
          selecionarOpcao(botao, opcao, pergunta.resposta)
        );
        opcoesContainerEl.appendChild(botao);
      });
    } else {
      finalizarQuiz();
    }
  }

  function selecionarOpcao(botao, opcaoSelecionada, respostaCorreta) {
    document.querySelectorAll(".opcao-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.textContent === respostaCorreta) {
        btn.classList.add("correta");
      }
    });

    // **A CORREÇÃO PRINCIPAL ESTÁ AQUI**
    // Força o elemento a ficar visível antes de colorir
    mensagemFeedbackEl.style.display = "block";

    if (opcaoSelecionada === respostaCorreta) {
      pontuacao += 10;
      placarEl.textContent = `Pontuação: ${pontuacao}`;

      mensagemFeedbackEl.textContent = "Você acertou! +10 pontos!";
      mensagemFeedbackEl.classList.add("sucesso"); // Adiciona a classe de sucesso
      proximaPerguntaBtn.style.display = "block";
    } else {
      pontuacao = 0;
      placarEl.textContent = `Pontuação: ${pontuacao}`;
      botao.classList.add("incorreta");

      mensagemFeedbackEl.textContent =
        "Que pena, você errou! Sua pontuação foi zerada.";
      mensagemFeedbackEl.classList.add("erro"); // Adiciona a classe de erro

      proximaPerguntaBtn.style.display = "none";
    }
  }

  function proximaPergunta() {
    perguntaAtualIndex++;
    carregarPergunta();
  }

  function finalizarQuiz() {
    window.location.href = `resultado.html?pontos=${pontuacao}&totalPerguntas=${quizAtual.perguntas.length}`;
  }

  proximaPerguntaBtn.addEventListener("click", proximaPergunta);

  if (quizAtual) {
    placarEl.textContent = `Pontuação: ${pontuacao}`;
    carregarPergunta();
  } else {
    tituloQuizEl.textContent = "Quiz não encontrado!";
  }
});
