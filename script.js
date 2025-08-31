// Navigation functions
function goToLieDetection() {
    window.location.href = 'lie-detection.html';
}

function goToLoveDetection() {
    window.location.href = 'love-detection.html';
}

function goHome() {
    window.location.href = 'index.html';
}

// Add interactive effects to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.cyberpunk-card');
    
    cards.forEach(card => {
        // Add hover sound effect (visual feedback)
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }, 100);
        });
    });
    
    // Add glitch effect to title
    const title = document.querySelector('.cyberpunk-title');
    if (title) {
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                title.style.animation = 'none';
                title.style.transform = 'translate(' + (Math.random() * 4 - 2) + 'px, ' + (Math.random() * 4 - 2) + 'px)';
                setTimeout(() => {
                    title.style.animation = 'neonGlow 2s ease-in-out infinite alternate';
                    title.style.transform = 'translate(0, 0)';
                }, 100);
            }
        }, 2000);
    }
    
    // Add particle movement
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            particle.style.transform = `translate(${randomX}px, ${randomY}px)`;
            setTimeout(() => {
                particle.style.transform = 'translate(0, 0)';
            }, 1000);
        }, 3000 + index * 500);
    });
});

