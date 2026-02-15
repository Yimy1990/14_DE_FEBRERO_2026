// Confetti Setup
const jsConfetti = window.confetti;

document.addEventListener('DOMContentLoaded', () => {

    // Gift Opening Interaction
    const giftBox = document.getElementById('gift-box');
    const introLayer = document.getElementById('intro-layer');
    const mainContent = document.getElementById('main-content');
    const audio = document.getElementById('bg-music');

    giftBox.addEventListener('click', () => {
        // Trigger Confetti
        jsConfetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff758f', '#fff']
        });

        // Play Music (user interaction requirement met)
        audio.volume = 0.5;
        audio.play().catch(e => console.log("Audio failed", e));

        // Hide Intro, Show Main
        introLayer.style.transition = 'opacity 1s';
        introLayer.style.opacity = '0';

        setTimeout(() => {
            introLayer.style.display = 'none';
            mainContent.classList.remove('hidden');
        }, 1000);
    });

    // Envelope Logic
    window.openLetter = function (type) {
        const envelope = document.getElementById(`env-${type}`);

        if (!envelope.classList.contains('open')) {
            // First click opens/flips
            envelope.classList.add('open');

            // Pop more confetti
            jsConfetti({
                particleCount: 30,
                spread: 40,
                origin: { y: 0.7 },
                colors: ['#ffb3c1', '#fff']
            });
        } else {
            // Second click closes
            envelope.classList.remove('open');
        }
    };

    // Love Meter Logic
    const slider = document.getElementById('love-slider');
    const meterText = document.getElementById('meter-text');

    slider.addEventListener('input', (e) => {
        const value = e.target.value;

        if (value < 30) {
            meterText.innerText = "Te quiero...";
        } else if (value < 70) {
            meterText.innerText = "Te amo mucho...";
        } else if (value < 100) {
            meterText.innerText = "¡Eres mi vida entera!";
        } else {
            meterText.innerText = "¡INFINITO! 💖🚀";
            // Confetti explosion at max
            jsConfetti({
                particleCount: 100,
                spread: 100,
                origin: { y: 1 }
            });
        }
    });

    // Auto-Scroll Carousel Adjustment (Clone slides for seamless loop)
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);

    // Clone each slide and append to end
    slides.forEach(slide => {
        const clone = slide.cloneNode(true);
        track.appendChild(clone);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    // Add click event to all images in the carousel (including clones)
    // We need to use event delegation because clones might be added dynamically or not have listeners if added before logic
    track.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            lightboxImg.src = e.target.src;
            document.body.classList.add('lightbox-active'); // Add class to body
            lightbox.classList.remove('hidden'); // Remove hidden class first

            // Spawn Hearts!
            spawnHearts();
            spawnLoveText();

            // Small delay to allow display change before opacity transition
            requestAnimationFrame(() => {
                lightbox.classList.add('visible');
            });

            // Optional: Pause animation
            track.style.animationPlayState = 'paused';
        }
    });

    // Close Lightbox
    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('visible');
        document.body.classList.remove('lightbox-active'); // Remove class from body
        setTimeout(() => {
            lightbox.classList.add('hidden');
        }, 300); // Wait for transition

        // Resume animation
        track.style.animationPlayState = 'running';
    });

    // Helper: Spawn Hearts
    function spawnHearts() {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerText = ['❤️', '💖', '💝', '💕'][Math.floor(Math.random() * 4)];

            // Random position near center
            const randomX = (Math.random() - 0.5) * 100; // -50 to 50 px offsets
            const randomY = (Math.random() - 0.5) * 100;

            heart.style.left = `calc(50% + ${randomX}px)`;
            heart.style.top = `calc(50% + ${randomY}px)`;

            // Random delay
            heart.style.animationDelay = `${Math.random() * 0.5}s`;

            document.body.appendChild(heart);

            // Cleanup
            setTimeout(() => {
                heart.remove();
            }, 1500);
        }
    }

    // Helper: Spawn Love Text
    function spawnLoveText() {
        const text = document.createElement('div');
        text.classList.add('floating-text');
        text.innerHTML = "¡Te amo con todo mi corazón!<br>Angelica Duran";
        document.body.appendChild(text);

        // Remove after animation
        setTimeout(() => {
            text.remove();
        }, 2000);
    }
});
