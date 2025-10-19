// resultado.js 

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const pontos = parseInt(urlParams.get('pontos'));
    const totalPerguntas = parseInt(urlParams.get('totalPerguntas'));

    const pontuacaoFinalEl = document.getElementById('pontuacao-final');
    const mensagemIncentivoEl = document.getElementById('mensagem-incentivo');

    // Calcula o número de acertos baseado nos pontos (10 por acerto)
    const acertos = pontos / 10;

    pontuacaoFinalEl.textContent = `Sua pontuação final foi de ${pontos} pontos! (${acertos} de ${totalPerguntas} acertos)`;

    let mensagem = '';
    if (acertos === totalPerguntas) {
        mensagem = 'Excelente! Você gabaritou!';
    } else if (acertos >= totalPerguntas * 0.7) {
        mensagem = 'Muito bem! Você conhece bastante do assunto.';
    } else if (acertos >= totalPerguntas * 0.5) {
        mensagem = 'Bom trabalho! Continue estudando para melhorar.';
    } else {
        mensagem = 'Não desanime! Estudar um pouco mais fará toda a diferença.';
    }

    mensagemIncentivoEl.textContent = mensagem;
});
