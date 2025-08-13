document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const loginModal = document.getElementById("loginModal");
  const closeModalBtn = document.getElementById("closeModal");
  const getStartedBtn = document.getElementById("getStartedBtn");
  const navLinks = document.querySelectorAll("nav a[href^='#']");

  // Open login modal
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    loginModal.style.display = "flex";
  });

  // Close login modal
  closeModalBtn.addEventListener("click", () => {
    loginModal.style.display = "none";
  });

  // Close modal when clicking outside modal content
  window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = "none";
    }
  });

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Scroll to premium section when "Get Started" clicked
  getStartedBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const premiumSection = document.getElementById("premium");
    if (premiumSection) {
      premiumSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});
