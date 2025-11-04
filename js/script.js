// ───── Inject header.html into the page ─────
fetch('header.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('header-placeholder').innerHTML = data;

    // ───── Hamburger toggle for dropdown ─────
    const hamburger = document.getElementById("hamburger");
    const navDropdown = document.getElementById("navDropdown");

    if (hamburger && navDropdown) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        navDropdown.classList.toggle("active");
        navDropdown.setAttribute("aria-hidden", navDropdown.classList.contains("active") ? "false" : "true");
      });
    }

    // ───── Close topbar ad section ─────
    const closeAd = document.getElementById("closeAd");
    const adbar = document.getElementById("adbar");

    if (closeAd && adbar) {
      closeAd.addEventListener("click", () => {
        adbar.style.display = "none";
      });
    }
  });

// ───── Inject footer.html into the page ─────
fetch('footer.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('footer-placeholder').innerHTML = data;
  });
  