document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    const exploreBtn = document.getElementById('exploreBtn');
    const mainContent = document.getElementById('main-content');
    const envelopeSection = document.getElementById('envelope-section');
    const bgMusic = document.getElementById('bg-music');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            mainContent.classList.remove('hidden');
            envelopeSection.scrollIntoView({ behavior: 'smooth' });

            // Play music on first interaction
            if (bgMusic) {
                bgMusic.play().catch(error => console.log("Audio play failed:", error));
                bgMusic.volume = 0.5; // Set volume to 50%
            }
        });
    }

    // --- Variables ---
    const envelope = document.getElementById('envelope');
    const heartSeal = document.getElementById('heart-seal');
    const fullLetter = document.getElementById('full-letter');
    const secretLock = document.getElementById('secret-lock');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    const gallerySection = document.getElementById('gallery-section');
    const pinSubmitBtn = document.getElementById('pin-submit');
    const pinInput = document.getElementById('pin-input');
    const pinError = document.getElementById('pin-error');
    const numBtns = document.querySelectorAll('.num-btn');
    const nextPageBtn = document.getElementById('next-page-btn');
    const finalSection = document.getElementById('final-section');

    // --- 1. Envelope -> Full Page Letter Flow ---
    function openLetter(e) {
        if (e) e.stopPropagation();

        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');

            // Wait for envelope open animation, then switch to full page letter
            setTimeout(() => {
                envelopeSection.classList.add('hidden');
                fullLetter.classList.remove('hidden');

                // Burst of hearts while reading
                const heartInterval = setInterval(() => {
                    const heart = document.createElement('div');
                    heart.classList.add('heart');
                    heart.style.left = Math.random() * 100 + '%';
                    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
                    heart.style.zIndex = '2000';
                    document.body.appendChild(heart);
                    setTimeout(() => heart.remove(), 5000);
                }, 300);

                // Stop creating hearts after 15 seconds to save resources
                setTimeout(() => clearInterval(heartInterval), 15000);

            }, 800);
        }
    }

    if (heartSeal) heartSeal.addEventListener('click', openLetter);
    if (envelope) envelope.addEventListener('click', openLetter);

    // --- 2. Close Letter -> Show Secret Lock ---
    if (closeLetterBtn) {
        closeLetterBtn.addEventListener('click', () => {
            fullLetter.classList.add('hidden');
            secretLock.classList.remove('hidden');
        });
    }

    // --- 3. PIN Logic ---
    numBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-val');

            if (val === 'C') {
                pinInput.value = "";
                pinError.classList.add('hidden');
            } else if (val === 'back') {
                pinInput.value = pinInput.value.slice(0, -1);
            } else {
                if (pinInput.value.length < 4) {
                    pinInput.value += val;
                }
            }
        });
    });

    if (pinSubmitBtn) {
        pinSubmitBtn.addEventListener('click', checkPin);
    }

    function checkPin() {
        const pin = pinInput.value;

        if (pin === "2031") {
            // Correct PIN
            pinError.classList.add('hidden');
            secretLock.innerHTML = "<h3>Yay! Unlocked! ❤️</h3><p>Enjoy our memories...</p>";

            // Transition to Gallery
            setTimeout(() => {
                secretLock.classList.add('hidden');
                gallerySection.classList.remove('hidden');
                gallerySection.scrollIntoView({ behavior: 'smooth' });
                animateGallery();
            }, 1000);

        } else {
            // Wrong PIN
            pinError.innerHTML = "April Fool!! 🤪🤡 <br> Wrong PIN! Try again! 😝";
            pinError.classList.remove('hidden');

            // Shake Animation
            pinInput.parentElement.style.animation = "shake 0.5s";
            setTimeout(() => pinInput.parentElement.style.animation = "", 500);
            setTimeout(() => pinInput.value = "", 1000);
        }
    }

    // --- 4. Next Page Logic ---
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            finalSection.classList.remove('hidden');
            finalSection.scrollIntoView({ behavior: 'smooth' });

            // Celebration
            launchFireworks();
            setInterval(launchFireworks, 800);

            nextPageBtn.style.display = 'none';
        });
    }

    // --- Helper: Gallery Animation ---
    function animateGallery() {
        const cards = document.querySelectorAll('.photo-card');
        cards.forEach((card, index) => {
            const rotation = Math.random() * 10 - 5;
            card.style.setProperty('--rotation', `${rotation}deg`);
            card.style.opacity = '0';
            card.style.animation = `fadeIn 0.6s ease forwards ${index * 0.2}s`;
        });
    }

    // --- Helper: Fireworks ---
    function launchFireworks() {
        const h1 = document.createElement('div');
        h1.style.position = 'fixed';
        h1.style.left = Math.random() * 100 + '%';
        h1.style.top = Math.random() * 100 + '%';
        h1.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        h1.textContent = Math.random() > 0.5 ? "❤️" : "💕";
        h1.style.zIndex = '1000';
        h1.style.pointerEvents = 'none';

        h1.animate([
            { transform: 'scale(0) translate(0,0)', opacity: 1 },
            { transform: `scale(2) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });

        document.body.appendChild(h1);
        setTimeout(() => h1.remove(), 1000);
    }
});

// --- Floating Hearts Background ---
function createFloatingHearts() {
    const container = document.querySelector('.heart-bg');
    if (!container) return;

    // Initial batch
    for (let i = 0; i < 15; i++) {
        createHeart(container);
    }
    // Continuous stream
    setInterval(() => {
        createHeart(container);
    }, 1500);
}

function createHeart(container) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 4;
    const delay = Math.random() * 5;

    heart.style.left = `${left}%`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;

    container.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// --- Image Preview ---
function previewImage(event, imgId) {
    const reader = new FileReader();
    reader.onload = function () {
        const output = document.getElementById(imgId);
        output.src = reader.result;
    }
    reader.readAsDataURL(event.target.files[0]);
}
