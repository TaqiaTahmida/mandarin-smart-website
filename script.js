document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach((carousel) => {
        const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
        const prevButton = carousel.querySelector('.carousel-prev');
        const nextButton = carousel.querySelector('.carousel-next');
        const dotsContainer = carousel.querySelector('.carousel-dots');

        if (!dotsContainer || slides.length === 0) {
            return;
        }

        let currentIndex = 0;
        let autoplayTimer = null;
        let pointerStartX = 0;
        let pointerActive = false;

        function buildDots() {
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', `Go to screenshot ${index + 1}`);
                dot.addEventListener('click', () => {
                    setActiveSlide(index);
                    restartAutoplay();
                });
                dotsContainer.appendChild(dot);
            });
        }

        function updateDots() {
            const dots = Array.from(dotsContainer.children);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function setActiveSlide(index) {
            const nextIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => {
                slide.classList.toggle('active', slideIndex === nextIndex);
            });
            currentIndex = nextIndex;
            updateDots();
        }

        function nextSlide() {
            setActiveSlide(currentIndex + 1);
        }

        function prevSlide() {
            setActiveSlide(currentIndex - 1);
        }

        function startAutoplay() {
            stopAutoplay();
            autoplayTimer = window.setInterval(nextSlide, 7000);
        }

        function stopAutoplay() {
            if (autoplayTimer) {
                window.clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        }

        function restartAutoplay() {
            stopAutoplay();
            startAutoplay();
        }

        function onPointerDown(event) {
            pointerActive = true;
            pointerStartX = event.clientX;
        }

        function onPointerMove(event) {
            if (!pointerActive) return;
            const deltaX = event.clientX - pointerStartX;
            if (Math.abs(deltaX) > 60) {
                pointerActive = false;
                if (deltaX < 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
                restartAutoplay();
            }
        }

        function onPointerUp() {
            pointerActive = false;
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                prevSlide();
                restartAutoplay();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                nextSlide();
                restartAutoplay();
            });
        }

        carousel.addEventListener('pointerdown', onPointerDown);
        carousel.addEventListener('pointermove', onPointerMove);
        carousel.addEventListener('pointerup', onPointerUp);
        carousel.addEventListener('pointercancel', onPointerUp);
        carousel.addEventListener('pointerleave', onPointerUp);
        carousel.addEventListener('pointerup', (event) => {
            const button = event.target.closest('.carousel-prev, .carousel-next');
            if (button) {
                event.preventDefault();
            }
        });
        dotsContainer.addEventListener('click', (event) => {
            const dot = event.target.closest('.carousel-dot');
            if (!dot) return;
            const index = Array.from(dotsContainer.children).indexOf(dot);
            if (index !== -1) {
                setActiveSlide(index);
                restartAutoplay();
            }
        });

        buildDots();
        setActiveSlide(0);
        startAutoplay();
    });
});
