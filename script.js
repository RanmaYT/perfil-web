const button = document.querySelector("#tema-toggle")

function alternarTema() {
    const temaSalvo = localStorage.getItem("theme");
    console.log(temaSalvo);

    if(temaSalvo === 'dark') {
        document.body.classList.add('dark');
        button.textContent = '☀️';
    } else {
        document.body.classList.remove('dark');
        button.textContent = '🌙';
    }
}

// Alternar tema ao clicar
button.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');

    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    button.textContent = isDark ? '☀️' : '🌙'; 
});

// =========================
// 📩 Validação de formulário
// =========================
const form = document.querySelector('#contato form');
const nomeInput = document.querySelector('#nome');
const emailInput = document.querySelector('#email');

// Função para mostrar erro
function showError(input, message) {
  const oldError = input.parentNode.querySelector('.error');
  if (oldError) oldError.remove();

  const error = document.createElement('p');
  error.classList.add('error');
  error.style.color = 'red';
  error.textContent = message;

  input.parentNode.appendChild(error);
}

// Limpar erro
function clearError(input) {
  const error = input.parentNode.querySelector('.error');
  if (error) error.remove();
}

// Validar email
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Interceptar submit
form.addEventListener('submit', (event) => {
  event.preventDefault();

  let isValid = true;

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();

  // Remove mensagem de sucesso antiga
  const oldSuccess = form.querySelector('.success');
  if (oldSuccess) oldSuccess.remove();

  // Nome
  if (nome.length < 3) {
    showError(nomeInput, 'Nome deve ter pelo menos 3 caracteres');
    isValid = false;
  } else {
    clearError(nomeInput);
  }

  // Email
  if (!isValidEmail(email)) {
    showError(emailInput, 'E-mail inválido');
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Sucesso
  if (isValid) {
    const success = document.createElement('p');
    success.classList.add('success');
    success.style.color = 'green';
    success.textContent = 'Mensagem enviada com sucesso!';

    form.appendChild(success);

    form.reset();
  }
});


// =========================
// 🧩 Interatividade nos cards
// =========================
const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  card.addEventListener('click', () => {

    // Remove "ativo" de todos
    cards.forEach(c => c.classList.remove('ativo'));

    // Adiciona no clicado
    card.classList.add('ativo');
  });
});


// =========================
// ✍️ Contador de caracteres
// =========================
const textarea = document.querySelector('#mensagem');

// Criar contador
const contador = document.createElement('p');
contador.style.fontSize = '14px';
textarea.parentNode.appendChild(contador);

const limite = 300;

// Atualizar contador
textarea.addEventListener('input', () => {
  const tamanho = textarea.value.length;

  contador.textContent = `${tamanho} / ${limite} caracteres`;

  if (tamanho >= limite) {
    contador.style.color = 'red';
  } else {
    contador.style.color = 'black';
  }
});

alternarTema();