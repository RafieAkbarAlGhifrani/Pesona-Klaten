// PESONA KLATEN - JAVASCRIPT
// Menu mobile, filter wisata, pencarian, modal, tombol simpan, dan animasi.

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Buka/tutup navigasi pada layar kecil.
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Filter kartu destinasi berdasarkan kategori.
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyState = document.getElementById("emptyState");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    let visibleCount = 0;

    destinationCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const shouldShow = selected === "semua" || categories.includes(selected);
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });

    emptyState.hidden = visibleCount !== 0;
  });
});

// Tombol hati untuk menyimpan destinasi (status hanya tersimpan selama halaman terbuka).
document.querySelectorAll(".save-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.textContent = saved ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(saved));
  });
});

// Modal detail destinasi.
const modal = document.getElementById("detailModal");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.getElementById("modalLocation");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");
const modalDone = document.getElementById("modalDone");

function openModal(title, location, description) {
  modalTitle.textContent = title;
  modalLocation.textContent = "⌖ " + location;
  modalDescription.textContent = description;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".detail-btn").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.title, button.dataset.location, button.dataset.description);
  });
});

modalClose.addEventListener("click", closeModal);
modalDone.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Pencarian sederhana: mencocokkan kata dengan nama destinasi dan bagian website.
const searchForm = document.getElementById("contactSearch");
const searchInput = document.getElementById("siteSearch");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const keyword = searchInput.value.trim().toLowerCase();

  if (!keyword) {
    searchMessage.textContent = "Masukkan kata kunci terlebih dahulu.";
    searchInput.focus();
    return;
  }

  const matches = [...destinationCards].filter((card) =>
    (card.dataset.name + " " + card.textContent).toLowerCase().includes(keyword)
  );

  if (matches.length > 0) {
    filterButtons.forEach((button) => button.classList.remove("active"));
    document.querySelector('[data-filter="semua"]').classList.add("active");
    destinationCards.forEach((card) => { card.hidden = !matches.includes(card); });
    emptyState.hidden = true;
    searchMessage.textContent = `Ditemukan ${matches.length} destinasi yang sesuai. Lihat hasilnya pada bagian wisata.`;
    document.getElementById("wisata").scrollIntoView({ behavior: "smooth" });
  } else {
    const sections = [
      { words: ["budaya", "tradisi", "seni"], id: "budaya", label: "Budaya Klaten" },
      { words: ["potensi", "pertanian", "umkm", "industri"], id: "potensi", label: "Potensi Daerah" },
      { words: ["kuliner", "makanan", "sop"], id: "kuliner", label: "Kuliner" },
      { words: ["tentang", "sejarah", "profil"], id: "tentang", label: "Tentang Klaten" }
    ];
    const sectionMatch = sections.find((section) => section.words.some((word) => keyword.includes(word)));
    if (sectionMatch) {
      searchMessage.textContent = `Mengarahkan ke bagian ${sectionMatch.label}.`;
      document.getElementById(sectionMatch.id).scrollIntoView({ behavior: "smooth" });
    } else {
      searchMessage.textContent = "Belum ada hasil yang cocok. Coba kata kunci: wisata, budaya, potensi, atau kuliner.";
    }
  }
});

// Tombol kembali ke atas.
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 450);
});
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animasi elemen saat masuk ke layar.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Menandai menu aktif sesuai bagian yang sedang terlihat.
const observedSections = document.querySelectorAll("main section[id], main section:not([id])");
const navLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    if (!id) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

observedSections.forEach((section) => {
  if (section.id) sectionObserver.observe(section);
});
