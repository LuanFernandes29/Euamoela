const frases = [
  "Eu te amo ❤️", "Você é incrível ✨", "Meu amorzinho 🐾",
  "Sempre juntos 💕", "Você ilumina meus dias 🌟", "Meu bem mais precioso 💖",
  "Te quero pra sempre 💍", "Meu coração é seu ❤️", "Você é meu porto seguro ⚓",
  "Minha alegria diária 😍", "Contando os dias ao seu lado 📅", "Você é meu sonho realizado 🌙",
  "Amor que nunca acaba ♾️", "Com você tudo é melhor 🌈", "Você é minha sorte 🍀",
  "Minha dalmata favorita 🐶", "Sou grato por você todos os dias 🙏", "Você é meu abraço preferido 🤗",
  "A razão do meu sorriso 😁", "O amor da minha vida 💓", "Você é meu sol ☀️",
  "Te quero hoje e sempre ⏳", "Mais que mil palavras, você 💌", "Amor verdadeiro existe, e é você 💕",
  "Você é minha paz ☁️", "Minha companheira de aventuras 🗺️", "Pra sempre nós dois 👩‍❤️‍👨",
  "Cada dia ao seu lado é único 🌸", "Você é meu conto de fadas ✨", "Sem você não existe eu 💔➡️❤️",
  "Você é minha inspiração 🌹", "Meu sorriso é seu 😘", "Até os 101 e muito mais 💞"
];

const halo = document.getElementById("halo");
const imagem = document.querySelector(".imagem-central");
const specialButton = document.getElementById("special-button");
const heartIcon = document.querySelector(".heart-icon");

let timeoutId;
let pressStartTime;
let creationInterval;

function criarFrase() {
    const frase = document.createElement("div");
    frase.className = "frase";
    frase.innerText = frases[Math.floor(Math.random() * frases.length)];

    const rect = imagem.getBoundingClientRect();
    let x, y;
    let isInsideImage = true;

    while (isInsideImage) {
        x = Math.random() * window.innerWidth;
        y = Math.random() * window.innerHeight;

        isInsideImage = x > rect.left && x < rect.right && y > rect.top && y < rect.bottom;
    }

    frase.style.left = `${x}px`;
    frase.style.top = `${y}px`;

    const rotate = (Math.random() * 30 - 15) + "deg";
    frase.style.transform = `translate(-50%, -50%) rotate(${rotate})`;

    halo.appendChild(frase);

    setTimeout(() => frase.remove(), 20000);
}

function iniciarCriacaoFrases() {
    if (!creationInterval) {
        creationInterval = setInterval(criarFrase, 5000);
    }
}

function pararCriacaoFrases() {
    clearInterval(creationInterval);
    creationInterval = null;
}

// Inicia a criação de frases ao carregar a página
iniciarCriacaoFrases();

// Event Listeners para os botões existentes
document.getElementById("burst").addEventListener("click", () => {
    for (let i = 0; i < 10; i++) criarFrase();
});

document.getElementById("clear").addEventListener("click", () => {
    halo.innerHTML = "";
});

// Lógica para o novo botão especial
specialButton.addEventListener('mousedown', () => {
    pararCriacaoFrases(); // Pausa a criação de frases
    halo.innerHTML = ""; // Limpa as frases existentes
    heartIcon.classList.add('active');
    pressStartTime = Date.now();

    timeoutId = setTimeout(() => {
        // Nada acontece aqui, a frase só aparece ao soltar o botão após os 5 segundos
    }, 5000);
});

specialButton.addEventListener('mouseup', () => {
    clearTimeout(timeoutId);
    heartIcon.classList.remove('active');
    iniciarCriacaoFrases(); // Reinicia a criação de frases

    const pressDuration = Date.now() - pressStartTime;

    if (pressDuration >= 5000) {
        const specialFrase = document.createElement("div");
        specialFrase.className = "frase";
        specialFrase.innerText = "O moon te ama muito belly ❤️";
        
        // Posição para a frase especial, abaixo da imagem
        const rect = imagem.getBoundingClientRect();
        const topPosition = rect.bottom + 20; // 20px abaixo da imagem
        
        specialFrase.style.position = "absolute";
        specialFrase.style.left = "50%";
        specialFrase.style.top = `${topPosition}px`;
        specialFrase.style.transform = "translate(-50%, 0)"; // Ajuste para centralizar
        specialFrase.style.fontSize = "2rem";
        specialFrase.style.whiteSpace = "normal";
        specialFrase.style.textAlign = "center";
        
        halo.appendChild(specialFrase);
    }
});

// Adiciona compatibilidade com dispositivos móveis
specialButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    specialButton.dispatchEvent(new MouseEvent('mousedown'));
});

specialButton.addEventListener('touchend', (e) => {
    e.preventDefault();
    specialButton.dispatchEvent(new MouseEvent('mouseup'));
});