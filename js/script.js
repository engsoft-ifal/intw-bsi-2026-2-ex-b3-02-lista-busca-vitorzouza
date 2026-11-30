// Dados prontos — não precisa mudar.
const cursos = [
  { nome: "HTML", area: "Estrutura" },
  { nome: "CSS", area: "Estilo" },
  { nome: "JavaScript", area: "Comportamento" },
];

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");

// TODO 1: escreva a função render(filtro) que preenche a #lista com um <li>
//         para cada curso cujo NOME contenha o filtro (use filter + map).
//         Se nenhum curso passar, mostre um <li> com "Nada encontrado".
// TODO 2: chame render() ao carregar a página e a cada evento "input" na busca.

function render(filtro="") {
  const filtrados = cursos.filter(curso =>
    curso.nome.toLowerCase().includes(filtro.toLowerCase()))

  lista.innerHTML = filtrados.length > 0
    ? filtrados.map(curso => `<li>${curso.nome}</li>`).join("")
    : `<li>Nada encontrado</li>`;
}

render();