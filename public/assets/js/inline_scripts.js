WebFont.load({  google: {    families: ["Inter:300,400,500,600,700"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);


{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Mōno™ Studio by Flowmance",
  "url": "/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://cdn.prod.website-files.com/6985e0b80cd6611da631e928/6985e0b80cd6611da631ebfe_logo-1.webp"
  },
  "description": "We design and build digital experiences through strategy, branding, and technology.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Roc Boronat 112, Floor 3 - Door 2",
    "addressLocality": "Barcelona",
    "postalCode": "08018",
    "addressCountry": "ES"
  },
  "email": "contact@monostudio.io",
  "telephone": "+1-930-046-720",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "info@monostudio.io",
    "contactType": "customer service"
  },
  "areaServed": "Worldwide"
}


{
  "items": [
    {
      "url": "https://www.youtube.com/watch?v=677IU_NErto",
      "originalUrl": "https://www.youtube.com/watch?v=677IU_NErto",
      "width": 940,
      "height": 528,
      "thumbnailUrl": "https://i.ytimg.com/vi/677IU_NErto/hqdefault.jpg",
      "html": "<iframe class=\"embedly-embed\" src=\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F677IU_NErto%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D677IU_NErto&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F677IU_NErto%2Fhqdefault.jpg&type=text%2Fhtml&schema=youtube\" width=\"940\" height=\"528\" scrolling=\"no\" title=\"YouTube embed\" frameborder=\"0\" allow=\"autoplay; fullscreen; encrypted-media; picture-in-picture;\" allowfullscreen=\"true\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}


// Initialize Lenis
const lenis = new Lenis({
  smooth: true,
  lerp: 0.08,
  wheelMultiplier: 1,
  infinite: false,
});

// Drive Lenis via rAF
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis scroll position with GSAP ScrollTrigger so scroll-driven
// animations fire correctly when Lenis intercepts native scroll events.
window.addEventListener("load", function () {
  if (typeof ScrollTrigger !== "undefined") {
    lenis.on("scroll", ScrollTrigger.update);
    ScrollTrigger.refresh();
  }
});



document.addEventListener("DOMContentLoaded", function () {

  let lastScroll = 0;

  const nav = document.querySelector(".menu-bottom");
  const heroes = document.querySelectorAll(".hero-track, .hero.for-inner");

  nav.style.transform = "translateY(150%)";
  nav.style.opacity = "0";

  setTimeout(() => {
    nav.style.opacity = "1";
  }, 50);

  function handleScroll(currentScroll) {
    let heroHeight = 0;
    heroes.forEach(hero => {
      if (hero) heroHeight = Math.max(heroHeight, hero.offsetHeight);
    });

    if (currentScroll <= heroHeight - 80) {
      nav.style.transform = "translateY(150%)";
      lastScroll = currentScroll;
      return;
    }

    if (currentScroll < lastScroll) {
      nav.style.transform = "translateY(0)";
    } else {
      nav.style.transform = "translateY(150%)";
    }

    lastScroll = currentScroll;
  }

  // Use Lenis scroll events (fires even when Lenis intercepts native scroll)
  lenis.on("scroll", ({ scroll }) => handleScroll(scroll));

  // Fallback: also listen to native scroll in case Lenis isn't the active driver
  window.addEventListener("scroll", () => handleScroll(window.pageYOffset), { passive: true });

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
