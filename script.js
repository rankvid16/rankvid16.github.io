// Game data with all 6 projects with real names and images
const gameData = [
    {
        title: 'Build A Brainrot',
        role: 'Scripter & Game Tester',
        description: 'Developed scripts and tested gameplay mechanics. Ensured smooth performance and bug-free experience.',
        link: 'https://www.roblox.com/share?code=ab27f8e48142c245b40d34444d5dc8bb&type=ExperienceDetails&stamp=1777289994125',
        image: 'game1.png',
        tags: ['#Scripting', '#Testing', '#GameDev']
    },
    {
        title: 'Anime Soul Union',
        role: 'UI Designer & Developer',
        description: 'Designed and implemented modern UI elements. Created intuitive interfaces that enhanced user engagement.',
        link: 'https://www.roblox.com/share?code=7a99afba1126b54588e8e94283e6149f&type=ExperienceDetails&stamp=1777290066228',
        image: 'game2.png',
        tags: ['#UI Design', '#Development', '#UX']
    },
    {
        title: 'Escape Cupid\'s Wrath',
        role: 'Full Stack Developer',
        description: 'Contributed to game development with scripting and testing. Optimized performance and fixed critical bugs.',
        link: 'https://www.roblox.com/share?code=8a80a1a2a7217b4795201521859812b5&type=ExperienceDetails&stamp=1777290140612',
        image: 'game3.png',
        tags: ['#Development', '#Testing', '#Optimization']
    },
    {
        title: '[✨] DONATE ME',
        role: 'Scripter & Tester',
        description: 'Wrote efficient Lua scripts and conducted comprehensive testing. Improved game stability and user experience.',
        link: 'https://www.roblox.com/share?code=d66f539b32d5b54495694929e74d4366&type=ExperienceDetails&stamp=1777290458986',
        image: 'game4.png',
        tags: ['#Lua', '#Testing', '#Performance']
    },
    {
        title: '[♾️] INFINITE DONATE',
        role: 'UI/UX Designer',
        description: 'Designed beautiful and functional user interfaces. Focused on modern design trends and user satisfaction.',
        link: 'https://www.roblox.com/share?code=d08c57b316e2ac49ada65d68ceac6535&type=ExperienceDetails&stamp=1777290507806',
        image: 'game5.png',
        tags: ['#UI Design', '#Modern Design', '#UX']
    },
    {
        title: 'Velocity Legends',
        role: 'Game Developer',
        description: 'High-speed racing game with stunning visuals and smooth gameplay. Worked on performance optimization and car mechanics.',
        link: '#',
        image: 'game6.png',
        tags: ['#Racing', '#Performance', '#Gameplay']
    }
];

// Populate works section with game data
function populateWorks() {
    const worksContainer = document.getElementById('works-container');
    
    gameData.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'work-card';
        card.style.animation = `fadeInUp 0.6s ease-out ${0.1 * (index + 1)}s backwards`;
        
        const tagsHTML = game.tags.map(tag => `<span>${tag}</span>`).join('');
        
        card.innerHTML = `
            <div class="work-image" style="background-image: url('${game.image}'); background-size: cover; background-position: center;">
            </div>
            <div class="work-info">
                <h3>${game.title}</h3>
                <p class="work-role">${game.role}</p>
                <p class="work-description">${game.description}</p>
                <a href="${game.link}" target="_blank" class="work-link">🔗 Play Game</a>
                <div class="work-tags">
                    ${tagsHTML}
                </div>
            </div>
        `;
        
        worksContainer.appendChild(card);
    });
}

// Call on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', populateWorks);
} else {
    populateWorks();
}

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation to elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all service cards and work cards
setTimeout(() => {
    document.querySelectorAll('.service-card, .work-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}, 100);

// Add active state to navbar links on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = '';
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-background');
    if (hero) {
        hero.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.cta-button, .contact-button, .contact-link').forEach(button => {
    button.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.target === '_blank') {
            return; // Don't add ripple to external links
        }
        
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button, .contact-button, .contact-link, .hero-social-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mouse follow effect for badges
const badges = document.querySelectorAll('.badge');
document.addEventListener('mousemove', (e) => {
    badges.forEach(badge => {
        const rect = badge.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(x * x + y * y);
        
        if (distance < 150) {
            badge.style.transform = `scale(1.1) translate(${x * 0.2}px, ${y * 0.2}px)`;
        } else {
            badge.style.transform = 'scale(1) translate(0, 0)';
        }
    });
});

// Typewriter effect for hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    }
    
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 500);
    });
}

// Add glow effect on mouse move for hero section
const hero = document.querySelector('.hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        hero.style.background = `
            radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at ${100 - x * 100}% ${100 - y * 100}%, rgba(255, 0, 110, 0.1) 0%, transparent 50%)
        `;
    });
}

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '⬆️';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border: none;
    color: var(--dark-bg);
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 999;
    display: none;
    font-weight: bold;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
        scrollToTopBtn.style.opacity = '1';
    } else {
        scrollToTopBtn.style.opacity = '0';
        setTimeout(() => {
            scrollToTopBtn.style.display = 'none';
        }, 300);
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effects to work cards
document.addEventListener('DOMContentLoaded', () => {
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Console message
console.log('%c🚀 rankvi_16 Portfolio Loaded!', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%c💻 Scripter | 🎮 Game Tester | 🎨 UI Designer', 'color: #ff006e; font-size: 14px;');
console.log('%c📧 quinlo1787970@gmail.com', 'color: #00d4ff; font-size: 12px;');
console.log('%c🎮 Roblox: rankvid_16 | 💬 Discord: rankvid_16', 'color: #ff006e; font-size: 12px;');
