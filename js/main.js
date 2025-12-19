/**
 * GTG Perfumes - Minimal JavaScript
 * Only essential functionality that cannot be achieved with CSS
 */

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initGallery();
  initCartLinks();
  initCounterAnimation();
  initHeaderScroll();
});

/**
 * Product Gallery - Arrow navigation and thumbnail clicks
 */
function initGallery() {
  const mainImage = document.getElementById('mainImage');
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  const dotsContainer = document.getElementById('galleryDots');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  
  if (!mainImage || !thumbnails.length) return;

  const images = Array.from(thumbnails).map(t => t.querySelector('img').src);
  let current = 0;

  // Create dots
  images.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `gallery-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Image ${i + 1}`);
    dot.onclick = () => goTo(i);
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.gallery-dot');

  // Navigate to slide
  const goTo = (index) => {
    current = (index + images.length) % images.length;
    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = images[current];
      mainImage.style.opacity = '1';
    }, 150);
    thumbnails.forEach((t, i) => t.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  // Event listeners
  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));
  thumbnails.forEach((t, i) => t.addEventListener('click', () => goTo(i)));
}

/**
 * Dynamic Cart Links - Updates based on selections
 */
function initCartLinks() {
  const cartBtn = document.getElementById('addToCartBtn');
  if (!cartBtn) return;

  const links = {
    'single-original': 'https://shop.gtgperfumes.com/cart?sub=single&fragrance=original',
    'single-lily': 'https://shop.gtgperfumes.com/cart?sub=single&fragrance=lily',
    'single-rose': 'https://shop.gtgperfumes.com/cart?sub=single&fragrance=rose',
    'double-original': 'https://shop.gtgperfumes.com/cart?sub=double&fragrance=original',
    'double-lily': 'https://shop.gtgperfumes.com/cart?sub=double&fragrance=lily',
    'double-rose': 'https://shop.gtgperfumes.com/cart?sub=double&fragrance=rose',
    'onetime-original': 'https://shop.gtgperfumes.com/cart?sub=onetime&fragrance=original',
    'onetime-lily': 'https://shop.gtgperfumes.com/cart?sub=onetime&fragrance=lily',
    'onetime-rose': 'https://shop.gtgperfumes.com/cart?sub=onetime&fragrance=rose'
  };

  const update = () => {
    const sub = document.querySelector('input[name="subscription"]:checked')?.value || 'single';
    const fragName = sub === 'onetime' ? 'fragrance-onetime' : 'fragrance';
    const frag = document.querySelector(`input[name="${fragName}"]:checked`)?.value || 'original';
    cartBtn.href = links[`${sub}-${frag}`] || '#';
  };

  // Listen to all relevant inputs
  document.querySelectorAll('input[name="subscription"], input[name="fragrance"], input[name="fragrance-onetime"]')
    .forEach(input => input.addEventListener('change', update));
  
  update();
}

/**
 * Counter Animation - Animate numbers when visible
 */
function initCounterAnimation() {
  const section = document.getElementById('statsSection');
  const counters = document.querySelectorAll('.counter');
  
  if (!section || !counters.length) return;

  let animated = false;

  const animate = () => {
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const increment = target / 100;
      let value = 0;
      
      const tick = () => {
        value += increment;
        counter.textContent = Math.min(Math.floor(value), target);
        if (value < target) requestAnimationFrame(tick);
      };
      tick();
    });
  };

  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      animate();
      obs.disconnect();
    }
  }, { threshold: 0.5 }).observe(section);
}

/**
 * Header Scroll Effect - Add background on scroll
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  let ticking = false;
  
  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > 70);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  });
  
  update();
}
