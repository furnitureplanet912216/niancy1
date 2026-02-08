// Initialize
let currentScreen = 1;
let noButtonMoves = 0;

// Create floating hearts on load
window.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    setInterval(createFloatingHearts, 3000);
});

function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];

    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        container.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }
}

// Screen navigation
function goToScreen(screenNumber) {
    // Hide current screen
    const currentScreenEl = document.getElementById(`screen${currentScreen}`);
    if (currentScreenEl) {
        currentScreenEl.classList.remove('active');
    }

    // Show new screen
    const newScreenEl = document.getElementById(`screen${screenNumber}`);
    if (newScreenEl) {
        setTimeout(() => {
            newScreenEl.classList.add('active');
            currentScreen = screenNumber;
        }, 300);
    }
}

// Handle answer on screen 3
function handleAnswer(remembers) {
    const responseText = document.getElementById('responseText');

    if (remembers) {
        responseText.innerHTML = `
            <p style="font-size: 1.2rem; color: #48bb78; font-weight: 600;">
                💚 That makes me so happy! Those moments mean everything to me.
            </p>
        `;
    } else {
        responseText.innerHTML = `
            <p style="font-size: 1.2rem; color: #667eea; font-weight: 600;">
                💜 It's okay! What matters is all the beautiful moments we're creating now and will create together.
            </p>
        `;
    }

    // Show Continue button after answering
    setTimeout(() => {
        responseText.innerHTML += `
            <button class="btn-primary" onclick="goToScreen(4)" style="margin-top: 2rem;">
                <span>Continue 💕</span>
                <div class="btn-shimmer"></div>
            </button>
        `;
    }, 1000);
}

// Flip card interaction for moments
function flipCard(card) {
    card.classList.toggle('flipped');
}

// Check dream items
let checkedDreams = 0;
function checkDream(checkbox) {
    const dreamItem = checkbox.closest('.dream-item');

    if (checkbox.checked) {
        checkedDreams++;
        dreamItem.classList.add('checked');

        // Add a little celebration animation
        dreamItem.style.animation = 'none';
        setTimeout(() => {
            dreamItem.style.animation = '';
        }, 10);
    } else {
        checkedDreams--;
        dreamItem.classList.remove('checked');
    }

    // Enable continue button when at least 3 dreams are checked
    const continueBtn = document.getElementById('dreamContinueBtn');
    if (checkedDreams >= 3) {
        continueBtn.style.opacity = '1';
        continueBtn.style.pointerEvents = 'auto';
        continueBtn.style.animation = 'pulse 1s infinite';
    } else {
        continueBtn.style.opacity = '0.5';
        continueBtn.style.pointerEvents = 'none';
        continueBtn.style.animation = 'none';
    }
}

// Move "No" button away (fun interaction)
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = noBtn.parentElement;

    noButtonMoves++;

    if (noButtonMoves === 1) {
        noBtn.style.position = 'absolute';
    }

    // Get container dimensions
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate random position
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Make it smaller and change text
    if (noButtonMoves === 3) {
        noBtn.querySelector('span').textContent = 'Really?';
        noBtn.style.fontSize = '0.9rem';
    } else if (noButtonMoves === 5) {
        noBtn.querySelector('span').textContent = 'Sure?';
        noBtn.style.fontSize = '0.8rem';
    } else if (noButtonMoves > 7) {
        noBtn.querySelector('span').textContent = '🥺';
        noBtn.style.fontSize = '0.7rem';
    }
}

// Handle No button click (converts to Yes!)
function handleNoClick() {
    if (noButtonMoves > 5) {
        handleProposalAnswer('yes');
    }
}

// Handle proposal answer
function handleProposalAnswer(answer) {
    if (answer === 'yes') {
        createConfetti();
        createFireworks();
        goToScreen(9);

        // Play celebration sound (optional - requires audio file)
        // const audio = new Audio('celebration.mp3');
        // audio.play();
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f5576c', '#f093fb', '#ff9a9e'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'floating-heart';
        confetti.textContent = ['🎉', '✨', '💖', '⭐', '💕'][Math.floor(Math.random() * 5)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-50px';
        confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 0.5) + 's';

        document.getElementById('heartsContainer').appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Create fireworks effect
function createFireworks() {
    const container = document.getElementById('fireworksContainer');
    const colors = ['#667eea', '#764ba2', '#f5576c', '#f093fb', '#ff9a9e', '#ffd700', '#ff69b4'];

    function createSingleFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.6);

        const particleCount = 30;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 100 + 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');

            container.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1500);
        }
    }

    // Create multiple fireworks
    createSingleFirework();
    setTimeout(createSingleFirework, 300);
    setTimeout(createSingleFirework, 600);
    setTimeout(createSingleFirework, 900);

    // Continue creating fireworks
    const fireworkInterval = setInterval(createSingleFirework, 1200);

    // Stop after 10 seconds
    setTimeout(() => {
        clearInterval(fireworkInterval);
    }, 10000);
}

// Replay function
function replay() {
    // Reset no button
    const noBtn = document.getElementById('noBtn');
    noBtn.style.position = 'relative';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
    noBtn.querySelector('span').textContent = 'No';
    noBtn.style.fontSize = '1.2rem';
    noButtonMoves = 0;

    // Reset dream checklist
    checkedDreams = 0;
    const dreamCheckboxes = document.querySelectorAll('.dream-item input[type="checkbox"]');
    dreamCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
        checkbox.closest('.dream-item').classList.remove('checked');
    });

    // Go back to screen 1
    goToScreen(1);
}

// Easter egg: Click on hearts for extra sparkles
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('floating-heart') ||
        e.target.classList.contains('proposal-heart-big')) {
        createSparkles(e.clientX, e.clientY);
    }
});

function createSparkles(x, y) {
    const sparkles = ['✨', '⭐', '💫', '🌟'];

    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'floating-heart';
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.position = 'fixed';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = '20px';
        sparkle.style.animation = 'floatUp 1.5s ease-out forwards';

        const angle = (Math.PI * 2 * i) / 5;
        const distance = 50;
        const offsetX = Math.cos(angle) * distance;
        const offsetY = Math.sin(angle) * distance;

        sparkle.style.transform = `translate(${offsetX}px, ${offsetY}px)`;

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentScreen < 8) {
        // Skip to next screen (except on proposal screen)
        goToScreen(currentScreen + 1);
    }
});

// Memory optimization: Clean up old hearts periodically
setInterval(() => {
    const container = document.getElementById('heartsContainer');
    const hearts = container.querySelectorAll('.floating-heart');

    hearts.forEach(heart => {
        const rect = heart.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
            heart.remove();
        }
    });
}, 5000);

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Prevent right-click context menu for a cleaner experience (optional)
// document.addEventListener('contextmenu', (e) => e.preventDefault());

console.log('💕 Website loaded! Good luck with your proposal! 💕');
