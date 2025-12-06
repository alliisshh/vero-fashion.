document.addEventListener('DOMContentLoaded', () => {
    });

      const burgers = document.querySelectorAll('.burger');
  burgers.forEach(b => {
    b.addEventListener('click', () => {
      const header = b.closest('.header-inner');
      const nav = header.querySelector('.nav');
      const expanded = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = nav.style.display === 'block' ? '' : 'block';
    });

     const themeButtons = document.querySelectorAll('[id^="themeToggle"]');
  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      document.body.classList.toggle('light');
    });
  });

  const subscribeForm = document.getElementById('subscribeForm');
  if (subscribeForm) {
    const formMsg = document.getElementById('formMsg');
    subscribeForm.addEventListener('submit', (e) => {
         e.preventDefault();
      const name = document.getElementById('subName').value.trim();
      const email = document.getElementById('subEmail').value.trim();
      if (!name || !email) {
        formMsg.textContent = 'Будь ласка, заповніть всі поля.';
        return;
      }
      if (!email.includes('@')) {
        formMsg.textContent = 'Невірний email.';
        return;
      }
       formMsg.textContent = 'Дякуємо! Підписка оформлена.';
      subscribeForm.reset();
    });
  }

   const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const out = document.getElementById('contactMsgOut');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const msg = document.getElementById('contactMsg').value.trim();
      if (!name || !email || !msg) {
        out.textContent = 'Всі поля обовʼязкові.';
        return;
      }
      if (!email.includes('@')) {
        out.textContent = 'Email має містити @.';
        return;
      }
      out.textContent = 'Повідомлення надіслано. Ми звʼяжемося найближчим часом.';
      contactForm.reset();
    });
  }

   document.querySelectorAll('.show-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const full = card.querySelector('.prod-full');
      full.classList.toggle('hide');
      btn.textContent = full.classList.contains('hide') ? 'Показати більше' : 'Показати менше';
    });
  });

  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');

     function filterItems() {
      const activeCat = document.querySelector('.filter-btn.active')?.dataset.cat || 'all';
      const q = searchInput.value.trim().toLowerCase();
      const cards = productsGrid.querySelectorAll('.product-card');
      cards.forEach(card => {
        const title = card.querySelector('.prod-title').textContent.toLowerCase();
        const cat = card.dataset.cat;
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchSearch = !q || title.includes(q);
        card.style.display = (matchCat && matchSearch) ? '' : 'none';
      });
    }

     filterBtns.forEach(b => {
      b.addEventListener('click', () => {
        filterBtns.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        filterItems();
      });
    });


     searchInput.addEventListener('input', filterItems);
  }


  const slideImg = document.getElementById('slideImg');
  if (slideImg) {
    const images = [
      'images/product1.jpg',
      'images/product5.jpg'
       ];
    let idx = 0;
    document.getElementById('prev').addEventListener('click', () => {
      idx = (idx - 1 + images.length) % images.length;
      slideImg.src = images[idx];
    });
    document.getElementById('next').addEventListener('click', () => {
      idx = (idx + 1) % images.length;
      slideImg.src = images[idx];
    });
  }
});

