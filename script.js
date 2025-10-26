// Função para trocar de menu
function mostrarMenu(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===== CADASTRO =====
let cadastros = [];

function salvarCadastro() {
  const nome = document.getElementById("nome").value.trim();
  const endereco = document.getElementById("endereco").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const produto = document.getElementById("produto").value.trim();
  const descricao = document.getElementById("descricao").value.trim();

  if (!nome || !telefone || !produto) {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  const dados = { nome, endereco, telefone, produto, descricao };
  cadastros.push(dados);
  atualizarLista();
  document.getElementById("formCadastro").reset();
}

function atualizarLista() {
  const lista = document.getElementById("listaCadastros");
  lista.innerHTML = "";
  cadastros.forEach((c, i) => {
    lista.innerHTML += `
      <div class="list-item">
        <p><b>${c.nome}</b> - ${c.produto}</p>
        <p>${c.endereco}</p>
        <button class="send" onclick="enviarCadastroWhatsApp(${i})">Enviar no WhatsApp</button>
      </div>
    `;
  });
}

function enviarCadastroWhatsApp(index) {
  const c = cadastros[index];
  const msg = `*Eletrônica Patoense*\n\nCliente: ${c.nome}\nEndereço: ${c.endereco}\nTelefone: ${c.telefone}\nProduto: ${c.produto}\nDescrição: ${c.descricao}`;
  const numero = "5599984085183"; // coloque o número da loja
  const link = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
  window.open(link, "_blank");
}

// ===== NOTA =====
function gerarNota() {
  const cliente = document.getElementById("notaCliente").value.trim();
  const produto = document.getElementById("notaProduto").value.trim();
  const garantia = document.getElementById("notaGarantia").value;
  const descricao = document.getElementById("notaDescricao").value.trim();
  const valor = document.getElementById("notaValor").value;

  if (!cliente || !produto || !valor) {
    alert("Preencha todos os campos!");
    return;
  }

  const texto = `
=== Eletrônica Patoense ===

Cliente: ${cliente}
Produto: ${produto}
Garantia : ${garantia}
Serviço: ${descricao}
Valor Total: R$ ${valor}

Agradecemos pela preferência!
  `;

  document.getElementById("note-preview").innerText = texto;
  document.getElementById("btnImprimir").style.display = "inline-block";
  document.getElementById("btnEnviarNota").style.display = "inline-block";
}

function imprimirNota() {
  const conteudo = document.getElementById("note-preview").innerText;
  const novaJanela = window.open("", "_blank");
  novaJanela.document.write(`<pre>${conteudo}</pre>`);
  novaJanela.print();
}

function enviarNotaWhatsApp() {
  const msg = document.getElementById("note-preview").innerText;
  const numero = "5599984085183";
  const link = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
  window.open(link, "_blank");
}

// ===== ORÇAMENTO =====
function gerarOrcamento() {
  const produto = document.getElementById("orcProduto").value.trim();
  const modelo = document.getElementById("orcModelo").value.trim();
  const descricao = document.getElementById("orcDescricao").value.trim();
  const valor = document.getElementById("orcValor").value;

  if (!produto || !modelo || !valor) {
    alert("Preencha todos os campos!");
    return;
  }

  const texto = `
== Orçamento - Eletrônica Patoense ==

Produto: ${produto}
Modelo: ${modelo}
Serviço: ${descricao}
Valor Estimado: R$ ${valor}

Válido por 30 dias.
  `;

  document.getElementById("orcamento-preview").innerText = texto;
  document.getElementById("btnEnviarOrcamento").style.display = "inline-block";
}

function enviarOrcamentoWhatsApp() {
  const msg = document.getElementById("orcamento-preview").innerText;
  const numero = "5599984085183";
  const link = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
  window.open(link, "_blank");
}
