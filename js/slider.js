const images = [
    {
        src: "Assets/MyCertificates/Udemy React Kalatilshchykau .webp",
        altRu: "Сертификат Udemy по React",
        altEn: "Udemy certificate in React",
    },
    {
        src: "Assets/MyCertificates/сертификат_openAI.webp",
        altRu: "Сертификат OpenAI",
        altEn: "OpenAI certificate",
    },
    {
        src: "Assets/MyCertificates/Сертификат itilogia.webp",
        altRu: "Сертификат Itilogia",
        altEn: "Itilogia certificate",
    },
    {
        src: "Assets/MyCertificates/Сертификат_основы_алгоритмов_и_структур_данных.webp",
        altRu: "Сертификат по основам алгоритмов и структур данных",
        altEn: "Certificate in algorithms and data structures fundamentals",
    },
    {
        src: "Assets/MyCertificates/Сертификат_основы_цифровой_граматности.webp",
        altRu: "Сертификат по основам цифровой грамотности",
        altEn: "Certificate in digital literacy fundamentals",
    },
];

const slider = document.querySelector("[data-slider]");
const prevBtn = document.querySelector("[data-btn-prev]");
const nextBtn = document.querySelector("[data-btn-next]");
const pagination = document.querySelector("[data-pagination]");

if (slider && prevBtn && nextBtn && pagination && images.length > 0) {
    let currentIndex = 0;
    let isAnimating = false;
    let transitionCleanup = null;

    const ANIMATION_TIME = 0.5;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePagination = () => {
        const dots = pagination.querySelectorAll(".slider__pagination-dot");

        dots.forEach((dot, index) => {
            const isActive = index === currentIndex;

            dot.classList.toggle("active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    };

    const getSlideWidth = () => {
        return slider.firstElementChild?.offsetWidth || 0;
    };

    const setPosition = () => {
        const slideWidth = getSlideWidth();

        slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
    };

    const normalizeIndex = () => {
        currentIndex = (currentIndex + images.length) % images.length;
    };

    const setupSlides = () => {
        images.forEach((image, index) => {
            const img = document.createElement("img");

            img.classList.add("slider__image");
            img.src = image.src;
            img.alt = image.alt;
            img.dataset.index = index;

            slider.appendChild(img);

            const dot = document.createElement("button");

            dot.type = "button";
            dot.classList.add("slider__pagination-dot");
            dot.dataset.index = index;
            dot.setAttribute(
                "aria-label",
                `Перейти к сертификату ${index + 1}`,
            );

            pagination.appendChild(dot);
        });

        const firstClone = slider.firstElementChild.cloneNode(true);
        const lastClone = slider.lastElementChild.cloneNode(true);

        // Клоны нужны для бесконечной прокрутки, но не для чтения экранным диктором.
        firstClone.setAttribute("aria-hidden", "true");
        firstClone.inert = true;

        lastClone.setAttribute("aria-hidden", "true");
        lastClone.inert = true;

        slider.appendChild(firstClone);
        slider.insertBefore(lastClone, slider.firstElementChild);
    };

    const updateSliderLanguage = (lang) => {
        const slides = slider.querySelectorAll(".slider__image");
        const dots = pagination.querySelectorAll(".slider__pagination-dot");

        slides.forEach((slide) => {
            const index = Number(slide.dataset.index);
            const image = images[index];

            if (image) {
                slide.alt = lang === "ru" ? image.altRu : image.altEn;
            }
        });

        dots.forEach((dot) => {
            const index = Number(dot.dataset.index);

            dot.setAttribute(
                "aria-label",
                lang === "ru"
                    ? `Перейти к сертификату ${index + 1}`
                    : `Go to certificate ${index + 1}`,
            );
        });
    };

    window.updateSliderLanguage = updateSliderLanguage;

    const cancelTransition = () => {
        if (transitionCleanup) {
            transitionCleanup();
            transitionCleanup = null;
        }

        isAnimating = false;
    };

    const finishTransition = () => {
        normalizeIndex();

        slider.style.transition = "none";
        setPosition();
        updatePagination();

        isAnimating = false;
    };

    const moveToSlide = (targetIndex) => {
        if (isAnimating) return;

        isAnimating = true;
        currentIndex = targetIndex;

        updatePagination();

        if (reducedMotion.matches) {
            slider.style.transition = "none";
            setPosition();
            finishTransition();
            return;
        }

        slider.style.transition = `translate ${ANIMATION_TIME}s ease-in-out`;

        let isFinished = false;
        let timeoutId;

        const cleanup = () => {
            clearTimeout(timeoutId);
            slider.removeEventListener("transitionend", handleTransitionEnd);
            slider.removeEventListener(
                "transitioncancel",
                handleTransitionCancel,
            );

            if (transitionCleanup === cleanup) {
                transitionCleanup = null;
            }
        };

        const finish = () => {
            if (isFinished) return;

            isFinished = true;
            cleanup();
            finishTransition();
        };

        const handleTransitionEnd = (event) => {
            if (event.target === slider && event.propertyName === "translate") {
                finish();
            }
        };

        const handleTransitionCancel = (event) => {
            if (event.target === slider && event.propertyName === "translate") {
                finish();
            }
        };

        slider.addEventListener("transitionend", handleTransitionEnd);
        slider.addEventListener("transitioncancel", handleTransitionCancel);

        transitionCleanup = cleanup;

        // Запасной вариант, если браузер не отправит событие завершения.
        timeoutId = setTimeout(finish, ANIMATION_TIME * 1000 + 150);

        setPosition();
    };

    const goToPrevSlide = () => {
        moveToSlide(currentIndex - 1);
    };

    const goToNextSlide = () => {
        moveToSlide(currentIndex + 1);
    };

    prevBtn.addEventListener("click", goToPrevSlide);
    nextBtn.addEventListener("click", goToNextSlide);

    pagination.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const dot = event.target.closest(".slider__pagination-dot");

        if (!dot || isAnimating) return;

        const index = Number(dot.dataset.index);

        if (!Number.isInteger(index) || index < 0 || index >= images.length) {
            return;
        }

        if (index === currentIndex) return;

        moveToSlide(index);
    });

    const handleResize = () => {
        cancelTransition();
        normalizeIndex();

        slider.style.transition = "none";

        updatePagination();
        setPosition();
    };

    setupSlides();
    updatePagination();
    handleResize();

    window.addEventListener("resize", handleResize);
}
