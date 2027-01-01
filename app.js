(() => {
  const ads = Array.isArray(window.ADVERTISEMENTS) ? window.ADVERTISEMENTS : [];
  let currentPage = 0;
  const $ = id => document.getElementById(id);
  const pageEl = $("page");
  const total = ads.length;

  const safe = value => String(value ?? "");
  function render(index, direction = "") {
    if (!ads.length) return;
    currentPage = Math.max(0, Math.min(index, ads.length - 1));
    const ad = ads[currentPage] || {};
    const styleId = String(ad.style || "01-classic-yellow").toLowerCase();
    const validStyle = /^\d{2}-[a-z0-9-]+$/.test(styleId) ? styleId : "01-classic-yellow";
    pageEl.className = "page style-" + validStyle;
    pageEl.classList.remove("turning-next", "turning-prev");
    if (direction) {
      pageEl.classList.add(direction === "next" ? "turning-next" : "turning-prev");
      window.setTimeout(() => pageEl.classList.remove("turning-next", "turning-prev"), 180);
    }

    $("category").textContent = safe(ad.category || "BUSINESS DIRECTORY");
    $("businessName").textContent = safe(ad.businessName || "Business Name");
    $("tagline").textContent = safe(ad.tagline || "LOCAL BUSINESS • QUALITY SERVICE");
    $("description").textContent = safe(ad.description);
    $("services").replaceChildren(...(Array.isArray(ad.services) ? ad.services : []).map(service => {
      const span = document.createElement("span");
      span.className = "service";
      span.textContent = safe(service);
      return span;
    }));
    const phone = safe(ad.phone || "");
    $("phone").textContent = phone || "Add phone number";
    $("phone").href = phone ? "tel:" + phone.replace(/[^\d+]/g, "") : "#";
    $("website").textContent = safe(ad.website);
    $("address").textContent = safe(ad.address);
    $("businessImage").src = safe(ad.image || "");
    $("businessImage").alt = safe(ad.businessName || "Business advertisement");
    $("imageCaption").textContent = safe(ad.imageCaption || "YOUR LOCAL BUSINESS");
    $("adNumber").textContent = "ADVERTISEMENT " + String(currentPage + 1).padStart(4, "0");
    $("footerBusiness").textContent = safe(ad.category || "BUSINESS DIRECTORY").toUpperCase();
    $("pageInput").value = currentPage + 1;
    $("totalPages").textContent = ads.length.toLocaleString();
    $("prevBtn").disabled = currentPage === 0;
    $("nextBtn").disabled = currentPage === ads.length - 1;
    $("progressBar").style.width = ((currentPage + 1) / ads.length * 100) + "%";
    document.title = safe(ad.businessName || "Yellow Pages") + " — Page " + (currentPage + 1);
  }

  $("prevBtn").addEventListener("click", () => render(currentPage - 1, "prev"));
  $("nextBtn").addEventListener("click", () => render(currentPage + 1, "next"));
  function goToPage() {
    const value = Number.parseInt($("pageInput").value, 10);
    if (Number.isFinite(value)) render(value - 1, value - 1 > currentPage ? "next" : "prev");
    else $("pageInput").value = currentPage + 1;
  }
  $("goBtn").addEventListener("click", goToPage);
  $("pageInput").addEventListener("keydown", event => {
    if (event.key === "Enter") goToPage();
  });
  document.addEventListener("keydown", event => {
    if (event.target && ["INPUT", "TEXTAREA"].includes(event.target.tagName)) return;
    if (event.key === "ArrowRight") render(currentPage + 1, "next");
    if (event.key === "ArrowLeft") render(currentPage - 1, "prev");
  });

  const requestedPage = Number.parseInt(new URLSearchParams(window.location.search).get("page") || "1", 10);
  if (!total) {
    $("businessName").textContent = "No advertisements added yet";
    $("description").textContent = "Add an advertisement object to ads.js to create your first page.";
    $("totalPages").textContent = "0";
    $("prevBtn").disabled = $("nextBtn").disabled = true;
  } else {
    render(Number.isFinite(requestedPage) ? requestedPage - 1 : 0);
  }
})();
