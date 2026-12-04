const quoteSection = document.querySelector('.quote');

if (quoteSection) {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                quoteSection.classList.add('is-visible');
                observer.unobserve(quoteSection);
            }
        },
        {
            threshold: 0.3
        }
    );

    observer.observe(quoteSection);
}