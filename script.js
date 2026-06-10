// 1. Logika Mobile Hamburger Menu
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('nav ul');
const menuIcon = mobileMenu.querySelector('i');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Ganti icon dari garis tiga (bars) ke silang (times)
    if(navMenu.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

// 2. Smooth Scrolling & Auto-Close Mobile Menu
document.querySelectorAll('nav ul a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Tutup menu otomatis kalau link diklik (khusus mobile)
        navMenu.classList.remove('active');
        menuIcon.classList.replace('fa-times', 'fa-bars');

        // Scroll mulus ke section tujuan
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 3. Scroll Animation (Fade In) pakai Intersection Observer
// Biar elemen muncul perlahan pas layar di-scroll ke bawah
const observerOptions = {
    threshold: 0.1, // Trigger pas 10% elemen kelihatan
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Biar animasinya cuma jalan sekali
        }
    });
}, observerOptions);

// Pilih elemen yang mau dianimasiin
const elementsToAnimate = document.querySelectorAll('.project-card, .skill-category, .hero-content, section h2');

// Tambahin class 'hidden' ke semua elemen target sebelum di-observe
elementsToAnimate.forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});