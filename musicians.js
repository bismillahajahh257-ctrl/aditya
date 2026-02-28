// ============================================
// Music Notes Animation
// ============================================
function createMusicNotes() {
    const notesContainer = document.getElementById('musicNotes');
    const notes = ['♪', '♫', '♬', '♩', '♭', '♮', '𝄞'];
    const noteCount = 25;
    
    for (let i = 0; i < noteCount; i++) {
        const note = document.createElement('div');
        note.className = 'music-note';
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        
        // Random positioning
        note.style.left = Math.random() * 100 + '%';
        note.style.animationDuration = (Math.random() * 12 + 10) + 's';
        note.style.animationDelay = Math.random() * 10 + 's';
        
        // Random size
        const size = Math.random() * 1.5 + 1;
        note.style.fontSize = size + 'rem';
        
        // Random opacity
        note.style.opacity = Math.random() * 0.2 + 0.1;
        
        notesContainer.appendChild(note);
    }
}

// ============================================
// Parallax Effect for Glow Orbs
// ============================================
function initParallax() {
    document.addEventListener('mousemove', (e) => {
        const orbs = document.querySelectorAll('.glow-orb');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            
            orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
}

// ============================================
// 3D Tilt Effect for Cards
// ============================================
function initCardTilt() {
    const cards = document.querySelectorAll('.musician-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// ============================================
// Ripple Effect on Card Click
// ============================================
function initRippleEffect() {
    document.querySelectorAll('.musician-card').forEach(card => {
        card.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height) * 2;
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(29, 185, 84, 0.3);
                border-radius: 50%;
                transform: translate(${x}px, ${y}px) scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
                z-index: 5;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add ripple keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Navbar Scroll Effect
// ============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ============================================
// Preloader
// ============================================
function initPreloader() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });
}

// ============================================
// Initialize All
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    createMusicNotes();
    initParallax();
    initCardTilt();
    initRippleEffect();
    initNavbarScroll();
    initPreloader();
});
