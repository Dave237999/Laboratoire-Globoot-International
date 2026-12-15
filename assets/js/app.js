const CONFIG = {
  whatsappNumber: "213562634431", // Remplacer par ton numéro WhatsApp (indicatif + numéro, sans '+')
  defaultWhatsappText: "Bonjour Laboratoire Globoot international, je souhaite obtenir des informations sur vos services.",
  facebookUrl: "https://web.facebook.com/profile.php?id=61597707110284",
  instagramUrl: "https://www.instagram.com/laboratoire_globoot_inter99/", // Remplacer par le lien exact de ton compte Instagram
  gmailAddress: "globootinter@gmail.com", // Remplacer par ton adresse Gmail
  gmailSubject: "Demande d'information — Laboratoire Globoot international",
  gmailBody: "Bonjour Laboratoire Globoot international, je souhaite obtenir des informations concernant vos services et produits."
};

function getGmailComposeUrl() {
  return (
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(CONFIG.gmailAddress)}` +
    `&su=${encodeURIComponent(CONFIG.gmailSubject)}` +
    `&body=${encodeURIComponent(CONFIG.gmailBody)}`
  );
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Liens sociaux (Footer : WhatsApp, Facebook, Instagram, Gmail)
  document.querySelectorAll('[data-social="whatsapp"]').forEach((el) => {
    el.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.defaultWhatsappText)}`;
  });
  document.querySelectorAll('[data-social="facebook"]').forEach((el) => {
    el.href = CONFIG.facebookUrl;
  });
  document.querySelectorAll('[data-social="instagram"]').forEach((el) => {
    el.href = CONFIG.instagramUrl;
  });
  document.querySelectorAll('[data-social="gmail"]').forEach((el) => {
    el.href = getGmailComposeUrl();
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  // 2. Menu hamburger mobile
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");

      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.add("hidden");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      }
    });
  }

  // 3. Accordéon FAQ
  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector("i");
      const isOpen = content && !content.classList.contains("hidden");

      document.querySelectorAll(".faq-content").forEach((c) => c.classList.add("hidden"));
      document.querySelectorAll(".faq-btn i").forEach((ic) => {
        ic.classList.remove("fa-minus");
        ic.classList.add("fa-plus");
      });

      if (!isOpen && content) {
        content.classList.remove("hidden");
        if (icon) {
          icon.classList.remove("fa-plus");
          icon.classList.add("fa-minus");
        }
      }
    });
  });

  // 4. Formulaire de la modale WhatsApp
  const waForm = document.getElementById("wa-form");
  if (waForm) {
    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("wa-name")?.value.trim() || "";
      const service = document.getElementById("wa-service")?.value || "";
      const details = document.getElementById("wa-message")?.value.trim() || "";

      const text = `Bonjour *Laboratoire Globoot international*,\n\n*Nom :* ${name}\n*Objet :* ${service}\n*Demande :* ${details}`;
      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
      closeWhatsappModal();
    });
  }

  // 5. Démarrage automatique du carrousel Hero (uniquement sur index.html)
  if (document.getElementById("hero-title")) {
    setInterval(() => {
      setHeroSlide((currentSlide + 1) % slides.length);
    }, 6000);
  }
});

// 6. Carrousel Hero
const slides = [
  {
    title: 'Nettoyage, vente des produits monétaires et Prise en Charge des <span class="text-gold-500">Billets de Banque maculés et carbonisés</span>',
    subtitle: "Laboratoire Globoot international vous accompagne avec une solution fiable, professionnelle et confidentielle pour vos billets maculés et carbonisés.",
    image: "./assets/images/billet4.jpeg"
  },
  {
    title: 'Restauration Délicate & <span class="text-gold-500">Traitement Sécurisé</span>',
    subtitle: "Une approche rigoureuse adaptée à chaque situation avec accompagnement direct.",
    image: "./assets/images/billet5.jpg"
  },
  {
    title: 'Évaluation Rapide et <span class="text-gold-500">Confidentialité Absolue</span>',
    subtitle: "Échangez directement avec un conseiller sur WhatsApp pour votre prise en charge.",
    image: "./assets/images/billet6.jpg"
  }
];

let currentSlide = 0;

function setHeroSlide(index) {
  const titleEl = document.getElementById("hero-title");
  const subtitleEl = document.getElementById("hero-subtitle");
  if (!titleEl || !subtitleEl) return;

  currentSlide = index;
  const slide = slides[index];
  titleEl.innerHTML = slide.title;
  subtitleEl.textContent = slide.subtitle;

  const bgImg = document.getElementById("hero-bg-image");
  if (bgImg) {
    bgImg.style.opacity = "0.35";
    setTimeout(() => {
      bgImg.src = slide.image;
      bgImg.style.opacity = "0.95";
    }, 150);
  }

  document.querySelectorAll(".hero-dot").forEach((dot, i) => {
    dot.className = i === index
      ? "hero-dot w-6 h-3 rounded-full bg-gold-500 transition-all cursor-pointer"
      : "hero-dot w-3 h-3 rounded-full bg-white/40 hover:bg-white/70 transition-all cursor-pointer";
  });
}

// 7. Modale WhatsApp & sélection d'un service / produit
function openWhatsappModal() {
  const waModal = document.getElementById("whatsapp-modal");
  if (waModal) waModal.classList.remove("hidden");
}

function closeWhatsappModal() {
  const waModal = document.getElementById("whatsapp-modal");
  if (waModal) waModal.classList.add("hidden");
}

function requestItem(itemName, categoryLabel = "Demande") {
  const select = document.getElementById("wa-service");
  const msg = document.getElementById("wa-message");

  if (select) {
    const match = Array.from(select.options).find((opt) => opt.value === itemName);
    if (match) select.value = itemName;
  }

  if (msg) {
    msg.value = `Bonjour Laboratoire Globoot international, je souhaite des informations concernant (${categoryLabel}) : ${itemName}.`;
  }

  openWhatsappModal();
}

// 8. Lightbox Galerie
function openLightbox(type, src, caption) {
  const lb = document.getElementById("lightbox");
  const body = document.getElementById("lightbox-body");
  const captionEl = document.getElementById("lightbox-caption");
  if (!lb || !body) return;

  if (captionEl) captionEl.textContent = caption;
  body.innerHTML = type === "youtube"
    ? `<iframe class="w-full aspect-video" src="${src}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
    : `<img src="${src}" alt="${caption}" class="max-h-[75vh] w-auto object-contain" />`;
  lb.classList.remove("hidden");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  const body = document.getElementById("lightbox-body");
  if (lb) lb.classList.add("hidden");
  if (body) body.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(
    document.querySelectorAll("main section:not(:first-of-type), main article, .gallery-card, #faq details")
  ).filter((el) => !el.parentElement?.closest(".scroll-item"));

  if (!items.length) return;

  items.forEach((el) => el.classList.add("scroll-item"));

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-shown"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-shown");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));

  const checkVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    items.forEach((el) => {
      if (el.classList.contains("is-shown")) return;
      if (el.getBoundingClientRect().top < vh * 0.92) {
        el.classList.add("is-shown");
        observer.unobserve(el);
      }
    });
  };

  checkVisible();
  window.addEventListener("scroll", checkVisible, { passive: true });
});