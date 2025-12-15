/* =====================================================
   LUMEN - Interactive JavaScript
   Portfolio filtering, form handling, scroll animations
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initPortfolioFilters();
    initScrollAnimations();
    initForms();
    initHeaderScroll();
});

/* ----- Navigation ----- */
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

/* ----- Header Scroll Effect ----- */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

/* ----- Portfolio Filters ----- */
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    let activeServiceFilter = 'all';
    let activeMediaFilter = null;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            const media = btn.dataset.media;
            
            // Handle service filters
            if (filter !== undefined) {
                // Remove active class from service filters
                document.querySelectorAll('.filter-btn[data-filter]').forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                activeServiceFilter = filter;
            }
            
            // Handle media filters
            if (media !== undefined) {
                // Toggle active state for media filters
                if (btn.classList.contains('active')) {
                    btn.classList.remove('active');
                    activeMediaFilter = null;
                } else {
                    document.querySelectorAll('.filter-btn[data-media]').forEach(b => {
                        b.classList.remove('active');
                    });
                    btn.classList.add('active');
                    activeMediaFilter = media;
                }
            }
            
            // Filter items
            filterPortfolio(portfolioItems, activeServiceFilter, activeMediaFilter);
        });
    });
}

function filterPortfolio(items, serviceFilter, mediaFilter) {
    items.forEach((item, index) => {
        const category = item.dataset.category;
        const media = item.dataset.media;
        
        let showByService = serviceFilter === 'all' || category === serviceFilter;
        let showByMedia = !mediaFilter || media === mediaFilter;
        
        if (showByService && showByMedia) {
            item.classList.remove('hidden');
            item.style.animation = `fadeIn 0.4s ease ${index * 0.1}s forwards`;
        } else {
            item.classList.add('hidden');
        }
    });
}

/* ----- Scroll Animations ----- */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
    
    // Also animate section headers when they come into view
    document.querySelectorAll('.section-header, .service-card, .portfolio-item').forEach(el => {
        if (!el.hasAttribute('data-aos')) {
            el.setAttribute('data-aos', 'fade-up');
            observer.observe(el);
        }
    });
}

/* ----- Form Handling ----- */
function initForms() {
    const quoteForm = document.getElementById('quoteForm');
    const contactForm = document.getElementById('contactForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateForm(form)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Envoi en cours...</span>';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Create mailto link with form data
        const isQuoteForm = form.id === 'quoteForm';
        const subject = isQuoteForm 
            ? `Demande de devis - ${data.service || 'Général'}`
            : `Contact - ${data.subject || 'Message'}`;
        
        const body = isQuoteForm
            ? `Nom: ${data.name}\nEmail: ${data.email}\nEntreprise: ${data.company || 'Non spécifié'}\nTéléphone: ${data.phone || 'Non spécifié'}\nService: ${data.service}\n\nMessage:\n${data.message}`
            : `Nom: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`;
        
        // Open mailto
        const mailtoLink = `mailto:edkab@outlook.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoLink;
        
        // Reset form and show success
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        showFormMessage(form, 'success', 'Votre message a été préparé ! Votre client email va s\'ouvrir.');
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            const msg = form.querySelector('.form-success, .form-error');
            if (msg) msg.remove();
        }, 5000);
        
    }, 800);
}

function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#E91E63';
            
            field.addEventListener('input', function resetBorder() {
                field.style.borderColor = '';
                field.removeEventListener('input', resetBorder);
            });
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                field.style.borderColor = '#E91E63';
            }
        }
    });
    
    if (!isValid) {
        showFormMessage(form, 'error', 'Veuillez remplir tous les champs obligatoires.');
    }
    
    return isValid;
}

function showFormMessage(form, type, message) {
    // Remove existing messages
    const existingMsg = form.querySelector('.form-success, .form-error');
    if (existingMsg) existingMsg.remove();
    
    // Create new message
    const msgEl = document.createElement('div');
    msgEl.className = type === 'success' ? 'form-success' : 'form-error';
    msgEl.textContent = message;
    form.appendChild(msgEl);
}

/* ----- Fade In Animation Keyframe (added via JS) ----- */
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
