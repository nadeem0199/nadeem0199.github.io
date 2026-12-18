document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header Backdrop on Scroll
    const mainHeader = document.getElementById('main-header');
    if (mainHeader) {
        const updateHeaderBackdrop = () => {
            if (window.scrollY > 24) {
                mainHeader.classList.add('bg-background/80', 'backdrop-blur-md', 'border-b', 'border-border/50', 'shadow-sm');
            } else {
                mainHeader.classList.remove('bg-background/80', 'backdrop-blur-md', 'border-b', 'border-border/50', 'shadow-sm');
            }
        };
        updateHeaderBackdrop();
        window.addEventListener('scroll', updateHeaderBackdrop, { passive: true });
    }

    // Theme Toggling Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check for saved user preference, if any, on load of the website
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
        htmlElement.classList.add('dark');
        updateToggleIcon(true);
    } else {
        htmlElement.setAttribute('data-theme', 'light');
        htmlElement.classList.remove('dark');
        updateToggleIcon(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            if (newTheme === 'dark') {
                htmlElement.classList.add('dark');
            } else {
                htmlElement.classList.remove('dark');
            }
            localStorage.setItem('theme', newTheme);
            updateToggleIcon(newTheme === 'dark');
        });
    }

    function updateToggleIcon(isDark) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (icon) {
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    }

    // Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        mobileMenu.classList.toggle('translate-x-full');
        document.body.classList.toggle('overflow-hidden');
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Smooth Scroll with Offset for Fixed Header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Active Section Nav Highlighting
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const trackedSections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (navLinks.length && trackedSections.length) {
        const setActiveNav = (id) => {
            navLinks.forEach(link => {
                const isMatch = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('bg-primary', isMatch);
                link.classList.toggle('text-background', isMatch);
                link.classList.toggle('text-gray-600', !isMatch);
                link.classList.toggle('dark:text-gray-300', !isMatch);
            });
        };

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveNav(entry.target.id);
                }
            });
        }, { rootMargin: '-40% 0px -50% 0px' });

        trackedSections.forEach(sec => navObserver.observe(sec));
    }

    // Enhanced Terminal Typing Effect
    const terminalSequence = async () => {
        const type = async (elementId, speed = 50) => {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            const text = element.textContent.trim();
            element.textContent = '';
            element.classList.add('typing-cursor');
            
            for (let i = 0; i < text.length; i++) {
                element.textContent += text.charAt(i);
                // Randomize typing speed for realism
                await new Promise(r => setTimeout(r, Math.random() * speed + 30));
            }
            
            element.classList.remove('typing-cursor');
        };

        const show = (elementId, animate = true) => {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            element.classList.remove('hidden');
            if (animate) {
                element.style.opacity = '0';
                element.style.animation = 'fadeIn 0.5s forwards';
            }
        };

        const wait = (ms) => new Promise(r => setTimeout(r, ms));

        // Start Sequence
        await wait(500);
        
        // Command 1
        await type('typewriter-1');
        await wait(300);
        show('cmd-result-1');
        
        await wait(1000);
        
        // Command 2
        show('cmd-block-2', false); // Show prompt immediately
        await wait(500);
        await type('typewriter-2');
        await wait(300);
        show('cmd-result-2');
        
        await wait(1500);
        
        // Command 3
        show('cmd-block-3', false);
        await wait(500);
        await type('typewriter-3');
        await wait(300);
        show('cmd-result-3');

        await wait(500);
        show('active-line', false);
        show('status-bar');
    };

    // Initialize if elements exist
    if (document.getElementById('typewriter-1')) {
        terminalSequence();
    }

    // Project Screenshot Lightbox (<dialog>)
    const lightbox = document.getElementById('project-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    if (lightbox && lightboxImg && lightboxCaption) {
        document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
            trigger.addEventListener('click', () => {
                lightboxImg.src = trigger.getAttribute('data-lightbox-src');
                lightboxImg.alt = trigger.getAttribute('data-lightbox-alt') || '';
                lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
                lightbox.showModal();
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => lightbox.close());
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.close();
            }
        });
    }

    // Command Palette (⌘K / Ctrl+K)
    const cmdDialog = document.getElementById('command-palette');
    const cmdTrigger = document.getElementById('cmd-k-btn');
    const cmdInput = document.getElementById('command-input');
    const cmdItems = Array.from(document.querySelectorAll('.cmd-item'));

    if (cmdDialog && cmdInput && cmdItems.length) {
        const openCmd = () => {
            cmdInput.value = '';
            cmdItems.forEach(item => item.classList.remove('hidden'));
            cmdDialog.showModal();
            cmdInput.focus();
        };

        const runCmd = (action) => {
            cmdDialog.close();
            if (action.startsWith('scroll:')) {
                const target = document.querySelector(action.slice(7));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            } else if (action.startsWith('link:')) {
                window.location.href = action.slice(5);
            } else if (action === 'theme' && themeToggleBtn) {
                themeToggleBtn.click();
            }
        };

        if (cmdTrigger) {
            cmdTrigger.addEventListener('click', openCmd);
        }

        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (cmdDialog.open) {
                    cmdDialog.close();
                } else {
                    openCmd();
                }
            }
        });

        cmdInput.addEventListener('input', () => {
            const q = cmdInput.value.trim().toLowerCase();
            cmdItems.forEach(item => {
                const match = item.textContent.toLowerCase().includes(q);
                item.classList.toggle('hidden', !match);
            });
        });

        cmdInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const firstVisible = cmdItems.find(item => !item.classList.contains('hidden'));
                if (firstVisible) {
                    e.preventDefault();
                    runCmd(firstVisible.getAttribute('data-cmd'));
                }
            }
        });

        cmdItems.forEach(item => {
            item.addEventListener('click', () => runCmd(item.getAttribute('data-cmd')));
        });

        cmdDialog.addEventListener('click', (e) => {
            if (e.target === cmdDialog) {
                cmdDialog.close();
            }
        });
    }
});
