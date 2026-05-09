tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          serif: ['Fraunces', 'Georgia', 'serif'],
          sans: ['Inter', 'system-ui', 'sans-serif']
        },
        colors: {
          cream: '#f7f3ec',
          paper: '#fbf8f3',
          ink: '#1a1814',
          charcoal: '#2a2620',
          mist: '#e8e2d6',
          stone: '#8a8275',
          terracotta: '#c8553d',
          clay: '#b04a36',
          sage: '#8b9d83'
        }
      }
    }
  };

/* ---- next block ---- */

// mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn?.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

  // nav appearance on scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) { nav.classList.remove('nav-light'); nav.classList.add('nav-solid'); }
    else { nav.classList.add('nav-light'); nav.classList.remove('nav-solid'); }
  }, { passive: true });

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }}), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ===== LISTINGS DATA =====
  const listings = [
    { title: '5-Bed Waterfront Duplex', loc: 'Banana Island', type: 'sale', price: '₦1,650,000,000', beds: 5, baths: 6, sqm: 720, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80', tag: 'For Sale' },
    { title: '4-Bed Penthouse · Bourdillon', loc: 'Old Ikoyi', type: 'sale', price: '₦920,000,000', beds: 4, baths: 5, sqm: 480, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', tag: 'For Sale' },
    { title: '3-Bed Garden Maisonette', loc: 'Lekki Phase 1', type: 'lease', price: '₦28,000,000 / year', beds: 3, baths: 4, sqm: 280, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', tag: 'For Lease' },
    { title: 'Marble Suite · Eko Atlantic', loc: 'Eko Atlantic', type: 'shortlet', price: '₦480,000 / night', beds: 2, baths: 2, sqm: 165, img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80', tag: 'Short-Let' },
    { title: '6-Bed Detached · Maitama', loc: 'Maitama, Abuja', type: 'sale', price: '₦1,200,000,000', beds: 6, baths: 7, sqm: 850, img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80', tag: 'For Sale' },
    { title: '2-Bed Loft · Victoria Island', loc: 'Victoria Island', type: 'shortlet', price: '₦310,000 / night', beds: 2, baths: 2, sqm: 140, img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80', tag: 'Short-Let' },
    { title: '3-Bed Apartment · Banana Island', loc: 'Banana Island', type: 'lease', price: '₦42,000,000 / year', beds: 3, baths: 3, sqm: 240, img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80', tag: 'For Lease' },
    { title: '7-Bed Mansion · Asokoro', loc: 'Asokoro, Abuja', type: 'sale', price: '₦2,400,000,000', beds: 7, baths: 8, sqm: 1100, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80', tag: 'For Sale' },
    { title: '4-Bed Townhouse · Lekki', loc: 'Lekki Phase 2', type: 'lease', price: '₦35,000,000 / year', beds: 4, baths: 4, sqm: 320, img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80', tag: 'For Lease' },
  ];

  function listingCard(p) {
    return `
      <article class="listing reveal" data-type="${p.type}">
        <a href="#" class="block">
          <div class="overflow-hidden rounded-sm aspect-[4/3] mb-5 relative">
            <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover" loading="lazy"/>
            <span class="absolute top-4 left-4 bg-cream/95 text-ink text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">${p.tag}</span>
          </div>
          <p class="text-xs uppercase tracking-widest text-stone mb-2">${p.loc}</p>
          <h3 class="font-serif text-2xl leading-tight mb-3">${p.title}</h3>
          <div class="flex items-center justify-between">
            <p class="font-serif text-xl text-ink">${p.price}</p>
            <p class="text-xs text-stone">${p.beds} bd · ${p.baths} ba · ${p.sqm}m²</p>
          </div>
        </a>
      </article>
    `;
  }
  document.getElementById('listingGrid').innerHTML = listings.map(listingCard).join('');
  document.querySelectorAll('.listing.reveal').forEach(el => io.observe(el));

  // filter
  const fbtns = document.querySelectorAll('.filter-btn');
  fbtns.forEach(b => b.addEventListener('click', () => {
    fbtns.forEach(x => { x.classList.remove('filter-active'); x.classList.add('text-stone','border-ink/20'); x.classList.remove('border-ink'); });
    b.classList.add('filter-active','border-ink'); b.classList.remove('text-stone','border-ink/20');
    const f = b.dataset.filter;
    document.querySelectorAll('#listingGrid > [data-type]').forEach(c => {
      c.style.display = (f === 'all' || c.dataset.type === f) ? '' : 'none';
    });
  }));

  // form
  document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.querySelectorAll('input, select, textarea, button').forEach(el => el.disabled = true);
    document.getElementById('inquiryOk').classList.remove('hidden');
  });
