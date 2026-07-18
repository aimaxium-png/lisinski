document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant position for inner dot
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Smooth lerp for outer cursor ring
    function updateCursorRing() {
        const ease = 0.15; // Smoothness factor
        ringX += (mouseX - ringX) * ease;
        ringY += (mouseY - ringY) * ease;
        
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
        
        requestAnimationFrame(updateCursorRing);
    }
    updateCursorRing();

    // Hover states for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovered-link');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovered-link');
        });
    });

    // Floating Golden Dust Particles (sunlight effect)
    const particleContainer = document.getElementById('particle-container');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Randomize dimensions, positions, speeds and delay
        const size = Math.random() * 2 + 1; // 1px to 3px
        const left = Math.random() * 100; // 0% to 100% width
        const duration = Math.random() * 15 + 15; // 15s to 30s
        const delay = Math.random() * -30; // Negative delay to start immediately
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particleContainer.appendChild(particle);
    }

    // Statue Parallax & Fake 3D Effect
    const statueContainer = document.getElementById('statue-container');
    const statueImg = document.getElementById('statue-img');
    const reflection = statueContainer.querySelector('.glass-reflection');
    
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    window.addEventListener('mousemove', (e) => {
        // Calculate coordinate offset from window center (-1 to 1)
        const halfWidth = window.innerWidth / 2;
        const halfHeight = window.innerHeight / 2;
        const normX = (e.clientX - halfWidth) / halfWidth;
        const normY = (e.clientY - halfHeight) / halfHeight;

        // Scale to 3-5px max displacement (very subtle, luxury is slow and restricted)
        targetParallaxX = normX * 4;
        targetParallaxY = normY * 4;
    });

    // Smooth interpolation for parallax movement to prevent jank
    function animateParallax() {
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.08;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.08;

        // Apply 3D rotation and translation to the statue
        // rotateY is based on X position to give a rotating look of depth
        if (statueImg) {
            statueImg.style.transform = `translate3d(${currentParallaxX}px, ${currentParallaxY}px, 50px) rotateY(${currentParallaxX * 1.5}deg) rotateX(${-currentParallaxY * 1.5}deg)`;
        }
        
        // Move reflection in slightly opposite direction to increase the glass illusion depth
        if (reflection) {
            reflection.style.transform = `translate3d(${-currentParallaxX * 1.5}px, ${-currentParallaxY * 1.5}px, 60px)`;
        }

        requestAnimationFrame(animateParallax);
    }
    animateParallax();

    // Trigger Section Animations immediately
    setTimeout(() => {
        document.getElementById('hero-title').classList.add('animate');
        document.getElementById('hero-content').classList.add('animate');
        document.getElementById('statue-container').classList.add('animate');
    }, 100);

    // Scroll Reveal Observer — triggers .visible on .reveal elements
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Mobile Scroll Sync Observer for Service Panels
    const panelObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-panel');
            } else {
                entry.target.classList.remove('active-panel');
            }
        });
    }, { threshold: 0.5 }); // 50% visibility required to trigger

    document.querySelectorAll('.service-panel').forEach(el => {
        panelObserver.observe(el);
    });
});
