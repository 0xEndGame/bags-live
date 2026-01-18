// ========================================
// BAGS LIVE - Interactive Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initLaunchModal();
    initSmoothScroll();
    initNavbarScroll();
    initMobileMenu();
    initButtonEffects();
    initStreamCardEffects();
    initParallaxEffects();
});

// Launch Modal - Show on first visit
function initLaunchModal() {
    const modal = document.getElementById('launchModal');
    const hasSeenModal = sessionStorage.getItem('hasSeenLaunchModal');

    // Show modal after a short delay if user hasn't seen it
    if (!hasSeenModal && modal) {
        setTimeout(() => {
            modal.classList.add('active');
            sessionStorage.setItem('hasSeenLaunchModal', 'true');
        }, 1500);
    }

    // Close modal on backdrop click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Close modal function (global for onclick)
window.closeModal = function() {
    const modal = document.getElementById('launchModal');
    if (modal) {
        modal.classList.remove('active');
    }
};

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 120;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove solid background based on scroll position
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        }

        lastScroll = currentScroll;
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', function() {
            this.classList.toggle('active');

            // Toggle mobile menu visibility
            if (navLinks) {
                navLinks.classList.toggle('mobile-active');
            }
            if (navActions) {
                navActions.classList.toggle('mobile-active');
            }
        });
    }
}

// Button ripple and click effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn:not(.disabled)');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Check if this is a "Join Waitlist" or similar action button
            const buttonText = this.textContent.toLowerCase();

            if (buttonText.includes('waitlist') || buttonText.includes('go live')) {
                e.preventDefault();
                showLaunchingSoonToast();
            }

            // Ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Disabled buttons show launching soon
    document.querySelectorAll('.btn.disabled').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showLaunchingSoonToast();
        });
    });
}

// Show "Launching Soon" toast notification
function showLaunchingSoonToast() {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">🚀</span>
        <span class="toast-text">Launching Soon! Join the waitlist to be notified.</span>
    `;

    // Add styles for toast
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        box-shadow: 0 10px 40px rgba(139, 92, 246, 0.4);
        z-index: 3000;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    `;

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

// Stream card hover effects
function initStreamCardEffects() {
    const streamCards = document.querySelectorAll('.stream-card');

    streamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        card.addEventListener('click', function() {
            showLaunchingSoonToast();
        });
    });
}

// Parallax effects for floating cards
function initParallaxEffects() {
    const floatCards = document.querySelectorAll('.float-card');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && floatCards.length > 0) {
        heroVisual.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            floatCards.forEach((card, index) => {
                const factor = (index + 1) * 10;
                card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });

        heroVisual.addEventListener('mouseleave', function() {
            floatCards.forEach(card => {
                card.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .stream-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animate-in styles
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .btn {
            position: relative;
            overflow: hidden;
        }

        .nav-links.mobile-active,
        .nav-actions.mobile-active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(10, 10, 15, 0.98);
            padding: 1rem 2rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            gap: 1rem;
        }

        .mobile-menu-btn.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }

        .mobile-menu-btn.active span:nth-child(2) {
            opacity: 0;
        }

        .mobile-menu-btn.active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }

        .mobile-menu-btn span {
            transition: all 0.3s ease;
        }
    </style>
`);

// Email form handling
const emailInputs = document.querySelectorAll('.email-input');
emailInputs.forEach(input => {
    const form = input.closest('.cta-form');
    if (form) {
        const button = form.querySelector('.btn');
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                if (input.value && input.value.includes('@')) {
                    showSuccessMessage(input);
                } else {
                    showLaunchingSoonToast();
                }
            });
        }
    }
});

function showSuccessMessage(input) {
    input.value = '';
    input.placeholder = '✓ You\'re on the list!';
    input.style.borderColor = '#10B981';

    setTimeout(() => {
        input.placeholder = 'Enter your email';
        input.style.borderColor = '';
    }, 3000);

    showLaunchingSoonToast();
}

// Console easter egg
console.log(`
%c🚀 BAGS LIVE %c- Launching Soon!

%cInterested in joining the team?
Visit bags.fm for more info.

`,
'font-size: 24px; font-weight: bold; color: #8B5CF6;',
'font-size: 18px; color: #EC4899;',
'font-size: 14px; color: #888;'
);
