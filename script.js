// Seletores de Elementos
const imagemVisualizacao = document.querySelector("#visualizacao img");
const tituloProduto = document.querySelector("h1");
const nomeCorSelecionada = document.querySelector("#nome-cor-selecionada");
const miniaturas = [
  document.querySelector('[for="0-imagem"] img'),
  document.querySelector('[for="1-imagem"] img'),
  document.querySelector('[for="2-imagem"] img'),
];

// Dados da Aplicação
const opcoesTamanho = ["41 mm", "45 mm"];
const opcoesCores = [
  { nome: "Verde-cipreste", pasta: "verde-cipreste" },
  { nome: "Azul-inverno", pasta: "azul-inverno" },
  { nome: "Meia-noite", pasta: "meia-noite" },
  { nome: "Estelar", pasta: "estelar" },
  { nome: "Rosa-claro", pasta: "rosa-claro" },
];

let numImagemSelecionada = 1;
let numTamanhoSelecionado = 1;
let numCorSelecionada = 1;

// Funções de Atualização
function atualizarInterface() {
  const corObj = opcoesCores[numCorSelecionada];
  const tamanho = opcoesTamanho[numTamanhoSelecionado];

  // Atualiza Título e Cor escrita
  tituloProduto.innerText = `Pulseira loop esportiva ${corObj.nome.toLowerCase()} para caixa de ${tamanho}`;
  nomeCorSelecionada.innerText = `Cor - ${corObj.nome}`;

  // Atualiza Imagem Principal
  imagemVisualizacao.src = `./image/opcoes-cores/imagens-${corObj.pasta}/imagem-${numImagemSelecionada}.jpeg`;

  // Atualiza Miniaturas de Ângulo
  miniaturas.forEach((img, index) => {
    img.src = `./image/opcoes-cores/imagens-${corObj.pasta}/imagem-${index}.jpeg`;
  });

  // Ajusta escala se for 41mm
  if (tamanho === "41 mm") {
    imagemVisualizacao.classList.add("caixa-pequena");
  } else {
    imagemVisualizacao.classList.remove("caixa-pequena");
  }
}

// Event Listeners (Forma profissional de monitorar cliques)
document.querySelectorAll('[name="opcao-cor"]').forEach((input, index) => {
  input.addEventListener("change", () => {
    numCorSelecionada = index;
    atualizarInterface();
  });
});

document.querySelectorAll('[name="opcao-tamanho"]').forEach((input, index) => {
  input.addEventListener("change", () => {
    numTamanhoSelecionado = index;
    atualizarInterface();
  });
});

document.querySelectorAll('[name="opcao-imagem"]').forEach((input, index) => {
  input.addEventListener("change", () => {
    numImagemSelecionada = index;
    atualizarInterface();
  });
});
