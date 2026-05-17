WebFont.load({  google: {    families: ["Inter:300,400,500,600,700"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);


{
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "Studio - Mōno™",
  "url": "/studio",
  "inLanguage": "en",
  "description": "About Mōno™ Studio - a strategic digital partner combining brand, product, and performance under one cohesive vision",
  "about": {
    "@type": "Organization",
    "@id": "https://schema.org/#MonoStudio",
    "name": "Mōno™ Studio",
    "description": "Mōno™ Studio believes bold, distinctive design has the power to transform how we connect with the world and each other. We craft brands that perform seamlessly across digital and physical spaces — driven by strategy, shaped through collaboration, and executed with uncompromising precision.",
    "url": "/",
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
    "member": [
      {
        "@type": "Person",
        "name": "Adrian Keller",
        "jobTitle": "Founder",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/699b56654bd3feb657c67580_team-3.jpg"
      },
      {
        "@type": "Person",
        "name": "Luca Moretti",
        "jobTitle": "Lead Product Designer",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/699b566563c738c08a9113d1_team-2.jpg"
      },
      {
        "@type": "Person",
        "name": "Elena Novak",
        "jobTitle": "UI/UX Designer",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/699b5665b188cf1fcb2b1c04_team-4.jpg"
      },
      {
        "@type": "Person",
        "name": "Daniel Hartmann",
        "jobTitle": "Webflow Developer",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/699b56654ab329c4fc22df99_team-1.jpg"
      },
      {
        "@type": "Person",
        "name": "Maya Laurent",
        "jobTitle": "Framer Specialist",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/699b5aa670fbf87891088d21_team-5.jpg"
      }
    ],
    "award": [
      "Awwwards Website of the Day",
      "Awwwards Excellence in Development",
      "The Webby Awards Monthly Web Excellence",
      "The FWA Daily Site Highlight",
      "Lovie Awards Overall Web Experience",
      "CSS Design Awards Special Mention",
      "Awwwards Daily Design Showcase"
    ]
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
