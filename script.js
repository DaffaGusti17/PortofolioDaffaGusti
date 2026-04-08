// Scroll reveal animation
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
});

const lanyardWrapper = document.getElementById('lanyardWrapper');
const lanyardCard = document.getElementById('lanyardCard');
const lanyardGlare = document.getElementById('lanyardGlare');

if (lanyardWrapper && lanyardCard && lanyardGlare) {
  

  lanyardWrapper.addEventListener('mousemove', (e) => {

    const rect = lanyardWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;  
    
    // Menghitung titik tengah container
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const percentX = (x - centerX) / centerX;
    const percentY = (y - centerY) / centerY;
    
    const maxRotate = 20;
    
    // Hitung sudut rotasi
    const rotateX = percentY * maxRotate; 
    const rotateY = percentX * maxRotate * -1; 
    
    lanyardCard.style.transition = 'transform 0.1s ease-out';
    lanyardCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    // Efek Kilauan (Glare)
    lanyardGlare.style.opacity = '1';

    lanyardGlare.style.transform = `translateZ(1px) translate(${percentX * 20}px, ${percentY * 20}px)`;
  });

 
  lanyardWrapper.addEventListener('mouseleave', () => {
    lanyardCard.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    lanyardCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    
    // Sembunyikan kilauan
    lanyardGlare.style.opacity = '0';
  });
}