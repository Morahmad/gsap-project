// مطمئن شو که DOM آماده است
window.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const sections = gsap.utils.toArray(".panel");

  gsap.to(sections, {
    yPercent: -100 * (sections.length - 1),
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#container",
      pin: true,
      scrub: 1,
      snap: 1 / (sections.length - 1),
      start: "top top"
    }
  });
});
