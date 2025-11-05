
            const titles = document.querySelectorAll('.project h2, .contact h2');
            const cards = document.querySelectorAll('.project-card');
            const form = document.querySelector('form');
            const faders = document.querySelectorAll('.fade-in');

            const appearOptions = {
            threshold: 0.2,
            };
            document.getElementById("year").textContent = new Date().getFullYear();


            const appearOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const elements = entry.target.querySelectorAll('*');
            elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * 100}ms`; // 100ms gap per element
            });

            entry.target.classList.add('show');
            observer.unobserve(entry.target);
            });
            }, appearOptions);

            faders.forEach(fader => {
            appearOnScroll.observe(fader);
            });


            window.addEventListener('scroll', () => {
            titles.forEach(title => {
                const rect = title.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                title.classList.add('show-title');
                }
            });

            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                card.classList.add('show-card');
                }
            });

            const formRect = form.getBoundingClientRect();
            if (formRect.top < window.innerHeight - 100) {
                form.classList.add('show-form');
            }
            });
            
            const menuToggle = document.getElementById("menu-toggle");
            const navLinks = document.getElementById("nav-links");
            let overlay = document.createElement("div");
            overlay.classList.add("overlay");
            document.body.appendChild(overlay);

            // Toggle menu open/close
            menuToggle.addEventListener("click", () => {
                navLinks.classList.toggle("active");
                overlay.classList.toggle("active");
                document.body.classList.toggle("menu-open");

                const icon = menuToggle.querySelector("i");
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            });

            // Close menu when clicking a link
            document.querySelectorAll("nav a").forEach(link => {
                link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                overlay.classList.remove("active");
                document.body.classList.remove("menu-open");

                const icon = menuToggle.querySelector("i");
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
                });
            });

            // Close menu when clicking outside
            overlay.addEventListener("click", () => {
                navLinks.classList.remove("active");
                overlay.classList.remove("active");
                document.body.classList.remove("menu-open");

                const icon = menuToggle.querySelector("i");
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            });
               const navItems = document.querySelectorAll("nav a");
            navItems.forEach(link => {
            link.addEventListener("click", () => {
                navItems.forEach(item => item.classList.remove("active"));
                link.classList.add("active");
                navLinks.classList.remove("active");
                overlay.classList.remove("active");
                document.body.classList.remove("menu-open");

                const icon = menuToggle.querySelector("i");
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            });
            });
            // ===== Active Link on Scroll =====
            const sections = document.querySelectorAll("section");
            window.addEventListener("scroll", () => {
            let current = "";
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute("id");
                }
            });

            navItems.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
                }
            });
            })
