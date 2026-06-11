document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  const cards = document.querySelectorAll('.truck-card');
  if (cards.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 150);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach(card => observer.observe(card));
  }

  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you! Your enquiry has been received. We will contact you shortly.');
      form.reset();
    });
  });
});

function renderTruckCards(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof TRUCKS === 'undefined') return;

  el.innerHTML = TRUCKS.map((t, i) => `
    <article class="truck-card" style="transition-delay: ${i * 0.1}s">
      <div class="truck-card-image">
        <span class="truck-number">0${i + 1}</span>
        <img src="${t.image}" alt="${t.name}" loading="lazy">
      </div>
      <div class="truck-card-body">
        <div class="truck-type">${t.type}</div>
        <h3>${t.name}</h3>
        <p>${t.tagline}. ${t.description.slice(0, 100)}...</p>
        <div class="truck-specs">
          ${t.features.slice(0, 3).map(f => `<span class="spec-tag">${f}</span>`).join('')}
        </div>
        <a href="truck.html?id=${t.id}" class="truck-link">Explore Model →</a>
      </div>
    </article>
  `).join('');
}

function initTruckDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const truck = TRUCKS.find(t => t.id === id);
  if (!truck) {
    document.getElementById('truck-detail').innerHTML = '<p>Truck not found. <a href="trucks.html">View all models</a></p>';
    return;
  }

  document.title = `${truck.name} — Titan Motors`;
  document.getElementById('detail-type').textContent = truck.type;
  document.getElementById('detail-name').textContent = truck.name;
  document.getElementById('detail-desc').textContent = truck.description;
  document.getElementById('detail-image').src = truck.image;
  document.getElementById('detail-image').alt = truck.name;
  document.getElementById('detail-specs').innerHTML = truck.specs.map(s =>
    `<div class="detail-spec"><strong>${s.value}</strong><span>${s.label}</span></div>`
  ).join('');
  document.getElementById('detail-features').innerHTML = truck.features.map(f =>
    `<span class="spec-tag">${f}</span>`
  ).join('');
  const field = document.querySelector('input[name="model"]');
  if (field) field.value = truck.name;
}
