# Projeto: Quiz de Humanas para o Ensino Fundamental 2

Este projeto consiste em um site interativo de quizzes desenvolvido para alunos do Ensino Fundamental 2 na área de Humanas. O objetivo é proporcionar uma ferramenta de aprendizado divertida e engajadora, cobrindo tópicos de História e Geografia de forma dinâmica. O site foi construído utilizando tecnologias web padrão (HTML, CSS, JavaScript) e inclui funcionalidades CRUD (Create, Read, Update, Delete) através do `localStorage` do navegador, além de testes automatizados com Cypress para garantir a qualidade e a robustez do sistema.

## Funcionalidades

- **Seleção de Quiz:** Os usuários podem escolher entre diferentes temas de quizzes (História do Brasil, Geografia Mundial, etc.).
- **Sistema de Perguntas e Respostas:** Cada quiz apresenta 5 perguntas de múltipla escolha.
- **Feedback Imediato:** Após cada resposta, o usuário recebe feedback visual (acerto/erro) e a pontuação é atualizada.
- **Pontuação Dinâmica:** Pontos são concedidos por acertos; a pontuação é zerada em caso de erro.
- **Navegação Intuitiva:** Botões para avançar entre as perguntas e retornar à página inicial.
- **Página de Resultados:** Ao final do quiz, uma página exibe a pontuação final e uma mensagem de incentivo.
- **Design Responsivo:** Interface limpa, corporativa e com cores atraentes, adaptável a diferentes tamanhos de tela.

## Tecnologias Utilizadas

- **HTML5:** Estrutura e conteúdo das páginas web.
- **CSS3:** Estilização e design responsivo da interface.
- **JavaScript:** Lógica de funcionamento dos quizzes, manipulação do DOM, gestão de pontuação e persistência de dados via `localStorage`.
- **Node.js e npm:** Ambiente de execução e gerenciador de pacotes para o Cypress.
- **Cypress:** Framework de testes de ponta a ponta (E2E) para automação de testes.

## Estrutura do Projeto

O projeto segue uma estrutura de arquivos simples, com todos os arquivos na raiz para facilitar a organização:

```
./
├── index.html          # Página inicial com a lista de quizzes
├── quiz.html           # Página onde o quiz é jogado
├── resultado.html      # Página de exibição dos resultados finais
├── style.css           # Folha de estilos global
├── script.js           # Lógica JavaScript da página inicial e dados dos quizzes
├── quiz.js             # Lógica JavaScript da página do quiz
├── resultado.js        # Lógica JavaScript da página de resultados
├── package.json        # Configurações do projeto Node.js e dependências
├── package-lock.json   # Registro das dependências do Node.js
├── cypress/            # Pasta de configuração e testes do Cypress
│   └── e2e/
│       └── fluxo_principal_quiz.cy.js # Arquivo de testes Cypress
└── README.md           # Este arquivo
```

## Como Rodar o Projeto

1.  **Clone o Repositório (se aplicável) ou baixe os arquivos.**
2.  **Abra o `index.html`** diretamente no seu navegador. Não é necessário um servidor web para as funcionalidades básicas, pois os dados são gerenciados via `localStorage`.

## Testes CRUD (Create, Read, Update, Delete) via Console

O site utiliza `localStorage` para persistir os dados dos quizzes. Você pode interagir com esses dados diretamente pelo console do navegador para simular operações CRUD.

**Instruções:**
1.  Abra o seu site (`index.html`) no navegador.
2.  Pressione `F12` para abrir as Ferramentas de Desenvolvedor.
3.  Clique na aba `Console`.
4.  Copie e cole os comandos abaixo, um bloco de cada vez, e pressione `Enter`.

### **(R) Read - Ler os Quizzes**
```javascript
// Ler os Quizzes
console.table(JSON.parse(localStorage.getItem('quizzesDB')));
```

### **(C) Create - Criar um Novo Quiz**
```javascript
// Criar um Novo Quiz
let quizzes = JSON.parse(localStorage.getItem('quizzesDB')) || [];

const novoQuiz = {
    id: 4,
    titulo: "Ciência e Tecnologia",
    perguntas: [
        { pergunta: "Qual planeta é conhecido como 'Planeta Vermelho'?", opcoes: ["Marte", "Júpiter", "Vênus", "Saturno"], resposta: "Marte" },
        { pergunta: "Quem é considerado o pai da computação?", opcoes: ["Alan Turing", "Bill Gates", "Steve Jobs", "Isaac Newton"], resposta: "Alan Turing" }
    ]
};

quizzes.push(novoQuiz);
localStorage.setItem('quizzesDB', JSON.stringify(quizzes));
console.log("✅ Quiz 'Ciência e Tecnologia' adicionado com sucesso! Recarregue a página para ver a mudança.");
location.reload();
```

### **(U) Update - Atualizar um Quiz Existente**
```javascript
// Atualizar um Quiz Existente
let quizzes = JSON.parse(localStorage.getItem('quizzesDB')) || [];
// Encontra o índice do quiz que queremos alterar (ID 1 = História do Brasil)
const indexParaAtualizar = quizzes.findIndex(quiz => quiz.id === 1);

if (indexParaAtualizar !== -1) {
    quizzes[indexParaAtualizar].titulo = "História do Brasil (Período Colonial)";
    localStorage.setItem('quizzesDB', JSON.stringify(quizzes));
    console.log("✅ Título do quiz ID 1 atualizado! A página será recarregada.");
    location.reload();
} else {
    console.log("❌ Quiz com ID 1 não foi encontrado para atualização.");
}
```

### **(D) Delete - Deletar um Quiz**
```javascript
// Deletar um Quiz
let quizzes = JSON.parse(localStorage.getItem('quizzesDB')) || [];
// Filtra a lista, removendo o quiz com ID 2 (Geografia Mundial)
const quizzesAtualizados = quizzes.filter(quiz => quiz.id !== 2);

localStorage.setItem('quizzesDB', JSON.stringify(quizzesAtualizados));
console.log("✅ Quiz com ID 2 (Geografia Mundial) deletado! Recarregue a página para ver a mudança.");
location.reload();
```

### **Resetar para o Estado Original**
```javascript
// Resetar para o Estado Original
localStorage.removeItem('quizzesDB');
console.log("✅ localStorage limpo. Recarregue a página para restaurar os quizzes iniciais.");
location.reload();
```

## Testes Automatizados com Cypress

O projeto inclui testes de ponta a ponta (E2E) com Cypress para garantir que as funcionalidades principais do site operem conforme o esperado. Os testes verificam desde o carregamento da página inicial até o fluxo completo de um quiz.

### **Configuração do Ambiente (Uma vez por projeto)**

1.  **Abra o Terminal** na pasta raiz do projeto.
2.  **Inicialize o projeto Node.js** (se ainda não o fez):
    ```bash
    npm init -y
    ```
3.  **Instale o Cypress**:
    ```bash
    npm install cypress --save-dev
    ```
4.  **Abra o Cypress pela primeira vez** para configurar os arquivos necessários:
    ```bash
    npx cypress open
    ```
    *   Siga as instruções na tela, escolhendo **E2E Testing**.

### **Execução dos Testes**

#### **Modo Interativo (com Interface Gráfica)**

Ideal para desenvolvimento e depuração visual.

1.  **Abra o Terminal** na pasta raiz do projeto.
2.  Execute:
    ```bash
    npx cypress open
    ```
3.  Na janela do Cypress que se abre, clique em **E2E Testing**.
4.  Escolha o navegador de sua preferência.
5.  Clique no arquivo `fluxo_principal_quiz.cy.js` para iniciar a execução dos testes.

#### **Modo Headless (via Terminal)**

Ideal para automação, CI/CD e execução rápida sem interface visual.

1.  **Abra o Terminal** na pasta raiz do projeto.
2.  Execute:
    ```bash
    npx cypress run
    ```
    *   O Cypress executará todos os testes e apresentará um resumo no terminal, além de gravar um vídeo da execução em `cypress/videos/`.

### **Cenários de Teste Cobertos**

-   Carregamento correto da página inicial e exibição dos quizzes.
-   Fluxo completo de acerto de perguntas e avanço.
-   Fluxo de erro (zerar pontuação e impedir avanço).
-   Navegação para a página principal através do botão 
