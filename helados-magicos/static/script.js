document.addEventListener('DOMContentLoaded', () => {
    // 1. Efecto de Revelado al hacer Scroll (Intersection Observer)
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealOnScroll.observe(el));

    // 2. Efecto de Cursor Glow (Mejorado)
    const cursor = document.querySelector('.cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 3. Efecto de Escritura (Typing Effect)
    const typingElement = document.getElementById('typing-text');
    const text = "Donde la tecnología se mezcla con el sabor más artesanal...";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 50);
        } else {
            typingElement.style.borderRight = "none";
        }
    }
    
    setTimeout(typeEffect, 1000); // Empezar después de 1s

    // 3. Navbar dinámico al hacer scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 10%';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '1.5rem 10%';
            navbar.style.background = 'rgba(255, 245, 247, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    console.log('🚀 Helados Mágicos Tech Version: Online');
});
