// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            menu.classList.add('hidden');
        }
    });
});

// Typing animation
const typing = document.getElementById('typing');
const texts = ['Desarrollador Full Stack', 'Especialista en Frontend', 'Experto en Backend', 'Dueño del proyecto CRALGO'];
let idx = 0;
let char = 0;
let del = false;

function typeWriter() {
    const currentText = texts[idx];
    
    if (del) {
        typing.textContent = currentText.substring(0, char - 1);
        char--;
    } else {
        typing.textContent = currentText.substring(0, char + 1);
        char++;
    }

    if (!del && char === currentText.length) {
        setTimeout(() => del = true, 2000);
    } else if (del && char === 0) {
        del = false;
        idx = (idx + 1) % texts.length;
    }

    const speed = del ? 50 : 100;
    setTimeout(typeWriter, speed);
}

typeWriter();

// Fade in animation
const opts = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, opts);

document.querySelectorAll('.anim').forEach(el => {
    obs.observe(el);
});

// GitHub links functionality
document.querySelectorAll('.gh').forEach((link, index) => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.card');
        const url = card.getAttribute('data-github');
        
        if (url && url !== '') {
            window.open(url, '_blank');
        } else {
            alert('Por favor, configura el link de GitHub para este proyecto en el atributo data-github del HTML.');
        }
    });
});

// Initialize animations for visible elements
setTimeout(() => {
    document.querySelectorAll('.anim').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });
}, 100);

// Music player
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🎵';
    } else {
        bgMusic.play();
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🔊';
    }
    isPlaying = !isPlaying;
});

bgMusic.volume = 0.2;
