document.addEventListener("DOMContentLoaded", () => {
  // 1. Tenta buscar os quizzes que JÁ EXISTEM no localStorage.
  let quizzesSalvos = localStorage.getItem("quizzesDB");

  // 2. VERIFICA se não encontrou nada (é a primeira vez que o site roda).
  if (!quizzesSalvos) {
    console.log(
      "Nenhum quiz encontrado no localStorage. Criando dados iniciais."
    );

    // Se não encontrou, define a lista original de quizzes.
    const quizzesIniciais = [
      {
        id: 1,
        titulo: "História do Brasil",
        perguntas: [
          {
            pergunta: "Quem descobriu o Brasil?",
            opcoes: [
              "Pedro Álvares Cabral",
              "Cristóvão Colombo",
              "Vasco da Gama",
              "Dom Pedro I"
            ],
            resposta: "Pedro Álvares Cabral"
          },
          {
            pergunta: "Em que ano o Brasil se tornou independente de Portugal?",
            opcoes: ["1822", "1500", "1889", "1930"],
            resposta: "1822"
          },
          {
            pergunta: "Qual foi a primeira capital do Brasil?",
            opcoes: ["Salvador", "Rio de Janeiro", "São Paulo", "Brasília"],
            resposta: "Salvador"
          },
          {
            pergunta:
              "A Lei Áurea, que aboliu a escravidão, foi assinada em que ano?",
            opcoes: ["1888", "1822", "1901", "1850"],
            resposta: "1888"
          },
          {
            pergunta: "Quem foi o líder da Inconfidência Mineira?",
            opcoes: [
              "Tiradentes",
              "Dom Pedro I",
              "Zumbi dos Palmares",
              "Getúlio Vargas"
            ],
            resposta: "Tiradentes"
          },
          {
            pergunta: "O período do Brasil Império terminou em 1889 com a...",
            opcoes: [
              "Proclamação da República",
              "Guerra do Paraguai",
              "Revolta da Vacina",
              "Independência"
            ],
            resposta: "Proclamação da República"
          },
          {
            pergunta:
              "Qual presidente brasileiro foi associado à política do 'Estado Novo'?",
            opcoes: [
              "Getúlio Vargas",
              "Juscelino Kubitschek",
              "Tancredo Neves",
              "Fernando Henrique Cardoso"
            ],
            resposta: "Getúlio Vargas"
          },
          {
            pergunta:
              "A construção de Brasília foi um marco do governo de qual presidente?",
            opcoes: [
              "Juscelino Kubitschek",
              "João Goulart",
              "Getúlio Vargas",
              "Eurico Gaspar Dutra"
            ],
            resposta: "Juscelino Kubitschek"
          },
          {
            pergunta: "O que foi o movimento das 'Diretas Já'?",
            opcoes: [
              "Um movimento pela eleição direta para presidente",
              "Uma campanha de vacinação",
              "Um plano econômico",
              "Uma reforma agrária"
            ],
            resposta: "Um movimento pela eleição direta para presidente"
          },
          {
            pergunta:
              "Qual tratado dividiu as terras recém-descobertas entre Portugal e Espanha?",
            opcoes: [
              "Tratado de Tordesilhas",
              "Tratado de Madri",
              "Tratado de Versalhes",
              "Tratado de Petrópolis"
            ],
            resposta: "Tratado de Tordesilhas"
          }
        ]
      },
      {
        id: 2,
        titulo: "Geografia Mundial",
        perguntas: [
          {
            pergunta: "Qual o maior continente do mundo em área territorial?",
            opcoes: ["Ásia", "África", "Europa", "América"],
            resposta: "Ásia"
          },
          {
            pergunta: "Qual o rio mais longo do mundo?",
            opcoes: ["Amazonas", "Nilo", "Mississipi", "Yangtzé"],
            resposta: "Amazonas"
          },
          {
            pergunta:
              "O Monte Everest, a montanha mais alta do mundo, fica em qual cordilheira?",
            opcoes: ["Himalaia", "Andes", "Alpes", "Montanhas Rochosas"],
            resposta: "Himalaia"
          },
          {
            pergunta: "Qual o maior deserto quente do mundo?",
            opcoes: [
              "Deserto do Saara",
              "Deserto de Gobi",
              "Deserto da Arábia",
              "Deserto do Atacama"
            ],
            resposta: "Deserto do Saara"
          },
          {
            pergunta: "Em qual país fica a cidade de Tóquio?",
            opcoes: ["Japão", "China", "Coreia do Sul", "Tailândia"],
            resposta: "Japão"
          },
          {
            pergunta: "Qual oceano banha a costa oeste dos Estados Unidos?",
            opcoes: [
              "Oceano Pacífico",
              "Oceano Atlântico",
              "Oceano Índico",
              "Oceano Ártico"
            ],
            resposta: "Oceano Pacífico"
          },
          {
            pergunta:
              "A Grande Barreira de Corais está localizada em qual país?",
            opcoes: ["Austrália", "Brasil", "México", "Filipinas"],
            resposta: "Austrália"
          },
          {
            pergunta: "Qual país é conhecido como a 'terra do sol nascente'?",
            opcoes: ["Japão", "China", "Índia", "Egito"],
            resposta: "Japão"
          },
          {
            pergunta: "Qual é o menor país do mundo?",
            opcoes: ["Vaticano", "Mônaco", "Nauru", "San Marino"],
            resposta: "Vaticano"
          },
          {
            pergunta: "O Canal do Panamá liga quais dois oceanos?",
            opcoes: [
              "Atlântico e Pacífico",
              "Índico e Pacífico",
              "Atlântico e Índico",
              "Ártico e Atlântico"
            ],
            resposta: "Atlântico e Pacífico"
          }
        ]
      },
      {
        id: 3,
        titulo: "Grandes Navegações",
        perguntas: [
          {
            pergunta:
              "Qual navegador completou a primeira circum-navegação da Terra?",
            opcoes: [
              "Fernão de Magalhães",
              "Vasco da Gama",
              "Cristóvão Colombo",
              "Américo Vespúcio"
            ],
            resposta: "Fernão de Magalhães"
          },
          {
            pergunta:
              "O Tratado de Tordesilhas (1494) dividiu o mundo entre quais reinos?",
            opcoes: [
              "Portugal e Espanha",
              "Inglaterra e França",
              "Holanda e Portugal",
              "Espanha e Itália"
            ],
            resposta: "Portugal e Espanha"
          },
          {
            pergunta:
              "Qual era o principal objetivo dos europeus ao buscar novas rotas marítimas no século XV?",
            opcoes: [
              "Chegar às Índias por especiarias",
              "Descobrir a América",
              "Provar que a Terra era redonda",
              "Colonizar a África"
            ],
            resposta: "Chegar às Índias por especiarias"
          },
          {
            pergunta:
              "Cristóvão Colombo, em 1492, chegou à América acreditando ter alcançado qual lugar?",
            opcoes: ["As Índias", "O Japão", "A China", "A Austrália"],
            resposta: "As Índias"
          },
          {
            pergunta:
              "Vasco da Gama foi o primeiro navegador europeu a chegar à Índia contornando qual continente?",
            opcoes: ["África", "América", "Europa", "Ásia"],
            resposta: "África"
          },
          {
            pergunta:
              "Que nome se dava ao tipo de navio desenvolvido pelos portugueses, ideal para a navegação oceânica?",
            opcoes: ["Caravela", "Galé", "Jangada", "Vapor"],
            resposta: "Caravela"
          },
          {
            pergunta:
              "Qual navegador português dobrou o Cabo da Boa Esperança em 1488, abrindo caminho para a Índia?",
            opcoes: [
              "Bartolomeu Dias",
              "Vasco da Gama",
              "Pedro Álvares Cabral",
              "Diogo Cão"
            ],
            resposta: "Bartolomeu Dias"
          },
          {
            pergunta:
              "O astrolábio e a bússola foram instrumentos essenciais para qual finalidade?",
            opcoes: [
              "Orientação em alto-mar",
              "Previsão do tempo",
              "Comunicação entre navios",
              "Medir a profundidade do oceano"
            ],
            resposta: "Orientação em alto-mar"
          },
          {
            pergunta:
              "Américo Vespúcio foi importante por ter sido o primeiro a sugerir que as terras encontradas por Colombo eram um...",
            opcoes: [
              "Novo Continente",
              "Parte da Ásia",
              "Grande ilha",
              "Extensão da África"
            ],
            resposta: "Novo Continente"
          },
          {
            pergunta:
              "Qual cidade italiana era uma grande potência marítima e rival de Portugal e Espanha no comércio?",
            opcoes: ["Veneza", "Roma", "Florença", "Milão"],
            resposta: "Veneza"
          }
        ]
      }
    ];

    // Salva essa lista inicial no localStorage.
    localStorage.setItem("quizzesDB", JSON.stringify(quizzesIniciais));
  } else {
    console.log(
      "Quizzes encontrados no localStorage. Carregando dados existentes."
    );
  }

  // 3. AGORA, fora do 'if', chamamos a função para mostrar na tela.
  carregarQuizzesNaTela();
});

function carregarQuizzesNaTela() {
  const listaQuizzesContainer = document.getElementById("lista-quizzes");
  const dados = JSON.parse(localStorage.getItem("quizzesDB"));

  listaQuizzesContainer.innerHTML = "";

  if (dados) {
    dados.forEach((quiz) => {
      const quizCard = document.createElement("div");
      quizCard.className = "quiz-card";
      quizCard.innerHTML = `
                <h3>${quiz.titulo}</h3>
                <a href="quiz.html?id=${quiz.id}" class="btn">Começar</a>
            `;
      listaQuizzesContainer.appendChild(quizCard);
    });
  }
}
