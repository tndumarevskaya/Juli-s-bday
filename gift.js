function handleGift(type) {
    // Add click animation
    const button = event.target.closest('.gift-btn');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = '';
    }, 200);
    
    // Create sparkle effect
    createSparkles(button);
    
    // Handle different gift types
    switch(type) {
        case 'picture':
            setTimeout(() => {
                window.location.href = 'picture.html';
            }, 500);
            break;
        case 'bouquet':
            setTimeout(() => {
                window.location.href = 'bouquet.html';
            }, 500);
            break;
        case 'song':
            setTimeout(() => {
                window.location.href = 'song.html';
            }, 500);
            break;
        case 'letter':
            setTimeout(() => {
                window.location.href = 'letter.html';
            }, 500);
            break;
    }
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff91a4', '#ff6b9d', '#fff'];
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '8px';
        sparkle.style.height = '8px';
        sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.left = rect.left + rect.width / 2 + 'px';
        sparkle.style.top = rect.top + rect.height / 2 + 'px';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 50 + Math.random() * 30;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        sparkle.style.animation = `sparkle 0.8s ease-out forwards`;
        sparkle.style.setProperty('--x', x + 'px');
        sparkle.style.setProperty('--y', y + 'px');
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }
}

// Add sparkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        to {
            transform: translate(var(--x), var(--y)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

