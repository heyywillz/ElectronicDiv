      document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuBtn.innerHTML = mobileMenu.classList.contains('hidden')
                ? '<i class="fa-solid fa-bars"></i>'
                : '<i class="fa-solid fa-times"></i>';

        });
    }

    // --- Infinite Slider Logic ---
    const sliderWrapper = document.getElementById('slider-wrapper');
    const slides = document.querySelectorAll('.slider-slide');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const dotsContainer = document.getElementById('slider-dots');

    if (sliderWrapper && slides.length > 0 && prevBtn && nextBtn && dotsContainer) {
        
        const totalRealSlides = slides.length;
        let currentIndex = 1; // Start at the first "real" slide
        let isTransitioning = false;

        // Clone first and last slides
        const firstClone = slides[0].cloneNode(true);
        const lastClone = slides[totalRealSlides - 1].cloneNode(true);

        //  Add clones to the wrapper
        sliderWrapper.appendChild(firstClone);
        sliderWrapper.prepend(lastClone);

        // Set initial position without transition
        sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Create dots for real slides
        for (let i = 0; i < totalRealSlides; i++) {
            const dot = document.createElement('span');
            dot.classList.add('h-2', 'w-2', 'bg-white/40', 'rounded-full', 'cursor-pointer', 'transition-all');
            dot.addEventListener('click', () => {
                if (isTransitioning) return;
                goToSlide(i + 1); // Dot index 0 corresponds to slide index 1
            });
            dotsContainer.appendChild(dot);
        }
        const dots = dotsContainer.querySelectorAll('span');

        // Function to update dots
        const updateDots = () => {
            let dotIndex;
            if (currentIndex === 0) { // On last clone
                dotIndex = totalRealSlides - 1;
            } else if (currentIndex === totalRealSlides + 1) { // On first clone
                dotIndex = 0;
            } else {
                dotIndex = currentIndex - 1;
            }

            dots.forEach((dot, index) => {
                if (index === dotIndex) {
                    dot.classList.add('bg-white', 'w-6');
                    dot.classList.remove('bg-white/40');
                } else {
                    dot.classList.add('bg-white/40');
                    dot.classList.remove('bg-white', 'w-6');
                }
            });
        };

        // Function to move to a slide
        const goToSlide = (slideIndex) => {
            if (isTransitioning) return;
            isTransitioning = true;
            
            currentIndex = slideIndex;
            sliderWrapper.classList.add('transition-transform', 'duration-500', 'ease-in-out');
            sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots();
        };

        // Event Listeners for buttons
        prevBtn.addEventListener('click', () => {
            if (isTransitioning) return;
            goToSlide(currentIndex - 1);
        });

        nextBtn.addEventListener('click', () => {
            if (isTransitioning) return;
            goToSlide(currentIndex + 1);
        });

        // Auto-slide functionality
        let autoSlideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000); // Change slide every 5 seconds

        // Reset interval on manual navigation
        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 3000);
        };
        
        [prevBtn, nextBtn, ...dots].forEach(el => {
            el.addEventListener('click', resetAutoSlide);
        });


        // Handle the infinite loop jump
        sliderWrapper.addEventListener('transitionend', () => {
            isTransitioning = false;

            if (currentIndex === 0) { // If on the last clone
                // Silently jump to the real last slide
                sliderWrapper.classList.remove('transition-transform', 'duration-500', 'ease-in-out');
                currentIndex = totalRealSlides;
                sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            } else if (currentIndex === totalRealSlides + 1) { // If on the "first clone"
                // Silently jump to the real first slide
                sliderWrapper.classList.remove('transition-transform', 'duration-500', 'ease-in-out');
                currentIndex = 1;
                sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            }
        });

        // Initialize first dot
        updateDots();
    }
});