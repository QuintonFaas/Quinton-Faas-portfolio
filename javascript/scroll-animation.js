const scrollObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
};

const handleScrollAnimation = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
};

const scrollObserver = new IntersectionObserver(handleScrollAnimation, scrollObserverOptions);

function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('scroll-animate');
        scrollObserver.observe(section);
    });
    
    const aboutDetails = document.querySelector('.about-details');
    if (aboutDetails) {
        aboutDetails.classList.add('stagger-children');
        scrollObserver.observe(aboutDetails);
    }
    
    const aboutTitle = document.querySelector('.about h2');
    if (aboutTitle) {
        aboutTitle.classList.add('scroll-animate');
        aboutTitle.style.transitionDelay = '0.1s';
        scrollObserver.observe(aboutTitle);
    }

    const aboutParagraphs = document.querySelectorAll('.about-text > p');
    aboutParagraphs.forEach((paragraph, index) => {
        paragraph.classList.add('scroll-animate');
        paragraph.style.transitionDelay = `${0.4 + index * 0.3}s`;
        scrollObserver.observe(paragraph);
    });
    
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.classList.add('scroll-animate-left');
        heroText.classList.add('animated');
        scrollObserver.observe(heroText);
    }
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        if (item.classList.contains('left')) {
            item.classList.add('scroll-animate-left');
        } else {
            item.classList.add('scroll-animate-right');
        }
        scrollObserver.observe(item);
    });
    
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        skillsContainer.classList.add('stagger-children');
        scrollObserver.observe(skillsContainer);
    }
    
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.classList.add('scroll-animate-scale');
        scrollObserver.observe(item);
    });

    const chatbotSection = document.querySelector('.chatbot-section');
    if (chatbotSection) {
        chatbotSection.classList.add('scroll-animate');
        scrollObserver.observe(chatbotSection);
    }
    
    const footer = document.querySelector('footer');
    if (footer) {
        footer.classList.add('scroll-animate');
        scrollObserver.observe(footer);
    }
    
    const detailItems = document.querySelectorAll('.detail-item');
    detailItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
        item.classList.add('scroll-animate');
        scrollObserver.observe(item);
    });
}

const startScrollAnimations = () => {
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startScrollAnimations, { once: true });
} else {
    startScrollAnimations();
}

function refreshScrollAnimations() {
    scrollObserver.disconnect();
    initScrollAnimations();
}
