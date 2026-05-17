WebFont.load({  google: {    families: ["Inter:300,400,500,600,700"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);


{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Fresh Drops - Mōno™ Studio Blog",
  "description": "Crafted by experts - insights on brand design, product development, and digital systems",
  "url": "/blog/blog-1",
  "inLanguage": "en",
  "publisher": {
    "@type": "Organization",
    "name": "Mōno™ Studio",
    "email": "contact@monostudio.io",
    "telephone": "(+1) 930 046 720",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Roc Boronat 112, Floor 3 - Door 2",
      "addressLocality": "Barcelona",
      "postalCode": "08018",
      "addressCountry": "ES"
    }
  },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "BlogPosting",
          "headline": "The power of simplicity in modern real brand design",
          "url": "/post/the-power-of-simplicity-in-modern-brand-design",
          "datePublished": "2023-10-04",
          "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/699386aab830a670dd9dab5d_Sleek%20Container%20Set.webp"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "BlogPosting",
          "headline": "From idea to execution: building products that last",
          "url": "/post/from-idea-to-execution-building-products-that-last",
          "datePublished": "2023-10-01",
          "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/699304088c3cfd859519a0a6_blog-2.webp"
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "BlogPosting",
          "headline": "Why great brands are built on clarity, not complexity",
          "url": "/post/why-great-brands-are-built-on-clarity-not-complexity",
          "datePublished": "2023-10-03",
          "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/699303223c116ac0d6e4b5ba_Futuristic%20Device%20Design%20(2).webp"
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "BlogPosting",
          "headline": "Designing digital systems that scale your business",
          "url": "/post/designing-digital-systems-that-scale-with-your-business",
          "datePublished": "2023-10-04",
          "image": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e935/699303e7f0f43b9a39bc778d_blog-1.webp"
        }
      }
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
