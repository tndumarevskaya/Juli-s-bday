function handleYes() {
    // Add celebration animation
    createConfetti();
    
    // Navigate to gift page
    setTimeout(() => {
        window.location.href = 'gift.html';
    }, 1000);
}

function handleNo() {
    // Playful response
    const messages = [
        "Are you sure? 😢",
        "But it's really special! 💝",
        "Please? Pretty please? 🥺",
        "Just a peek? 👀"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Make the "No" button move away playfully
    const noButton = document.querySelector('.btn-no');
    noButton.style.transform = 'translateX(' + (Math.random() * 200 - 100) + 'px) translateY(' + (Math.random() * 200 - 100) + 'px)';
    noButton.textContent = randomMessage;
    
    setTimeout(() => {
        noButton.style.transform = '';
        noButton.textContent = 'No, thank you';
    }, 2000);
}

function createConfetti() {
    const colors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff91a4', '#ff6b9d'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.animation = `fall ${Math.random() * 2 + 1}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Add confetti animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

