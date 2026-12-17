document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.quality-card, .skill-item, .section-card, .achievement-card, .step-card, .vision-quote');

    elements.forEach(function (el) {
        el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(function (el) {
        observer.observe(el);
    });
});