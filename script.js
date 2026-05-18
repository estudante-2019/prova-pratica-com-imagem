// DATA
document.getElementById("data").innerText = prova.data || "";

// DADOS DO CABEÇALHO
document.getElementById("docente").innerText = prova.docente;
document.getElementById("curso").innerText = prova.curso;
document.getElementById("unidade").innerText = prova.unidade;
document.getElementById("turma").innerText = prova.turma;
document.getElementById("titulo").innerText = prova.titulo;
document.getElementById("descricao").innerText = prova.descricao;

// CONTAINER
let container = document.getElementById("questoes-container");

// GERAR QUESTÕES
prova.questoes.forEach((q, i) => {

  let div = document.createElement("div");
  div.className = "item";

  div.innerHTML = `
    <div class="item-titulo">ITEM ${i + 1}</div>

    <div class="item-capacidade">
      CAPACIDADE: ${q.capacidade}
    </div>

    <div class="item-contexto">
      ${q.contexto}
    </div>

    <div class="item-pergunta">
      ${q.pergunta}
    </div>

    ${q.imagem ? `
      <div class="item-imagem">
        <img src="${q.imagem}" alt="Imagem da questão" onerror="this.style.display='none'">
      </div>
    ` : ""}

    <div class="item-alternativas">
      ${q.alternativas.map((alt, i) =>
        `<p>${String.fromCharCode(65 + i)}) ${alt}</p>`
      ).join("")}
    </div>
  `;

  container.appendChild(div);
});