/* =========================================================
   Portofolio Melvin Lukito – script.js
   ========================================================= */

/* ---------- 1. Tema terang / gelap ---------- */
(function aturTema() {
  const root = document.documentElement;
  const tombol = document.getElementById("themeToggle");

  // Ambil pilihan tema yang tersimpan (jika ada)
  try {
    const tersimpan = localStorage.getItem("tema");
    if (tersimpan === "light" || tersimpan === "dark") {
      root.setAttribute("data-theme", tersimpan);
    }
  } catch (e) { /* penyimpanan tidak tersedia, abaikan */ }

  tombol.addEventListener("click", function () {
    const sekarangGelap =
      root.getAttribute("data-theme") === "dark" ||
      (!root.hasAttribute("data-theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    const baru = sekarangGelap ? "light" : "dark";
    root.setAttribute("data-theme", baru);

    try { localStorage.setItem("tema", baru); } catch (e) { /* abaikan */ }
  });
})();


/* ---------- 2. Menu navigasi di layar kecil ---------- */
(function aturMenu() {
  const tombol = document.getElementById("navToggle");
  const menu = document.getElementById("menu");

  function tutup() {
    menu.classList.remove("is-open");
    tombol.setAttribute("aria-expanded", "false");
  }

  tombol.addEventListener("click", function () {
    const terbuka = menu.classList.toggle("is-open");
    tombol.setAttribute("aria-expanded", String(terbuka));
  });

  // Tutup menu setelah salah satu tautan diklik
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", tutup);
  });
})();


/* ---------- 3. Kode di hero diketik otomatis ---------- */
(function ketikKode() {
  const elemen = document.getElementById("kode");
  const teks = elemen.textContent;

  // Beri warna pada kunci, teks, dan angka
  function warnai(kode) {
    return kode
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"([^"]*)"/g, '<span class="tok-str">"$1"</span>')
      .replace(/^(\s+)(\w+):/gm, '$1<span class="tok-key">$2</span>:')
      .replace(/: (\d+)/g, ': <span class="tok-num">$1</span>');
  }

  const kurangiGerakan = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (kurangiGerakan) {
    elemen.innerHTML = warnai(teks);
    return;
  }

  // Kosongkan, lalu ketik satu per satu
  elemen.textContent = "";
  const kursor = document.createElement("span");
  kursor.className = "cursor";
  kursor.setAttribute("aria-hidden", "true");

  const teksNode = document.createTextNode("");
  elemen.appendChild(teksNode);
  elemen.appendChild(kursor);

  let i = 0;
  function ketik() {
    if (i < teks.length) {
      teksNode.data += teks.charAt(i);
      i++;
      setTimeout(ketik, teks.charAt(i - 1) === "\n" ? 140 : 28);
    } else {
      elemen.innerHTML = warnai(teks);
      elemen.appendChild(kursor);
    }
  }
  setTimeout(ketik, 500);
})();


/* ---------- 4. Saring proyek berdasarkan kategori ---------- */
(function saringProyek() {
  const tombol = document.querySelectorAll(".filter");
  const proyek = document.querySelectorAll(".project");

  tombol.forEach(function (t) {
    t.addEventListener("click", function () {
      const pilihan = t.dataset.filter;

      tombol.forEach(function (b) {
        const aktif = b === t;
        b.classList.toggle("is-active", aktif);
        b.setAttribute("aria-pressed", String(aktif));
      });

      proyek.forEach(function (p) {
        p.hidden = !(pilihan === "semua" || p.dataset.kategori === pilihan);
      });
    });
  });
})();


/* ---------- 5. Formulir kontak (dikirim lewat aplikasi email) ---------- */
(function formKontak() {
  const form = document.getElementById("formKontak");
  const status = document.getElementById("statusForm");

  // GANTI dengan alamat email kamu
  const EMAIL_TUJUAN = "emailkamu@example.com";

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = form.nama.value.trim();
    const pesan = form.pesan.value.trim();

    status.className = "form-status";

    if (!nama || !pesan) {
      status.textContent = "Isi nama dan pesan dulu, lalu kirim lagi.";
      status.classList.add("is-error");
      return;
    }

    const subjek = encodeURIComponent("Pesan dari " + nama + " lewat portofolio");
    const isi = encodeURIComponent(pesan + "\n\n— " + nama);

    window.location.href = "mailto:" + EMAIL_TUJUAN + "?subject=" + subjek + "&body=" + isi;

    status.textContent = "Aplikasi email kamu akan terbuka. Tekan kirim di sana.";
    status.classList.add("is-ok");
  });
})();


/* ---------- 6. Tahun otomatis di footer ---------- */
document.getElementById("tahun").textContent = new Date().getFullYear();