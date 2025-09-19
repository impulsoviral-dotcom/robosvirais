// Método 50K - JavaScript para Interatividade
document.addEventListener('DOMContentLoaded', function() {
    
    // Navegação suave
    function initSmoothScroll() {
        const navLinks = document.querySelectorAll('.nav a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Animações de scroll
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observar elementos para animação
        const animateElements = document.querySelectorAll(
            '.step-section, .tool-card, .robot-card, .price-card, .story-card, .criteria-item, .format-item'
        );
        
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }

    // Header transparente no scroll
    function initHeaderScroll() {
        const header = document.querySelector('.header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.backdropFilter = 'blur(15px)';
                header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }

            lastScrollY = currentScrollY;
        });
    }

    // Efeitos hover nos cards
    function initCardEffects() {
        const cards = document.querySelectorAll(
            '.tool-card, .robot-card, .price-card, .story-card, .format-item, .step, .result-box'
        );

        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
                this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // Contador animado para preços
    function initPriceCounter() {
        const priceElement = document.querySelector('.price');
        if (priceElement) {
            const targetPrice = 1497;
            let currentPrice = 0;
            const increment = targetPrice / 50;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = setInterval(() => {
                            currentPrice += increment;
                            if (currentPrice >= targetPrice) {
                                currentPrice = targetPrice;
                                clearInterval(counter);
                            }
                            priceElement.textContent = `R$ ${Math.floor(currentPrice).toLocaleString('pt-BR')},00`;
                        }, 30);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(priceElement);
        }
    }

    // Tracking de cliques em links externos
    function initLinkTracking() {
        const externalLinks = document.querySelectorAll('a[href^="http"]');
        
        externalLinks.forEach(link => {
            link.addEventListener('click', function() {
                const url = this.href;
                const linkText = this.textContent.trim();
                
                // Analytics tracking (se implementado)
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        event_category: 'external_link',
                        event_label: linkText,
                        value: url
                    });
                }
                
                console.log(`Link clicado: ${linkText} - ${url}`);
            });
        });
    }

    // Lazy loading para imagens (se houver)
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Botão de voltar ao topo
    function initScrollToTop() {
        const scrollButton = document.createElement('button');
        scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollButton.className = 'scroll-to-top';
        scrollButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #3182ce, #2c5282);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(49, 130, 206, 0.3);
            font-size: 18px;
        `;

        document.body.appendChild(scrollButton);

        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollButton.style.opacity = '1';
                scrollButton.style.visibility = 'visible';
            } else {
                scrollButton.style.opacity = '0';
                scrollButton.style.visibility = 'hidden';
            }
        });

        scrollButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        scrollButton.addEventListener('mouseenter', () => {
            scrollButton.style.transform = 'scale(1.1)';
            scrollButton.style.boxShadow = '0 6px 20px rgba(49, 130, 206, 0.4)';
        });

        scrollButton.addEventListener('mouseleave', () => {
            scrollButton.style.transform = 'scale(1)';
            scrollButton.style.boxShadow = '0 4px 15px rgba(49, 130, 206, 0.3)';
        });
    }

    // Menu mobile (se necessário)
    function initMobileMenu() {
        const nav = document.querySelector('.nav');
        const header = document.querySelector('.header .container');
        
        if (window.innerWidth <= 768) {
            const menuButton = document.createElement('button');
            menuButton.innerHTML = '<i class="fas fa-bars"></i>';
            menuButton.className = 'mobile-menu-toggle';
            menuButton.style.cssText = `
                display: block;
                background: none;
                border: none;
                font-size: 1.5rem;
                color: #4a5568;
                cursor: pointer;
                padding: 10px;
            `;

            header.appendChild(menuButton);

            menuButton.addEventListener('click', () => {
                nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = 'white';
                nav.style.flexDirection = 'column';
                nav.style.padding = '20px';
                nav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            });
        }
    }

    // Efeito parallax suave no hero
    function initParallaxEffect() {
        const hero = document.querySelector('.hero');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (hero) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Validação de formulário (se houver)
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const inputs = form.querySelectorAll('input[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.style.borderColor = '#f56565';
                        input.style.boxShadow = '0 0 0 3px rgba(245, 101, 101, 0.1)';
                    } else {
                        input.style.borderColor = '#38b2ac';
                        input.style.boxShadow = '0 0 0 3px rgba(56, 178, 172, 0.1)';
                    }
                });
                
                if (isValid) {
                    // Processar formulário
                    console.log('Formulário válido - enviando...');
                    // Aqui você adicionaria a lógica de envio
                }
            });
        });
    }

    // Tooltip para links importantes
    function initTooltips() {
        const importantLinks = document.querySelectorAll('.external-link, .tool-link, .robot-link');
        
        importantLinks.forEach(link => {
            link.addEventListener('mouseenter', function(e) {
                const tooltip = document.createElement('div');
                tooltip.textContent = 'Clique para acessar a ferramenta';
                tooltip.className = 'tooltip';
                tooltip.style.cssText = `
                    position: absolute;
                    background: #2d3748;
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 0.9rem;
                    z-index: 1001;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                `;
                
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
                tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
                
                setTimeout(() => {
                    tooltip.style.opacity = '1';
                }, 100);
                
                this.addEventListener('mouseleave', () => {
                    tooltip.remove();
                }, { once: true });
            });
        });
    }

    // Inicializar todas as funcionalidades
    function init() {
        initSmoothScroll();
        initScrollAnimations();
        initHeaderScroll();
        initCardEffects();
        initPriceCounter();
        initLinkTracking();
        initLazyLoading();
        initScrollToTop();
        initMobileMenu();
        initParallaxEffect();
        initFormValidation();
        initTooltips();
        
        console.log('Método 50K - Site carregado com sucesso!');
    }

    // Executar inicialização
    init();

    // Redimensionamento da janela
    window.addEventListener('resize', () => {
        // Reajustar elementos se necessário
        if (window.innerWidth > 768) {
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.style.display = 'flex';
                nav.style.position = 'static';
                nav.style.flexDirection = 'row';
                nav.style.background = 'transparent';
                nav.style.padding = '0';
                nav.style.boxShadow = 'none';
            }
        }
    });

    // Performance monitoring
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Site carregado em ${Math.round(loadTime)}ms`);
        
        // Preload de recursos críticos
        const criticalLinks = document.querySelectorAll('a[href^="http"]');
        criticalLinks.forEach(link => {
            const prefetchLink = document.createElement('link');
            prefetchLink.rel = 'prefetch';
            prefetchLink.href = link.href;
            document.head.appendChild(prefetchLink);
        });
    });
});