// Contact details used by the enquiry form.
const WHATSAPP_NUMBER = '17343284396'; // Country code + number, digits only
const CONTACT_EMAIL = 'b2.bhavisha@gmail.com';

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle?.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  sidebar.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) menuToggle.textContent = '☰';
}));

const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
const whatsappBtn = document.getElementById('whatsappBtn');
const smsBtn = document.getElementById('smsBtn');

function getEnquiryFields() {
  const form = new FormData(contactForm);
  return {
    name: String(form.get('name') || '').trim(),
    email: String(form.get('email') || '').trim(),
    message: String(form.get('message') || '').trim(),
  };
}

function buildEnquiryText() {
  const { name, email, message } = getEnquiryFields();
  return encodeURIComponent(
    `Hello! I would like to enquire about henna services.\n\nName: ${name}\nEmail: ${email}\nEvent details:\n${message}`
  );
}

contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const { name, email, message } = getEnquiryFields();
  const subject = encodeURIComponent(`Henna booking enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nEvent details:\n${message}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

whatsappBtn?.addEventListener('click', () => {
  if (!contactForm?.reportValidity()) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildEnquiryText()}`, '_blank', 'noopener,noreferrer');
});

smsBtn?.addEventListener('click', () => {
  if (!contactForm?.reportValidity()) return;
  window.location.href = `sms:+${WHATSAPP_NUMBER}?&body=${buildEnquiryText()}`;
});

const GALLERIES = {
  bridal: {
    kicker: '01 / BRIDAL',
    title: 'Wedding/Bridal Henna',
    items: [
      { src: 'images/bridal/bridal-2876.jpg', alt: 'Full-arm bridal henna design with lotus and lattice patterns', caption: 'Bridal full-arm mehndi' },
      { src: 'images/bridal/bridal-cover.jpg', alt: 'Bridal hands and feet henna design', caption: 'Bridal hands & feet mehndi' },
      { src: 'images/bridal/bridal-hands-palms.jpg', alt: 'Palms-up bridal henna design', caption: 'Bridal palms mehndi' },
      { src: 'images/bridal/bridal-hands-back.jpg', alt: 'Back of bridal hands henna design', caption: 'Back of bridal hands mehndi' },
      { src: 'images/bridal/bridal-feet.jpg', alt: 'Bridal feet henna design', caption: 'Bridal feet mehndi' },
      { src: 'images/bridal/bridal-2881.jpg', alt: 'Traditional full-arm bridal henna design with elephant motifs', caption: 'Traditional bridal arms & palms mehndi' },
      { src: 'images/bridal/bridal-2843.jpg', alt: 'Bridal feet henna design with lotus paisley motif', caption: 'Lotus bridal feet mehndi' },
    ],
  },
  engagement: {
    kicker: '02 / TRADITIONAL',
    title: 'Engagements/Baby Shower Henna',
    items: [
      { src: 'images/engagement/engagement-rose-palms.jpg', alt: 'Rose floral engagement and baby shower henna design', caption: 'Rose floral palms mehndi' },
      { src: 'images/engagement/engagement-3031.jpg', alt: 'Geometric lattice and rose floral henna design', caption: 'Floral & lattice palms mehndi' },
      { src: 'images/engagement/engagement-3057.jpg', alt: 'Traditional lotus and jaali henna design', caption: 'Lotus & jaali mehndi' },
      { src: 'images/engagement/engagement-4431.jpg', alt: 'Lotus mandala back-of-hands henna design', caption: 'Lotus mandala hands mehndi' },
      { src: 'images/engagement/engagement-4436.jpg', alt: 'Peacock and lotus traditional henna design', caption: 'Peacock & lotus mehndi' },
      { src: 'images/engagement/engagement-6110.jpg', alt: 'Baby shower henna design with BABY blocks and baby clothes', caption: 'Baby shower themed mehndi' },
      { src: 'images/engagement/engagement-6001.jpg', alt: 'Celebration henna design with lotus and Home Sweet Home lettering', caption: 'Lotus & Home Sweet Home mehndi' },
      { src: 'images/engagement/engagement-5678.jpg', alt: 'Minimal lotus palm henna design', caption: 'Minimal lotus palms mehndi' },
      { src: 'images/engagement/engagement-4904.jpg', alt: 'Rose floral henna paste design on palms', caption: 'Rose floral paste detail' },
    ],
  },
  party: {
    kicker: '03 / MINIMAL',
    title: 'Party Henna',
    items: [
      { src: 'images/party/party-3903.jpg', alt: 'Symmetrical mandala cuff party henna design on back of hands', caption: 'Mandala cuff & finger rings' },
      { src: 'images/party/party-6003.jpg', alt: 'Minimal modern back-of-hands lotus and geometric henna design', caption: 'Minimal lotus back-of-hands' },
      { src: 'images/party/party-4635.jpg', alt: 'Delicate flower and leaf trail henna on back of hand', caption: 'Floral & leaf trail' },
      { src: 'images/party/party-4647.jpg', alt: 'Floral vine and dotted drape party henna design', caption: 'Floral vine & dotted drape' },
      { src: 'images/party/party-4645.jpg', alt: 'Lotus jhumka chandelier wrist cuff henna design', caption: 'Lotus jhumka cuff' },
      { src: 'images/party/party-4628.jpg', alt: 'Spiral rose trail along the index finger', caption: 'Rose swirl trail' },
      { src: 'images/party/party-4629.jpg', alt: 'Cute elephant motif henna design on hand', caption: 'Cute elephant motif' },
      { src: 'images/party/party-6137.jpg', alt: 'Delicate floral haath-phool vine henna on both hands', caption: 'Floral haath-phool vine' },
      { src: 'images/party/party-6173.jpg', alt: 'Delicate bracelet floral vine henna matching client inspiration', caption: 'Delicate bracelet vine' },
      { src: 'images/party/party-6155.jpg', alt: 'Bhavi applying henna with fresh cones at an event', caption: 'Artist at work' },
      { src: 'images/party/party-6571.jpg', alt: 'Floral swirl party henna on both hands', caption: 'Floral swirl hands mehndi' },
      { src: 'images/party/party-6569.jpg', alt: 'Hibiscus floral swirl party henna matching client reference', caption: 'Hibiscus swirl back-of-hand' },
      { src: 'images/party/party-6181.jpg', alt: 'Scalloped floral mandala cuff and finger rings party henna', caption: 'Scalloped floral cuff & rings' },
    ],
  },
};

const galleryModal = document.getElementById('galleryModal');
const galleryKicker = document.getElementById('galleryModalKicker');
const galleryTitle = document.getElementById('galleryModalTitle');
const galleryClose = document.getElementById('galleryModalClose');
const galleryActiveImg = document.getElementById('galleryActiveImg');
const galleryCaption = document.getElementById('galleryCaption');
const galleryCounter = document.getElementById('galleryCounter');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const galleryThumbs = document.getElementById('galleryThumbs');

let activeItems = [];
let activeSlide = 0;
let lastTrigger = null;

function showSlide(index) {
  if (!activeItems.length) return;
  activeSlide = (index + activeItems.length) % activeItems.length;
  const item = activeItems[activeSlide];
  galleryActiveImg.src = item.src;
  galleryActiveImg.alt = item.alt;
  galleryCaption.textContent = item.caption;
  galleryCounter.textContent = `${activeSlide + 1} / ${activeItems.length}`;
  Array.from(galleryThumbs.children).forEach((btn, i) => btn.classList.toggle('active', i === activeSlide));
}

function openGallery(key, trigger) {
  const gallery = GALLERIES[key];
  if (!gallery || !galleryModal) return;
  lastTrigger = trigger;
  activeItems = gallery.items;
  galleryKicker.textContent = gallery.kicker;
  galleryTitle.textContent = gallery.title;
  galleryThumbs.replaceChildren(
    ...activeItems.map((item, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      btn.appendChild(img);
      btn.addEventListener('click', () => showSlide(i));
      return btn;
    })
  );
  showSlide(0);
  galleryModal.hidden = false;
  document.body.style.overflow = 'hidden';
  galleryClose?.focus();
}

function closeGallery() {
  if (!galleryModal || galleryModal.hidden) return;
  galleryModal.hidden = true;
  document.body.style.overflow = '';
  lastTrigger?.focus();
}

document.querySelectorAll('.gallery-interactive[data-gallery]').forEach(card => {
  const key = card.dataset.gallery;
  card.addEventListener('click', () => openGallery(key, card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openGallery(key, card);
    }
  });
});

galleryClose?.addEventListener('click', closeGallery);
galleryModal?.addEventListener('click', event => {
  if (event.target === galleryModal) closeGallery();
});
galleryPrev?.addEventListener('click', () => showSlide(activeSlide - 1));
galleryNext?.addEventListener('click', () => showSlide(activeSlide + 1));
document.addEventListener('keydown', event => {
  if (!galleryModal || galleryModal.hidden) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
  if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
});
