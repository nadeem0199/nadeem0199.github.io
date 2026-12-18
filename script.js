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

    // Interactive Hero Terminal
    const terminalBody = document.getElementById('terminal-body');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const activeLine = document.getElementById('active-line');

    if (terminalBody && terminalOutput && terminalInput && activeLine) {
        const commandHistory = [];
        let historyIndex = -1;

        const escapeHtml = (str) => str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        const profile = {
            name: 'M. Nadeem (Muhammad Nadeem)',
            role: 'Senior Software Engineer & Architect',
            experience: '8+ years (International SaaS & Enterprise)',
            email: 'nadeem0199@gmail.com',
            phone: '+92 321 406 2327',
            linkedin: 'https://linkedin.com/in/nadeem0199',
            github: 'https://github.com/nadeem0199',
            url: 'https://nadeem0199.github.io/',
            resume: 'resume.html',
            meeting: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Project+Discussion&details=Discuss+API+design&add=nadeem0199@gmail.com&conferenceDataVersion=1',
            whatsapp: 'https://wa.me/923214062327'
        };

        const commandNames = [
            'help', 'list', 'whoami', 'name', 'about', 'email', 'phone',
            'whatsapp', 'linkedin', 'github', 'url', 'website', 'meeting',
            'contact', 'projects', 'skills', 'resume', 'cv', 'ls', 'pwd',
            'date', 'echo', 'clear'
        ];

        const commands = {
            help: () => `
                <div class="text-xs text-gray-300 space-y-1">
                    <p class="text-cyan-400 font-semibold">Available commands:</p>
                    <p><span class="text-green-400">whoami</span>, <span class="text-green-400">name</span>, <span class="text-green-400">about</span> &nbsp; Profile &amp; role</p>
                    <p><span class="text-green-400">email</span>, <span class="text-green-400">phone</span>, <span class="text-green-400">whatsapp</span> &nbsp; Direct contact</p>
                    <p><span class="text-green-400">linkedin</span>, <span class="text-green-400">github</span>, <span class="text-green-400">url</span> &nbsp; Links &amp; site</p>
                    <p><span class="text-green-400">meeting</span>, <span class="text-green-400">contact</span> &nbsp; Book call / all channels</p>
                    <p><span class="text-green-400">projects</span>, <span class="text-green-400">skills</span>, <span class="text-green-400">resume</span> &nbsp; Portfolio &amp; CV</p>
                    <p><span class="text-green-400">ls</span>, <span class="text-green-400">pwd</span>, <span class="text-green-400">date</span>, <span class="text-green-400">echo</span>, <span class="text-green-400">clear</span> &nbsp; Basic shell</p>
                </div>`,
            list: () => commands.help(),
            '?': () => commands.help(),
            whoami: () => `<div class="text-xs text-gray-300"><span class="text-white font-semibold">${profile.name}</span><br>${profile.role} (${profile.experience})</div>`,
            name: () => `<div class="text-xs text-gray-300">${profile.name}</div>`,
            about: () => commands.whoami(),
            email: () => `<div class="text-xs text-gray-300">Email: <a href="mailto:${profile.email}" class="text-cyan-400 underline">${profile.email}</a></div>`,
            phone: () => `<div class="text-xs text-gray-300">Phone / WhatsApp: <a href="${profile.whatsapp}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.phone}</a></div>`,
            whatsapp: () => commands.phone(),
            linkedin: () => `<div class="text-xs text-gray-300">LinkedIn: <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.linkedin}</a></div>`,
            github: () => `<div class="text-xs text-gray-300">GitHub: <a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.github}</a></div>`,
            url: () => `<div class="text-xs text-gray-300">Website: <a href="${profile.url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.url}</a><br>Resume: <a href="${profile.resume}" class="text-cyan-400 underline">${profile.resume}</a></div>`,
            website: () => commands.url(),
            meeting: () => `<div class="text-xs text-gray-300">Book a 30 min call: <a href="${profile.meeting}" target="_blank" rel="noopener noreferrer" class="text-green-400 underline">Open Google Calendar</a></div>`,
            contact: () => `
                <div class="text-xs text-gray-300 space-y-1">
                    <p>Email: <a href="mailto:${profile.email}" class="text-cyan-400 underline">${profile.email}</a></p>
                    <p>Phone: <a href="${profile.whatsapp}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.phone}</a></p>
                    <p>LinkedIn: <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.linkedin}</a></p>
                    <p>GitHub: <a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">${profile.github}</a></p>
                    <p>Meeting: <a href="${profile.meeting}" target="_blank" rel="noopener noreferrer" class="text-green-400 underline">Schedule on Google Calendar</a></p>
                </div>`,
            projects: () => `
                <div class="text-xs text-gray-300 space-y-1">
                    <p><span class="text-yellow-400">01</span> Auction Platform (Laravel 13, Inertia.js, Vue.js, Stripe, PayPal)</p>
                    <p><span class="text-yellow-400">02</span> <a href="https://moveflex.nl/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline">Moveflex.nl</a> (Laravel, Google Maps, Real-time)</p>
                    <p><span class="text-yellow-400">03</span> Bol.com Investor Dashboard (Vue.js, Laravel, Selenium)</p>
                    <p><span class="text-yellow-400">04</span> Brincr WMS (CodeIgniter, MySQL, REST APIs)</p>
                    <p><span class="text-yellow-400">05</span> Inbox Storage (Laravel, Vue.js, Booking Engine)</p>
                </div>`,
            skills: () => `
                <div class="text-xs text-gray-300 space-y-1">
                    <p><span class="text-purple-400">Backend:</span> PHP, Laravel 13, CodeIgniter, Python, Node.js</p>
                    <p><span class="text-purple-400">Frontend:</span> Vue.js, Inertia.js, Livewire, Tailwind CSS</p>
                    <p><span class="text-purple-400">Cloud &amp; Data:</span> AWS, Docker, MySQL, Redis, Stripe, PayPal</p>
                </div>`,
            resume: () => `<div class="text-xs text-gray-300">Open CV: <a href="${profile.resume}" class="text-cyan-400 underline">resume.html</a></div>`,
            cv: () => commands.resume(),
            ls: () => `<div class="text-xs text-cyan-400">skills.json &nbsp; projects.md &nbsp; contact.txt &nbsp; resume.html</div>`,
            pwd: () => `<div class="text-xs text-gray-300">/home/nadeem/portfolio</div>`,
            date: () => `<div class="text-xs text-gray-300">${escapeHtml(new Date().toString())}</div>`
        };

        const appendEntry = (cmdText, resultHtml) => {
            const entry = document.createElement('div');
            entry.className = 'flex flex-col gap-1.5';
            entry.innerHTML = `
                <div class="flex items-center gap-2 text-green-400">
                    <span class="text-blue-400">➜</span>
                    <span class="text-cyan-400">~</span>
                    <span>${escapeHtml(cmdText)}</span>
                </div>
                ${resultHtml}
            `;
            terminalOutput.insertBefore(entry, activeLine);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        };

        const clearTerminal = () => {
            Array.from(terminalOutput.children).forEach(child => {
                if (child !== activeLine) {
                    child.remove();
                }
            });
            const notice = document.createElement('div');
            notice.className = 'text-xs text-gray-400';
            notice.innerHTML = 'Terminal cleared. Type <span class="text-cyan-400">help</span> or <span class="text-cyan-400">list</span> to see available commands.';
            terminalOutput.insertBefore(notice, activeLine);
            terminalBody.scrollTop = 0;
        };

        terminalBody.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A') {
                terminalInput.focus();
            }
        });

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const raw = terminalInput.value.trim();
                terminalInput.value = '';
                if (!raw) return;

                commandHistory.push(raw);
                historyIndex = commandHistory.length;

                const lower = raw.toLowerCase();
                if (lower === 'clear' || lower === 'cls') {
                    clearTerminal();
                    return;
                }

                if (lower === 'cat skills.json') {
                    appendEntry(raw, commands.skills());
                    return;
                }

                if (lower.startsWith('echo ')) {
                    appendEntry(raw, `<div class="text-xs text-gray-300">${escapeHtml(raw.slice(5))}</div>`);
                    return;
                }

                const cmdKey = lower.split(/\s+/)[0];
                if (commands[cmdKey]) {
                    appendEntry(raw, commands[cmdKey]());
                } else {
                    appendEntry(raw, `<div class="text-xs text-red-400">Command not found: ${escapeHtml(cmdKey)}. Type <span class="text-cyan-400">help</span> or <span class="text-cyan-400">list</span>.</div>`);
                }
            } else if (e.key === 'ArrowUp') {
                if (historyIndex > 0) {
                    e.preventDefault();
                    historyIndex -= 1;
                    terminalInput.value = commandHistory[historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                if (historyIndex < commandHistory.length - 1) {
                    e.preventDefault();
                    historyIndex += 1;
                    terminalInput.value = commandHistory[historyIndex];
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                }
            } else if (e.key === 'Tab') {
                const current = terminalInput.value.trim().toLowerCase();
                if (current) {
                    const match = commandNames.find(name => name.startsWith(current));
                    if (match) {
                        e.preventDefault();
                        terminalInput.value = match;
                    }
                }
            }
        });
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
