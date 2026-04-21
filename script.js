gsap.registerPlugin(ScrollTrigger);

window.onload = () => {
    initCursor();
    initNebula();
    initAnimations();
    initCounters();
};

// 2. Custom Magnetic Cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    
    // Smooth follow effect
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.15,
            ease: "power2.out"
        });
    });

    // Interaction states
    const interactiveElements = document.querySelectorAll('button, a, .bento-box');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 2, backgroundColor: "rgba(56, 189, 248, 0.2)", duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, backgroundColor: "transparent", duration: 0.3 });
        });
    });
}

// 3. Nebula Particle Engine
function initNebula() {
    const canvas = document.getElementById('nebula-canvas');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 150;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    createParticles();
    animate();
}

// 4. Main Page Animations
function initAnimations() {
    // Hero Text Stagger
    const heroTl = gsap.timeline();
    heroTl.from(".tagline", { opacity: 0, y: 20, duration: 0.8, delay: 0.5 })
          .from(".hero h1", { opacity: 0, y: 50, duration: 1, ease: "expo.out" }, "-=0.4")
          .from(".hero p", { opacity: 0, y: 30, duration: 0.8 }, "-=0.6")
          .from(".hero-actions", { opacity: 0, y: 20, duration: 0.8 }, "-=0.6");

   
}

// 5. Stat Counter Logic
function initCounters() {
    const numbers = document.querySelectorAll('.number');
    
    numbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: num,
            start: "top 90%",
            onEnter: () => {
                gsap.to(num, {
                    innerText: target,
                    duration: 2.5,
                    snap: { innerText: 1 },
                    ease: "power3.inOut"
                });
            }
        });
    });
}