WebFont.load({  google: {    families: ["Inter:300,400,500,600,700"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);


{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Selected Works",
  "description": "Helping businesses turn vision into reality. Take a look at our latest projects.",
  "url": "/work/work-1",
  "inLanguage": "en",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Work",
        "item": "/work/work-1"
      }
    ]
  },
  "mainEntity": {
    "@type": "ItemList",
    "numberOfItems": 4,
    "itemListElement": [
      {
        "@type": "CreativeWork",
        "position": 1,
        "name": "Forma Digital",
        "url": "/project/forma-digital",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/698dbee8fd6c8aa49917a928_work-1.webp",
        "copyrightYear": "2026"
      },
      {
        "@type": "CreativeWork",
        "position": 2,
        "name": "Nero Vision",
        "url": "/project/nero-vision",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/698dd12cab147537033e8981_work-4.webp",
        "copyrightYear": "2025"
      },
      {
        "@type": "CreativeWork",
        "position": 3,
        "name": "One Step",
        "url": "/project/one-step",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/698dd1e953f63a4cd45ee43d_work-5.webp",
        "copyrightYear": "2024"
      },
      {
        "@type": "CreativeWork",
        "position": 4,
        "name": "Bold Moves",
        "url": "/project/bold-moves",
        "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/698ddd8e8b2b240aebd27e14_work-8.webp",
        "copyrightYear": "2024"
      }
    ]
  },
  "about": {
    "@type": "Organization",
    "name": "Mōno™ Studio",
    "description": "We design and build digital experiences through strategy, branding, and technology.",
    "url": "/",
    "email": "contact@monostudio.io",
    "telephone": "(+1) 930 046 720",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Roc Boronat 112, Floor 3 - Door 2",
      "addressLocality": "Barcelona",
      "postalCode": "08018",
      "addressCountry": "ES"
    }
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
