// SHOPNEX Frontend Preview Script
document.addEventListener("DOMContentLoaded", () => {
  console.log("SHOPNEX client initialized");

  const mainNav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const loginBtn = document.getElementById("loginBtn");
  const cartBtn = document.getElementById("cartBtn");
  const shopNowBtn = document.getElementById("shopNowBtn");
  const currentYear = document.getElementById("currentYear");
  const toast = document.getElementById("toast");

  let toastTimer = null;

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  // Mobile navigation toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Active nav link feedback
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      if (mainNav && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Search form feedback
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (!query) {
        showToast("Type a product or brand name to search.");
        searchInput.focus();
        return;
      }
      showToast(`Search preview for "${query}" — full results coming soon.`);
    });
  }

  // Action button preview feedback
  loginBtn?.addEventListener("click", () => {
    showToast("Login page will be connected in an upcoming task.");
  });

  cartBtn?.addEventListener("click", () => {
    showToast("Your SHOPNEX cart is currently empty (0 items).");
  });

  shopNowBtn?.addEventListener("click", () => {
    const categoriesSection = document.getElementById("categories");
    categoriesSection?.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Welcome to SHOPNEX! Product catalog coming soon.");
  });
});
