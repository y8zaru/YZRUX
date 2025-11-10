document.addEventListener('DOMContentLoaded', function() {
    // Partículas no fundo de todas as páginas
    const body = document.body;

    function createGlobalParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 5 + 3) + 's'; // Mais lento e suave
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.width = (Math.random() * 2 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.opacity = Math.random() * 0.5 + 0.3; // Opacidade variável para efeito neblina
        body.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000); // Duração maior para movimento contínuo
    }

    // Create particles continuously with varied speed, mais suave
    setInterval(createGlobalParticle, 300); // Intervalo maior para menos densidade

    // Partículas na seção específica se existir
    const particleSection = document.querySelector('.particle-section');
    if (particleSection) {
        function createSectionParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            particleSection.appendChild(particle);

            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 5000);
        }

        setInterval(createSectionParticle, 150);
    }

    // Animação de entrada das seções ao rolar
    const sections = document.querySelectorAll('section');

    function checkVisibility() {
        const triggerBottom = window.innerHeight * 0.8;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.classList.add('visible');
            }
        });
    }

    // Verifica visibilidade inicial
    checkVisibility();

    // Verifica ao rolar
    window.addEventListener('scroll', checkVisibility);
});
