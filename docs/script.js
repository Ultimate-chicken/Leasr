document.addEventListener('DOMContentLoaded', function() {
    const initialHeader = document.getElementById('initial-header');
    const mainHeader = document.getElementById('main-header');
    const heroSection = document.getElementById('hero');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.main-header .nav-link');
    const initialNavLinks = document.querySelectorAll('#initial-header .nav-links a');
    const logoLinks = document.querySelectorAll('.logo');
    const indicator = document.querySelector('.main-header .indicator');

    // Ensure all critical elements exist
    if (!initialHeader || !mainHeader || !heroSection) {
        console.error('Critical page elements are missing');
        return;
    }

    // Show/hide headers based on scroll position
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

        if (scrollPosition > heroBottom - 80) {
            initialHeader.style.transform = 'translateY(-100%)';
            mainHeader.style.transform = 'translateY(0)';
        } else {
            initialHeader.style.transform = 'translateY(0)';
            mainHeader.style.transform = 'translateY(-100%)';
        }
    });

    // Highlight active section in main navigation
    function highlightActiveSection() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);

    // Smooth scroll to sections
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

    // Animated text rotation
    const words = ["Wisely", "Easily", "Coolly", "Smart"];
    let currentIndex = 0;
    const animatedText = document.getElementById('animated-text');

    function changeWord() {
        if (animatedText) {
            animatedText.style.opacity = '0';
            setTimeout(() => {
                if (animatedText) {
                    animatedText.textContent = words[currentIndex];
                    animatedText.style.opacity = '1';
                    currentIndex = (currentIndex + 1) % words.length;
                }
            }, 500);
        }
    }

    // Start word animation
    if (animatedText) {
        setInterval(changeWord, 2000);
    }

    // Intersection Observer for active sections (for adding 'active' class)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                document.querySelectorAll('.section.active').forEach(el => el.classList.remove('active'));
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Smooth scroll to the top when the logo is clicked
    logoLinks.forEach(logo => {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Update blue line indicator
    function updateIndicator() {
        let activeSection = null;

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                activeSection = section;
            }
        });

        if (activeSection) {
            const activeLink = document.querySelector(
                `.main-header .nav-link[href="#${activeSection.id}"]`
            );

            if (activeLink) {
                const linkRect = activeLink.getBoundingClientRect();
                const containerRect = document
                    .querySelector('.main-header .container')
                    .getBoundingClientRect();

                indicator.style.left = `${linkRect.left - containerRect.left}px`;
                indicator.style.width = `${linkRect.width}px`;
            }
        }
    }

    window.addEventListener('scroll', updateIndicator);
    setTimeout(updateIndicator, 100);

    // Impact calculator functionality
    const applianceSlider = document.getElementById('applianceCount');
    const durationSlider = document.getElementById('leaseDuration');

    if (applianceSlider && durationSlider) {
        const updateImpact = () => {
            const appliances = parseInt(applianceSlider.value);
            const duration = parseInt(durationSlider.value);

            // Update display values
            document.querySelectorAll('.impact-slider .slider-value')[0].textContent = appliances;
            document.querySelectorAll('.impact-slider .slider-value')[1].textContent = duration;

            // Calculate impact values (simplified formulas)
            const co2Saved = Math.round(appliances * duration * 7.9);
            const wasteReduced = Math.round(appliances * 14);
            const moneySaved = Math.round(appliances * duration * 15.5);

            // Update results
            document.querySelectorAll('.impact-stat h3')[0].textContent = `${co2Saved} kg`;
            document.querySelectorAll('.impact-stat h3')[1].textContent = `${wasteReduced} kg`;
            document.querySelectorAll('.impact-stat h3')[2].textContent = `€${moneySaved}`;
        };

        applianceSlider.addEventListener('input', updateImpact);
        durationSlider.addEventListener('input', updateImpact);

        // Initialize with default values
        updateImpact();
    }
});