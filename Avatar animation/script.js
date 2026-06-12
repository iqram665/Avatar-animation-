const cursor = document.querySelector('.custom-cursor');
const cursorScale = document.querySelectorAll('.cursor-scale');
const canvas = document.getElementById('fireCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

cursorScale.forEach(link => {
    link.addEventListener('mousemove', () => {
        cursor.classList.add('grow');
        if (link.classList.contains('small')) {
            cursor.classList.remove('grow');
            cursor.classList.add('grow-small');
        }
    });
    link.addEventListener('mouseleave', () => {
        cursor.classList.remove('grow');
        cursor.classList.remove('grow-small');
    });
});

// Live canvas fire effect
const particles = [];

class FireParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 20 + 8;
        this.speedX = Math.random() * 6 + 3; 
        this.speedY = Math.random() * -3 - 1; 
        this.color = `hsl(${Math.random() * 20 + 10}, 100%, ${Math.random() * 20 + 50}%)`;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size -= this.decay * 6;
        this.alpha -= this.decay;
        if (this.size < 0) this.size = 0;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.shadowBlur = this.size;
        ctx.shadowColor = this.color;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
}

function animateFire() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Live fire effect from main object's position
    if (particles.length < 120) {
        particles.push(new FireParticle(240, 260));
        if(Math.random() > 0.4) {
            particles.push(new FireParticle(200 + Math.random()*50, 240 + Math.random()*40));
        }
    }

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].alpha <= 0 || particles[i].size <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }

    requestAnimationFrame(animateFire);
}

window.addEventListener('resize', resizeCanvas);
animateFire();