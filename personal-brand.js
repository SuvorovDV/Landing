gsap.registerPlugin(ScrollTrigger);

// Hero title reveal
gsap.to(".hero__title .line > span", {
  y: "0%",
  duration: 1.2,
  ease: "expo.out",
  stagger: 0.12,
  delay: 0.25,
});

gsap.from(".hero__meta > *", {
  y: -20,
  opacity: 0,
  duration: 0.9,
  ease: "power3.out",
  stagger: 0.1,
  delay: 0.1,
});

gsap.from(".hero__foot > *", {
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  stagger: 0.12,
  delay: 1.0,
});

// Nav scroll state
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
});

// Generic reveal
document.querySelectorAll("[data-reveal]").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
});

// Number counter
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = parseInt(el.dataset.count, 10);
  const obj = { v: 0 };
  gsap.to(obj, {
    v: target,
    duration: 2.4,
    ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 80%" },
    onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("ru-RU"); },
  });
});

// Subtle parallax on hero quote
gsap.to(".hero__quote", {
  y: -40,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

// Courses stagger on hover — subtle pointer follow
document.querySelectorAll(".course").forEach((course) => {
  const arrow = course.querySelector(".course__arrow");
  course.addEventListener("mousemove", (e) => {
    const rect = course.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    gsap.to(arrow, { x: x * 8, duration: 0.4, ease: "power2.out" });
  });
  course.addEventListener("mouseleave", () => {
    gsap.to(arrow, { x: 0, duration: 0.5, ease: "power2.out" });
  });
});
