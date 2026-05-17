WebFont.load({  google: {    families: ["Inter:300,400,500,600,700"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);


{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact 2 - Mōno™ Studio",
  "url": "/contact/contact-2",
  "inLanguage": "en",
  "description": "Get in touch with Mōno™ Studio. Contact us to discuss your project and let's create great work together.",
  "mainEntity": {
    "@type": "Organization",
    "name": "Mōno™ Studio",
    "email": [
      "contact@monostudio.io",
      "info@monostudio.io"
    ],
    "telephone": "(+1) 930 046 720",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Roc Boronat 112, Floor 3 - Door 2",
      "addressLocality": "Barcelona",
      "postalCode": "08018",
      "addressCountry": "ES"
    },
    "url": "/",
    "slogan": "Crafting visuals. Shaping stories."
  }
}



// Initialize Lenis
const lenis = new Lenis({
  smooth: true,
  lerp: 0.08,
  wheelMultiplier: 1,
  infinite: false,
});

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



document.addEventListener("DOMContentLoaded", function () {

  let lastScroll = window.pageYOffset;

  const nav = document.querySelector(".menu-bottom");
  const heroes = document.querySelectorAll(".hero-track, .hero.for-inner");

  nav.style.transform = "translateY(150%)";
  nav.style.opacity = "0";

  setTimeout(() => {
    nav.style.opacity = "1";
  }, 50);

  window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    // Gjej hero që ekziston në page
    let heroHeight = 0;
    heroes.forEach(hero => {
      if (hero) {
        heroHeight = Math.max(heroHeight, hero.offsetHeight);
      }
    });

    // Brenda ndonjë hero section → hidden
    if (currentScroll <= heroHeight - 80) {
      nav.style.transform = "translateY(150%)";
      lastScroll = currentScroll;
      return;
    }

    // Scroll up → show
    if (currentScroll < lastScroll) {
      nav.style.transform = "translateY(0)";
    }
    // Scroll down → hide
    else {
      nav.style.transform = "translateY(150%)";
    }

    lastScroll = currentScroll;
  });

});



document.addEventListener("DOMContentLoaded", function () {

  const modal = document.querySelector(".modal");
  const closeBtn = document.querySelector(".remove-modal");
  const overlay = document.querySelector(".blur-overlay");

  // Check if modal was already shown
  if (!localStorage.getItem("modalShown")) {
    modal.style.display = "flex"; 
  } else {
    modal.style.display = "none";
  }

  function closeModal() {
    modal.style.display = "none";
    localStorage.setItem("modalShown", "true");
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay) overlay.addEventListener("click", closeModal);

});
