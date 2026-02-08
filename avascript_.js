// Pink Purrfect - Interactive Cat Website
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'linear-gradient(135deg, #FF9EBC, #FFB6C1)';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            navLinks.style.zIndex = '1000';
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Purr Sounds for Cats
    const purrButtons = document.querySelectorAll('.purr-btn');
    const purrSounds = [
        document.getElementById('purrSound1'),
        document.getElementById('purrSound2')
    ];
    
    purrButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get random purr sound
            const randomSound = purrSounds[Math.floor(Math.random() * purrSounds.length)];
            
            // Reset and play sound
            randomSound.currentTime = 0;
            randomSound.play().catch(e => {
                console.log("Audio play was blocked. Click the button again!");
            });
            
            // Button animation
            this.style.transform = 'scale(0.95)';
            this.innerHTML = '<i class="fas fa-heart"></i> Purring...';
            
            setTimeout(() => {
                this.style.transform = '';
                this.innerHTML = '<i class="fas fa-volume-up"></i> Hear Purr';
            }, 1000);
            
            // Add pink glow to cat card
            const catCard = this.closest('.cat-card');
            catCard.style.boxShadow = '0 0 30px rgba(255, 158, 188, 0.5)';
            
            setTimeout(() => {
                catCard.style.boxShadow = '';
            }, 1500);
        });
    });

    // Form Submission
    const catForm = document.getElementById('catForm');
    
    if (catForm) {
        catForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields! 🐱');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Success message
                alert(`Thank you, ${name}! 🎀\n\nYour message has been sent to our cat team!\nWe'll reply to: ${email}`);
                
                // Reset form
                catForm.reset();
                
                // Restore button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Add confetti effect
                const confetti = document.createElement('div');
                confetti.innerHTML = '🌸🎀🐱💕';
                confetti.style.position = 'fixed';
                confetti.style.top = '50%';
                confetti.style.left = '50%';
                confetti.style.transform = 'translate(-50%, -50%)';
                confetti.style.fontSize = '40px';
                confetti.style.zIndex = '9999';
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 2000);
            }, 1500);
        });
    }

    // Random cat emoji in title
    const title = document.querySelector('title');
    const catEmojis = ['🐱', '😻', '😸', '🐈', '🐾', '🌸'];
    
    setInterval(() => {
        const randomEmoji = catEmojis[Math.floor(Math.random() * catEmojis.length)];
        title.textContent = title.textContent.replace(/[🐱😻😸🐈🐾🌸]/g, '') + ' ' + randomEmoji;
    }, 3000);

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat .count');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const count = entry.target;
                const target = parseInt(count.textContent);
                let current = 0;
                const increment = target / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        count.textContent = target + (target === Infinity ? '' : '+');
                        clearInterval(timer);
                    } else {
                        count.textContent = Math.floor(current) + '+';
                    }
                }, 30);
                
                observer.unobserve(count);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
});