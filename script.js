// Canvas background animation
function initCanvas() {
    const canvas = document.getElementById('backgroundCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle system
    const particles = [];
    const particleCount = 80;
    const colors = ['#64ffda', '#00a8cc', '#a8b2d1'];
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Bounce off edges
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
        
        connect(particles) {
            particles.forEach(particle => {
                const distance = Math.sqrt(
                    Math.pow(this.x - particle.x, 2) + 
                    Math.pow(this.y - particle.y, 2)
                );
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(particle.x, particle.y);
                    ctx.strokeStyle = this.color;
                    ctx.globalAlpha = 0.1 * (1 - distance / 150);
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            });
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw gradient background
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, canvas.width
        );
        gradient.addColorStop(0, 'rgba(10, 25, 47, 0.1)');
        gradient.addColorStop(1, 'rgba(10, 25, 47, 0.8)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
            particle.connect(particles);
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Counter animation for stats
function animateCounters() {
    const projectsCount = document.getElementById('projectsCount');
    const hoursCount = document.getElementById('hoursCount');
    const ideasCount = document.getElementById('ideasCount');
    
    const targetProjects = 42;
    const targetHours = 1560;
    const targetIdeas = 127;
    
    const duration = 2000; // 2 seconds
    const interval = 50; // Update every 50ms
    const steps = duration / interval;
    
    const projectsStep = targetProjects / steps;
    const hoursStep = targetHours / steps;
    const ideasStep = targetIdeas / steps;
    
    let currentProjects = 0;
    let currentHours = 0;
    let currentIdeas = 0;
    
    let stepCount = 0;
    
    const counterInterval = setInterval(() => {
        stepCount++;
        
        currentProjects += projectsStep;
        currentHours += hoursStep;
        currentIdeas += ideasStep;
        
        projectsCount.textContent = Math.floor(currentProjects);
        hoursCount.textContent = Math.floor(currentHours);
        ideasCount.textContent = Math.floor(currentIdeas);
        
        if (stepCount >= steps) {
            clearInterval(counterInterval);
            projectsCount.textContent = targetProjects;
            hoursCount.textContent = targetHours;
            ideasCount.textContent = targetIdeas;
        }
    }, interval);
}

// Button click handler
function setupButton() {
    const projectsBtn = document.getElementById('projectsBtn');
    const btnText = projectsBtn.querySelector('.btn-text');
    const btnIcon = projectsBtn.querySelector('.btn-icon');
    
    projectsBtn.addEventListener('click', function() {
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        
        // Change button text and icon temporarily
        const originalText = btnText.textContent;
        const originalIcon = btnIcon.textContent;
        
        btnText.textContent = 'Opening Projects...';
        btnIcon.textContent = '↻';
        btnIcon.style.animation = 'spin 1s linear infinite';
        
        // Simulate loading delay
        setTimeout(() => {
            btnText.textContent = 'Projects Loaded!';
            btnIcon.textContent = '✓';
            btnIcon.style.animation = '';
            
            // Create a floating notification
            const notification = document.createElement('div');
            notification.textContent = 'Projects would open here!';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(100, 255, 218, 0.9);
                color: #0a192f;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                z-index: 1000;
                font-weight: 600;
                animation: slideIn 0.5s ease, fadeOut 0.5s ease 2.5s;
                animation-fill-mode: forwards;
            `;
            document.body.appendChild(notification);
            
            // Remove notification after animation
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 3000);
            
            // Reset button after delay
            setTimeout(() => {
                btnText.textContent = originalText;
                btnIcon.textContent = originalIcon;
                this.style.transform = '';
            }, 1500);
        }, 1000);
    });
}

// Add CSS for animations
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100%);
            }
        }
    `;
    document.head.appendChild(style);
}

// Scroll indicator handler
function setupScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '0.7';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
    
    // Click to scroll down
    scrollIndicator.addEventListener('click', function() {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    initCanvas();
    animateCounters();
    setupButton();
    addDynamicStyles();
    setupScrollIndicator();
    
    // Add some interactive hover effects to the name
    const nameElement = document.querySelector('.name');
    nameElement.addEventListener('mouseenter', function() {
        this.style.animationDuration = '2s';
    });
    
    nameElement.addEventListener('mouseleave', function() {
        this.style.animationDuration = '5s';
    });
});