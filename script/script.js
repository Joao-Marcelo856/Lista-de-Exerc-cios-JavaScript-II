// === ÁREA DO ALUNO === //

function limparCadastro() {
  // Dica 1: Capture o valor digitado no input usando document.getElementById().value
  // Dica 2: Crie a lógica usando os métodos de string solicitados
  // Dica 3: Exiba o valor final na tela alterando o innerText do span com id "resultadoNome"
  const nomeCompleto = document.getElementById("inputNome").value;
  console.log("Valor digitado no input:", nomeCompleto);

  const partes = nomeCompleto.split(" ")

  const primeiroNome = partes[0].trim().toLowerCase();
  console.log(primeiroNome);

  document.getElementById("resultadoNome").innerHTML = primeiroNome;
}
function validarEmail() {
  const email = document.getElementById("inputEmail").value;
  let elementoMensagem = document.getElementById("mensagem");

  if (email.endsWith("@gmail.com")) {
    // Se a condição for verdadeira
    elementoMensagem.innerHTML = "E-mail válido! ✅";
    elementoMensagem.style.color = "green";
  } else {
    // Se a condição for falsa
    elementoMensagem.innerHTML = "Erro: Use uma conta Gmail. ❌";
    elementoMensagem.style.color = "red";

  }
};

function MascararCartão() {
  const numeroCartao = document.getElementById("inputSenha").value;

  // Pega os últimos 4 dígitos
  const ultimosQuatro = numeroCartao.slice(-4);

  // Preenche o início da string com '*' até completar 16 caracteres
  const cartaoMascarado = ultimosQuatro.padStart(16, '*');

  document.getElementById("resultadoSenha").innerHTML = cartaoMascarado;
};


function LocalizarUsuario() {
  const usuario = document.getElementById("inputUsuario").value;

  const primeiroDoisPontos = usuario.indexOf(":");
  const ultimoDoisPontos = usuario.lastIndexOf(":");

  console.log("Primeiro : na posição:", primeiroDoisPontos);
  console.log("Último : na posição:", ultimoDoisPontos);

  document.getElementById("resultadoUsuario").innerHTML = primeiroDoisPontos / ultimoDoisPontos;
};

function GeradorDeSlug() {
  const titulo = document.getElementById("inputText").value;

  const slug = titulo.toLowerCase().split(" ").join("-");

  console.log(slug);
  document.getElementById("resultadoSlug").innerHTML = slug;
};

function Censura() {
  const elementoInput = document.getElementById("inputText");
  const fraseOriginal = elementoInput.value;


  const novaFrase = fraseOriginal.replaceAll("erro", "sucesso");


  document.getElementById("resultadoCensura").innerHTML = novaFrase;
}


function ExtraçãoDeDominio() {
  const url = "https://google.com";


  const dominio = url.slice(8, 14);

  console.log(dominio);
  document.getElementById("resultadoUrl").innerHTML = dominio;
};

function verificarSmsNoSite() {
  const msg = document.getElementById("campoMensagem").value;
  const status = validarSMS(msg);
  document.getElementById("resultadoSMS").innerHTML = status;
}


function FormatarCPF() {
  const cpfPuro = document.getElementById("inputCPF").value;

  const cpfFormatado =
    cpfPuro.slice(0, 3) + "." +
    cpfPuro.slice(3, 6) + "." +
    cpfPuro.slice(6, 9) + "-" +
    cpfPuro.slice(9);

  console.log(cpfFormatado);
  document.getElementById("resultadoCPF").innerHTML = cpfFormatado
};

function repetir(texto, vezes) {
  return texto.repeat(vezes);
}


const resultadoFinal = repetir("Alerta! ", 3);
document.getElementById("resultadoRepetição").innerHTML = resultadoFinal;


function sortearAluno() {
  const num = Math.floor(Math.random() * 30) + 1;
  document.getElementById("res11").innerText = num;
}

function arredondarNota() {
  const nota = parseFloat(document.getElementById("notaInput").value);
  document.getElementById("res12").innerText = Math.ceil(nota).toFixed(1);
}

function jogarDado() {
  const dado = Math.floor(Math.random() * 6) + 1;
  document.getElementById("res13").innerText = dado;
}

function truncarPreco() {
  const valor = document.getElementById("precoInput").value;
  document.getElementById("res14").innerText = Math.trunc(valor);
}

function calcularRaiz() {
  const num = document.getElementById("raizInput").value;
  document.getElementById("res15").innerText = Math.sqrt(num).toFixed(2);
}

function calcularHipotenusa() {
  document.getElementById("res16").innerText = Math.hypot(3, 4);
}

function acharMenor() {
  const precos = [50, 20, 100, 80];
  document.getElementById("res17").innerText = Math.min(...precos);
}

function calcularPotencia() {
  document.getElementById("res18").innerText = Math.pow(2, 10);
}

function converterTemp() {
  const c = document.getElementById("celsiusInput").value;
  const f = (c * 9 / 5) + 32;
  document.getElementById("res19").innerText = Math.round(f) + "°F";
}

function verificarSinal() {
  const n = document.getElementById("sinalInput").value;
  const sinal = Math.sign(n);
  let txt = "Zero";
  if (sinal === 1) txt = "Positivo";
  if (sinal === -1) txt = "Negativo";
  document.getElementById("res20").innerText = txt;
}


function mostrarHora() {
  const agora = new Date();
  const h = agora.getHours().toString().padStart(2, '0');
  const m = agora.getMinutes().toString().padStart(2, '0');
  document.getElementById("res21").innerText = `${h}:${m}`;
}

function contarAnoNovo() {
  const hoje = new Date();
  const anoNovo = new Date(hoje.getFullYear() + 1, 0, 1);
  const diff = anoNovo - hoje;
  const dias = Math.ceil(diff / (1000 * 60 * 60 * 24));
  document.getElementById("res22").innerText = dias + " dias";
}

function verDiaSemana() {
  const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const data = new Date(document.getElementById("dataInput").value);
  document.getElementById("res23").innerText = dias[data.getUTCDay()];
}

function calcularVencimento() {
  const data = new Date(document.getElementById("compraInput").value);
  data.setUTCDate(data.getUTCDate() + 3);
  document.getElementById("res24").innerText = data.toLocaleDateString('pt-BR');
}

function validarMaioridade() {
  const nasc = new Date(document.getElementById("nascInput").value);
  const hoje = new Date();
  let idade = hoje.getFullYear() - nasc.getUTCFullYear();
  const m = hoje.getMonth() - nasc.getUTCMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getUTCDate())) {
    idade--;
  }
  document.getElementById("res25").innerText = idade >= 18 ? "Maior de idade" : "Menor de idade";
}

function gerarLog() {
  document.getElementById("res26").innerText = Date.now();
}

function calcularDiferenca(numeroUm, numeroDois) {
  const dataExecucao = new Date();
  const resultadoSubtracao = numeroUm - numeroDois;
  return resultadoSubtracao;
}

function executarSubtracao() {
  const n1 = Number(document.getElementById("valorA").value);
  const n2 = Number(document.getElementById("valorB").value);
  document.getElementById("res27").innerText = calcularDiferenca(n1, n2);
}


function filtrarNomes() {
  const listaClientes = ["Ana Silva", "Beto Costa", "Carlos Oliveira", "Daniela Souza"];
  const termoBusca = document.getElementById("inputBusca").value.toLowerCase();


  const resultados = listaClientes.filter(nome =>
    nome.toLowerCase().includes(termoBusca)
  );

  document.getElementById("res28").innerText = resultados.join(", ") || "Nenhum encontrado";
}


function gerarSimulacao() {
  const nomeBruto = document.getElementById("nomeCliente").value;
  const total = parseFloat(document.getElementById("valorTotal").value);
  const parcelas = parseInt(document.getElementById("qtdParcelas").value);


  const simulacao = {
    id: Math.floor(Math.random() * 1000),
    cliente: nomeBruto.trim(),
    valorParcela: Math.ceil(total / parcelas)
  };

  document.getElementById("res29").innerText =
    `ID: ${simulacao.id} | Cliente: ${simulacao.cliente} | Parcela: R$ ${simulacao.valorParcela}`;
}


function formatarParaReal() {
  const valor = parseFloat(document.getElementById("valorMoeda").value);


  const formatador = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  document.getElementById("res30").innerText = formatador.format(valor);
}

