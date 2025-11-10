// JavaScript para controlar o carrossel de jogos em destaque com animações dinâmicas

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const radios = document.querySelectorAll('input[name="slide"]');
const totalSlides = slides.length;

// Função para mostrar o slide atual com transição suave
function showSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.style.opacity = '1';
            slide.style.transform = 'scale(1)';
            slide.style.display = 'block';
        } else {
            slide.style.opacity = '0';
            slide.style.transform = 'scale(0.9)';
            setTimeout(() => {
                slide.style.display = 'none';
            }, 300);
        }
    });
    if (radios[index]) {
        radios[index].checked = true;
    }
}

// Função para próximo slide com efeito de transição
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Função para slide anterior
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Adicionar event listeners aos rádios com efeito de clique
radios.forEach((radio, index) => {
    radio.addEventListener('change', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Inicializar carrossel
showSlide(currentSlide);

// Auto-play com intervalo dinâmico
let autoPlayInterval = setInterval(nextSlide, 4000);

// Pausar auto-play no hover com efeito visual
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
    carousel.style.transform = 'scale(1.02)';
    carousel.style.boxShadow = '0 0 30px rgba(255, 0, 255, 0.3)';
});

carousel.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(nextSlide, 4000);
    carousel.style.transform = 'scale(1)';
    carousel.style.boxShadow = 'none';
});

// Adicionar controles de teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Efeito de particulas flutuantes no fundo (flocos caindo)
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = Math.random() * 2 + 1 + 's'; // Mais rápido: 1-3s
    particle.style.opacity = Math.random() * 0.8 + 0.2; // Mais opaco
    particle.style.width = Math.random() * 6 + 2 + 'px'; // Tamanho variável
    particle.style.height = particle.style.width;
    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 3000); // Remover mais rápido
}

// Criar múltiplas particulas periodicamente
function createMultipleParticles() {
    const numParticles = Math.floor(Math.random() * 3) + 2; // 2-4 particulas por vez
    for (let i = 0; i < numParticles; i++) {
        setTimeout(createParticle, i * 100); // Espaçadas por 100ms
    }
}

// Criar particulas mais frequentemente
setInterval(createMultipleParticles, 300); // A cada 300ms em vez de 2000ms
