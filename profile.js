// ============================================
// 3D Tilt Effect untuk ID Card
// ============================================
const card = document.getElementById('idCard');
const cardInner = document.querySelector('.card-inner');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate center of card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 15 degrees)
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    // Apply transform ke container
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    // Glow effect mengikuti mouse
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    
    card.style.setProperty('--mouse-x', `${glowX}%`);
    card.style.setProperty('--mouse-y', `${glowY}%`);
});

card.addEventListener('mouseleave', () => {
    // Reset to default position
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
});

// ============================================
// Click to Flip Card
// ============================================
let isFlipped = false;

card.addEventListener('click', () => {
    isFlipped = !isFlipped;
    
    if(isFlipped) {
        cardInner.style.transform = 'rotateY(180deg)';
    } else {
        cardInner.style.transform = 'rotateY(0deg)';
    }
});

// ============================================
// Parallax Effect untuk Glow Orbs
// ============================================
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.glow-orb');
    const x = (e.clientX / window.innerWidth) * 30;
    const y = (e.clientY / window.innerHeight) * 30;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 15;
        orb.style.transform = `translate(${x * speed * 0.5}px, ${y * speed * 0.5}px)`;
    });
});

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// ============================================
// Preloader Animation
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';