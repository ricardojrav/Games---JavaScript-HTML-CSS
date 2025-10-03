// js/app.js
let nomes = []; // cada item: { nome: "Ana", genero: "f" | "m" | "u" }

// ---------------- Renderização ----------------
function atualizarLista() {
  const cont = document.getElementById("lista-amigos");
  cont.innerHTML = ""; // limpa

  nomes.forEach((pessoa, i) => {
    const chip = document.createElement("span");
    chip.className = "friend-chip";
    chip.dataset.i = i;
    chip.setAttribute("role", "button");
    chip.setAttribute("tabindex", "0");
    chip.title = "Clique para remover";

    // classes por gênero (definem as cores no :hover)
    chip.classList.toggle("genero-f", pessoa.genero === "f");
    chip.classList.toggle("genero-m", pessoa.genero === "m");
    chip.classList.toggle("genero-u", pessoa.genero === "u");

    const nomeNode = document.createElement("span");
    nomeNode.textContent = pessoa.nome;

    // botão para alternar gênero (não remove)
    const btn = document.createElement("button");
    btn.className = "chip-gender";
    btn.type = "button";
    btn.title = "Alternar gênero";
    btn.textContent = pessoa.genero === "f" ? "♀" : pessoa.genero === "m" ? "♂" : "⚲";
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation(); // não propagar para o chip (que remove)
      // alterna: f -> m -> u -> f
      pessoa.genero = pessoa.genero === "f" ? "m" : pessoa.genero === "m" ? "u" : "f";
      atualizarLista();
    });

    chip.appendChild(nomeNode);
    chip.appendChild(btn);
    cont.appendChild(chip);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const cont = document.getElementById("lista-amigos");

  // Remover ao clicar no chip (usa closest para pegar o chip mesmo clicando no <span> do nome)
  cont.addEventListener("click", (e) => {
    const chip = e.target.closest(".friend-chip");
    if (!chip) return;
    const i = parseInt(chip.dataset.i, 10);
    nomes.splice(i, 1);
    document.getElementById("lista-sorteio").innerHTML = "";
    atualizarLista();
  });

  // Acessibilidade: Enter/Espaço remove
  cont.addEventListener("keydown", (e) => {
    const chip = e.target.closest(".friend-chip");
    if (!chip) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const i = parseInt(chip.dataset.i, 10);
      nomes.splice(i, 1);
      document.getElementById("lista-sorteio").innerHTML = "";
      atualizarLista();
    }
  });
});

// ---------------- Ações ----------------
function adicionar() {
  const input = document.getElementById("nome-amigo");
  const bruto = (input.value || "").trim();

  if (!bruto) {
    alert("Digite um nome válido.");
    input.focus();
    return;
  }

  const { nome, genero } = parseNomeGenero(bruto);

  // evita duplicados (case-insensitive) pelo NOME (não pelo gênero)
  const existe = nomes.some((p) => p.nome.toLowerCase() === nome.toLowerCase());
  if (existe) {
    alert("Esse nome já foi adicionado.");
    input.select();
    return;
  }

  nomes.push({ nome, genero });
  atualizarLista();
  input.value = "";
  input.focus();
}

function sortear() {
  if (nomes.length < 2) {
    alert("Adicione pelo menos 2 pessoas para sortear.");
    return;
  }

  const doadores = nomes.map((p) => p.nome);
  const receptores = sattoloShuffle([...doadores]); // derangement (ciclo único)

  const pares = doadores.map((doador, i) => `${doador} ➜ ${receptores[i]}`);
  document.getElementById("lista-sorteio").innerHTML = pares.join("<br>");
}

function reiniciar() {
  nomes = [];
  document.getElementById("lista-amigos").textContent = "";
  document.getElementById("lista-sorteio").innerHTML = "";
  document.getElementById("nome-amigo").value = "";
  document.getElementById("nome-amigo").focus();
}

// ---------------- Utilidades ----------------

// Detecta gênero a partir de tags comuns; senão, usa heurística melhorada.
// Tags suportadas:
//   "F: Ana", "M: João", "Ana (F)", "João (M)", "Ana - F", "João - M", "[F] Maria", "João [M]"
function parseNomeGenero(texto) {
  let t = texto.trim();
  let genero = null;

  // prefixo tipo "F: Ana" ou "M- João"
  let m = t.match(/^\s*([FMfm])\s*[:\-]\s*(.+)$/);
  if (m) {
    genero = m[1].toLowerCase() === "f" ? "f" : "m";
    t = m[2].trim();
  } else {
    // sufixo tipo "Ana (F)", "João - M", "Maria [F]"
    m = t.match(/^(.*?)(?:\s*[\(\[\-]\s*([FMfm])\s*[\)\]]?)\s*$/);
    if (m) {
      genero = m[2].toLowerCase() === "f" ? "f" : "m";
      t = m[1].trim();
    }
  }

  if (!genero) genero = guessGenero(t); // heurística
  if (!t) t = texto.trim();

  return { nome: t, genero };
}

function stripDiacritics(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function guessGenero(nome) {
  const n = stripDiacritics(nome).toLowerCase();

  // Heurística leve com alguns sufixos comuns (PT-BR/PT)
  const fem = [
    "ine", "ane", "ene", "ielle", "elle", "ella",
    "ina", "lina", "lena", "isa", "iza",
    "ara", "mara", "nara", "lara",
    "ilda", "ilma",
  ];
  const male = [
    "son", "ton", "don", "lon", "ron",
    "berto", "valdo", "vando", "ildo", "ilson",
    "mir", "mar",
    "lio", "gio", "nio", "cio", "rio"
  ];

  if (n.endsWith("a")) return "f";
  if (n.endsWith("o")) return "m";
  if (fem.some(sfx => n.endsWith(sfx))) return "f";
  if (male.some(sfx => n.endsWith(sfx))) return "m";

  // Se duvidoso, neutro para não errar a cor
  return "u";
}

// Sattolo: gera um único ciclo => ninguém "tira a si mesmo"
function sattoloShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i); // [0, i-1] (note: nunca i)
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
