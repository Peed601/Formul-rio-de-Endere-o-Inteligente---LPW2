const form = document.getElementById("formEndereco");
const cep = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const numero = document.getElementById("numero");
const uf = document.getElementById("uf");

// Máscara do CEP (00000-000) enquanto digita
cep.addEventListener("input", (e) => {
  let valor = e.target.value.replace(/\D/g, ""); // remove não dígitos
  if (valor.length > 5) {
    valor = valor.replace(/^(\d{5})(\d{1,3}).*/, "$1-$2");
  }
  e.target.value = valor;
});

// Converter UF para maiúsculo automaticamente
uf.addEventListener("input", (e) => {
  e.target.value = e.target.value.toUpperCase();
});

// Validação no envio
form.addEventListener("submit", (e) => {
  e.preventDefault(); // impede envio automático

  // Valida CEP
  const regexCep = /^\d{5}-\d{3}$/;
  if (!regexCep.test(cep.value)) {
    alert("CEP inválido. Use o formato 00000-000.");
    return;
  }

  // Valida Logradouro
  if (logradouro.value.trim().length < 5) {
    alert("Logradouro deve ter no mínimo 5 caracteres.");
    return;
  }

  // Valida Número
  const regexNumero = /^\d+$/;
  if (!regexNumero.test(numero.value)) {
    alert("Número deve conter apenas dígitos.");
    return;
  }

  // Valida UF
  const regexUf = /^[A-Z]{2}$/;
  if (!regexUf.test(uf.value)) {
    alert("UF inválida. Use somente 2 letras maiúsculas (ex: SP).");
    return;
  }

  // Se chegou até aqui, tudo está válido
  alert("Endereço cadastrado com sucesso");
  form.reset();
});
