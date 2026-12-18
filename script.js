(function () {
  "use strict";

  /* ---------------- Language (English by default on every load) ---------------- */

  var ID = {
    "meta.title": "Finance Journal — Catat keuangan, 100% offline",
    "meta.description": "Finance Journal adalah aplikasi keuangan Android yang bekerja penuh di perangkatmu: pemasukan, pengeluaran, anggaran, rencana, laporan PDF. Tanpa internet, tanpa login, tanpa iklan.",
    "meta.ogTitle": "Finance Journal — Semua uangmu. Satu jurnal. Tanpa akun.",
    "meta.ogDesc": "Aplikasi keuangan Android yang 100% offline. Unduh APK gratis, versi 1.2.",
    "skip": "Lewati ke konten",
    "nav.home": "Finance Journal — beranda",
    "nav.brand": "Finance Journal",
    "nav.aria": "Navigasi utama",
    "nav.features": "Fitur",
    "nav.showcase": "Tampilan",
    "nav.privacy": "Privasi",
    "nav.faq": "FAQ",
    "nav.langAria": "Pilih bahasa",
    "download.short": "Unduh APK",
    "download.hero": "Unduh APK",
    "download.free": "gratis",
    "download.cta": "Unduh APK · 1,68 MB",
    "hero.eyebrow": "Aplikasi keuangan Android · 100% offline",
    "hero.title": "Semua uangmu.<br />Satu jurnal.<br /><span class=\"soft\">Tanpa akun.</span>",
    "hero.lead": "Finance Journal mencatat pemasukan, pengeluaran, anggaran, dan rencana dalam satu aplikasi yang bekerja penuh di HP-mu — tanpa internet, tanpa login, tanpa iklan.",
    "hero.screens": "Lihat tampilan",
    "hero.metaAria": "Informasi rilis",
    "hero.metaVersion": "Versi 1.2",
    "hero.metaSize": "1,68 MB",
    "hero.metaAndroid": "Android 8+",
    "hero.metaNoAds": "Tanpa iklan",
    "facts.aria": "Keunggulan singkat",
    "facts.offline": "Bekerja tanpa koneksi internet",
    "facts.accounts": "Akun, login, atau sinkronisasi",
    "facts.icons": "Ikon kategori bawaan yang bergambar",
    "facts.reports": "Laporan bulanan siap diekspor",
    "features.eyebrow": "Fitur",
    "features.title": "Semua yang kamu butuh untuk mengatur uang.",
    "features.lead": "Dari mencatat kopi pagi sampai mengekspor laporan bulanan. Tidak ada fitur yang mengunci datamu di balik langganan.",
    "f1.title": "Catat dalam hitungan detik",
    "f1.desc": "Pilih pengeluaran atau pemasukan, ketik nominal atau pakai kalkulator bawaan, pilih kategori bergambar, dompet, dan tanggal. Simpan.",
    "f1.tag1": "Kalkulator + − × ÷",
    "f1.tag2": "Kategori bergambar",
    "f2.title": "Arus kas yang mudah dibaca",
    "f2.desc": "Lihat pemasukan vs pengeluaran dalam grafik 6 bulan, 7 hari, atau hari ini. Ringkasan anggaran dan transaksi terakhir selalu ada di beranda.",
    "f2.tag1": "Grafik 6 bulan",
    "f2.tag2": "Ringkasan harian",
    "f3.title": "Anggaran yang bicara",
    "f3.desc": "Tetapkan batas per kategori, lalu pantau statusnya: Aman, Mendekati batas, atau Lewat batas — selalu dengan label, bukan warna saja.",
    "f3.tag1": "Per kategori",
    "f3.tag2": "Status jelas",
    "f4.title": "Laporan bulanan siap pakai",
    "f4.desc": "Rincian pemasukan, pengeluaran, arus kas bersih, dan pengeluaran per kategori. Ekspor sebagai PDF atau bagikan langsung dari HP.",
    "f4.tag1": "Ekspor PDF",
    "f4.tag2": "Persentase tepat 100%",
    "f5.title": "Rencanakan sebelum membeli",
    "f5.desc": "Simulasikan harga barang dan lihat estimasi waktu terjangkau dari data 3 bulan terakhir. Lihat juga potensi hemat 30 hari dan sisihkan sesuai kemampuan.",
    "f5.tag1": "Simulasi pembelian",
    "f5.tag2": "Potensi hemat",
    "f6.title": "Semua dompet, satu saldo",
    "f6.desc": "Cash, bank, dan e-wallet dalam satu total gabungan. Transfer antar dompet dicatat sekali dan tidak mengacaukan pemasukan atau pengeluaran.",
    "f6.tag1": "Transfer antar dompet",
    "f6.tag2": "Saldo otomatis",
    "showcase.eyebrow": "Tampilan aplikasi",
    "showcase.title": "Gelap, terang, atau ikut sistem.",
    "showcase.lead": "Semua layar dirancang untuk dibaca cepat. Aplikasi mengikuti tema sistem secara bawaan, dan kamu bisa menggantinya kapan saja di Pengaturan.",
    "showcase.themeAria": "Tema pratinjau",
    "showcase.themeDark": "Gelap",
    "showcase.themeLight": "Terang",
    "showcase.tabsAria": "Pilih layar aplikasi",
    "showcase.prev": "Layar sebelumnya",
    "showcase.next": "Layar berikutnya",
    "chip.home": "Beranda",
    "chip.transactions": "Transaksi",
    "chip.add": "Tambah transaksi",
    "chip.daily": "Harian",
    "chip.budgets": "Anggaran",
    "chip.plans": "Rencana",
    "chip.wallets": "Dompet",
    "chip.transfer": "Transfer",
    "chip.calculator": "Kalkulator",
    "chip.categories": "Kelola kategori",
    "chip.reports": "Laporan",
    "chip.settings": "Pengaturan",
    "privacy.eyebrow": "Privasi sejak baris pertama",
    "privacy.title": "Uangmu bukan data kami.",
    "privacy.lead": "Finance Journal tidak meminta izin INTERNET. Tidak ada akun, server, cloud, atau sinkronisasi. Semua catatan tersimpan di perangkatmu dan tetap bisa dibuka kapan pun — bahkan di pesawat.",
    "privacy.check1": "Tanpa izin INTERNET di manifest",
    "privacy.check2": "Tanpa login, PIN, atau biometrik",
    "privacy.check3": "Tanpa iklan dan tanpa pelacakan",
    "privacy.check4": "Laporan PDF dibuat langsung di perangkat",
    "privacy.cardAria": "Ringkasan privasi",
    "privacy.cardLabel": "Data yang dikirim ke server",
    "privacy.unit": "byte",
    "privacy.row1Label": "Koneksi internet",
    "privacy.row1Value": "Tidak diizinkan",
    "privacy.row2Label": "Penyimpanan",
    "privacy.row2Value": "Lokal di perangkat",
    "privacy.row3Label": "Akun pengguna",
    "privacy.row3Value": "Tidak ada",
    "privacy.row4Label": "Iklan / pelacak",
    "privacy.row4Value": "Tidak ada",
    "cta.eyebrow": "Unduh",
    "cta.title": "Mulai catat hari ini.",
    "cta.lead": "APK rilis 1.2 untuk Android 8 ke atas. Gratis, tanpa daftar, langsung pakai.",
    "cta.step1Title": "Unduh APK",
    "cta.step1Desc": "Simpan file ke perangkat Android-mu.",
    "cta.step2Title": "Pasang aplikasi",
    "cta.step2Desc": "Buka file, lalu izinkan instalasi dari sumber ini bila diminta.",
    "cta.step3Title": "Buat dompet pertama",
    "cta.step3Desc": "Isi saldo awal (opsional), lalu mulai mencatat. Selesai.",
    "faq.eyebrow": "FAQ",
    "faq.title": "Pertanyaan yang sering muncul.",
    "faq.lead": "Belum terjawab? Semua penjelasan ada di dalam aplikasi, dan laporan crash terakhir bisa dibuka dari Pengaturan.",
    "faq.q1": "Apakah Finance Journal gratis?",
    "faq.a1": "Ya. Unduh dan pakai semua fitur tanpa biaya, tanpa akun, dan tanpa iklan.",
    "faq.q2": "Apakah butuh koneksi internet?",
    "faq.a2": "Tidak. Aplikasi tidak meminta izin INTERNET sama sekali. Semua fitur, termasuk laporan PDF, berjalan offline.",
    "faq.q3": "Di mana data saya disimpan?",
    "faq.a3": "Di perangkatmu. Tidak ada server, cloud, atau sinkronisasi. Data tidak ikut terhapus saat aplikasi diperbarui.",
    "faq.q4": "Apakah data hilang jika aplikasi di-uninstall?",
    "faq.a4": "Ya. Karena data hanya tersimpan lokal di perangkat, menghapus aplikasi juga menghapus datanya. Ekspor laporan PDF secara berkala bila kamu perlu arsip.",
    "faq.q5": "Versi Android apa yang didukung?",
    "faq.a5": "Android 8.0 (Oreo) ke atas. Ukuran APK sekitar 1,68 MB.",
    "faq.q6": "Bisakah memasang di atas versi lama?",
    "faq.a6": "Bisa, selama dipasang dari sumber yang sama. Rilis ditandatangani dengan kunci yang sama sejak v0.6 sehingga data lama tetap aman.",
    "faq.q7": "Apakah ada versi iPhone?",
    "faq.a7": "Saat ini Finance Journal tersedia untuk Android.",
    "footer.topAria": "Finance Journal — kembali ke atas",
    "footer.tagline": "Catat harian. 100% offline.",
    "footer.navAria": "Navigasi footer",
    "footer.download": "Unduh",
    "footer.version": "© 2026 Finance Journal · Versi 1.2",
  };

  var ID_HTML = {
    "cta.note": "<strong>Pengguna versi lama:</strong> rilis ditandatangani dengan kunci yang sama sejak v0.6, jadi pembaruan bisa dipasang menimpa versi lama tanpa kehilangan data.",
    "footer.made": "Dibuat oleh Apey · <a href=\"https://paintclub.netlify.app\" target=\"_blank\" rel=\"noopener noreferrer\">paintclub.netlify.app</a>",
  };

  var state = { lang: "en", theme: "dark", index: 0 };

  // Capture the original English markup once so switching EN -> ID -> EN is lossless.
  var textNodes = [];
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    textNodes.push({ el: el, key: el.getAttribute("data-i18n"), en: el.textContent });
  });
  var htmlNodes = [];
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    htmlNodes.push({ el: el, key: el.getAttribute("data-i18n-html"), en: el.innerHTML });
  });
  var contentNodes = [];
  document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
    contentNodes.push({ el: el, key: el.getAttribute("data-i18n-content"), en: el.getAttribute("content") || "" });
  });
  var ariaNodes = [];
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    ariaNodes.push({ el: el, key: el.getAttribute("data-i18n-aria"), en: el.getAttribute("aria-label") || "" });
  });

  function applyStaticLanguage(lang) {
    var dict = lang === "id" ? ID : null;

    textNodes.forEach(function (item) {
      item.el.textContent = dict && typeof dict[item.key] === "string" ? dict[item.key] : item.en;
    });
    htmlNodes.forEach(function (item) {
      if (dict && typeof ID_HTML[item.key] === "string") {
        item.el.innerHTML = ID_HTML[item.key];
      } else if (dict && typeof dict[item.key] === "string") {
        item.el.innerHTML = dict[item.key];
      } else {
        item.el.innerHTML = item.en;
      }
    });
    contentNodes.forEach(function (item) {
      item.el.setAttribute("content", dict && typeof dict[item.key] === "string" ? dict[item.key] : item.en);
    });
    ariaNodes.forEach(function (item) {
      item.el.setAttribute("aria-label", dict && typeof dict[item.key] === "string" ? dict[item.key] : item.en);
    });

    document.documentElement.lang = lang;
  }

  /* ---------------- Showcase gallery ---------------- */

  var SCREENS = [
    {
      en: { name: "Home", desc: "Combined balance, 6-month cash flow, budget summary, and recent transactions on one screen." },
      id: { name: "Beranda", desc: "Saldo gabungan, arus kas 6 bulan, ringkasan anggaran, dan transaksi terakhir dalam satu layar." },
    },
    {
      en: { name: "Transactions", desc: "Search, filter by type and wallet, see a summary, then open details to edit or delete." },
      id: { name: "Transaksi", desc: "Cari, filter per tipe dan dompet, lihat ringkasan, lalu buka detail untuk edit atau hapus." },
    },
    {
      en: { name: "Add transaction", desc: "Illustrated categories, built-in calculator, pick a wallet and date. Done in seconds." },
      id: { name: "Tambah transaksi", desc: "Kategori bergambar, kalkulator bawaan, pilih dompet dan tanggal. Selesai dalam hitungan detik." },
    },
    {
      en: { name: "Daily", desc: "Daily recap with total income, total expenses, and a 7-day trend chart." },
      id: { name: "Harian", desc: "Rekap per hari dengan total masuk, total keluar, dan grafik tren 7 hari." },
    },
    {
      en: { name: "Budgets", desc: "Spending limits per category with Safe, Approaching limit, or Over limit status." },
      id: { name: "Anggaran", desc: "Batas pengeluaran per kategori dengan status Aman, Mendekati batas, atau Lewat batas." },
    },
    {
      en: { name: "Plans", desc: "Purchase simulation and 30-day potential savings calculated from the last 3 months of data." },
      id: { name: "Rencana", desc: "Simulasi pembelian dan potensi hemat 30 hari yang dihitung dari data 3 bulan terakhir." },
    },
    {
      en: { name: "Wallets", desc: "Every wallet in one combined total. Add, edit, and transfer between wallets." },
      id: { name: "Dompet", desc: "Semua dompet dalam satu total gabungan. Tambah, edit, dan transfer antar dompet." },
    },
    {
      en: { name: "Transfer", desc: "Move balances between wallets as one atomic record — not income or an expense." },
      id: { name: "Transfer", desc: "Pindahkan saldo antar dompet sebagai satu catatan atomik — bukan pemasukan atau pengeluaran." },
    },
    {
      en: { name: "Calculator", desc: "Work out amounts right inside the transaction form, then use the result as the amount." },
      id: { name: "Kalkulator", desc: "Hitung nominal langsung di dalam formulir transaksi, lalu jadikan hasilnya sebagai jumlah." },
    },
    {
      en: { name: "Categories", desc: "Built-in and custom categories with icons and colours. Categories in use are archived, not deleted." },
      id: { name: "Kelola kategori", desc: "Kategori bawaan dan kustom dengan ikon serta warna. Kategori yang sudah dipakai diarsipkan, bukan dihapus." },
    },
    {
      en: { name: "Reports", desc: "A receipt-style monthly report with a per-category breakdown, ready to export to PDF or share." },
      id: { name: "Laporan", desc: "Laporan bulanan gaya struk dengan rincian per kategori, siap diekspor ke PDF atau dibagikan." },
    },
    {
      en: { name: "Settings", desc: "System, light, or dark theme, language, currency, and a viewer for the last crash report." },
      id: { name: "Pengaturan", desc: "Tema sistem, terang, atau gelap, bahasa, mata uang, dan penampil laporan crash terakhir." },
    },
  ];

  var chips = Array.prototype.slice.call(document.querySelectorAll(".screen-chips .chip"));
  var themeBtns = Array.prototype.slice.call(document.querySelectorAll(".theme-switch .seg-btn"));
  var langBtns = Array.prototype.slice.call(document.querySelectorAll(".lang-switch .lang-btn"));
  var img = document.getElementById("showcase-img");
  var panel = document.getElementById("showcase-panel");
  var titleEl = document.getElementById("showcase-title");
  var descEl = document.getElementById("showcase-desc");
  var numEl = document.getElementById("showcase-num");
  var kickerEl = document.getElementById("showcase-kicker");

  var swapTimer = null;
  var preloaded = {};

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function screenSrc(chip, theme) {
    return "assets/screens/" + theme + "-" + chip.dataset.screen + "-" + chip.dataset.slug + "@2x.png";
  }

  function preloadAll() {
    chips.forEach(function (chip) {
      ["dark", "light"].forEach(function (theme) {
        var src = screenSrc(chip, theme);
        if (preloaded[src]) return;
        preloaded[src] = true;
        var pre = new Image();
        pre.src = src;
      });
    });
  }

  function render(index, animate) {
    var chip = chips[index];
    var screen = SCREENS[index];
    if (!chip || !screen) return;
    state.index = index;

    var isId = state.lang === "id";
    var copy = screen[state.lang];
    var title = copy.name;
    var desc = copy.desc;
    var themeLabel = isId
      ? (state.theme === "dark" ? "gelap" : "terang")
      : state.theme;
    var src = screenSrc(chip, state.theme);
    var alt = isId
      ? "Layar " + title + " Finance Journal, tema " + themeLabel + ": " + desc
      : title + " screen of Finance Journal, " + themeLabel + " theme: " + desc;

    chips.forEach(function (c, i) {
      var active = i === index;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-selected", active ? "true" : "false");
      c.tabIndex = active ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", chip.id);
    numEl.textContent = pad(index + 1);
    kickerEl.textContent = index === 0 ? (isId ? "Layar utama" : "Main screen") : title;
    titleEl.textContent = title;
    descEl.textContent = desc;

    var apply = function () {
      img.src = src;
      img.alt = alt;
      img.classList.remove("is-swapping");
    };

    window.clearTimeout(swapTimer);

    if (!animate) {
      apply();
      return;
    }

    img.classList.add("is-swapping");
    swapTimer = window.setTimeout(apply, 160);
  }

  function setTheme(theme) {
    if (theme === state.theme) return;
    state.theme = theme;
    themeBtns.forEach(function (btn) {
      var active = btn.dataset.theme === theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render(state.index, true);
  }

  function setLanguage(lang) {
    if (lang !== "id") lang = "en";
    state.lang = lang;
    applyStaticLanguage(lang);
    langBtns.forEach(function (btn) {
      var active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render(state.index, false);
  }

  if (chips.length && img && panel) {
    chips.forEach(function (chip, i) {
      chip.addEventListener("click", function () {
        if (i !== state.index) render(i, true);
      });

      chip.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (i + 1) % chips.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (i - 1 + chips.length) % chips.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = chips.length - 1;
        if (next === null) return;
        event.preventDefault();
        chips[next].focus();
        render(next, true);
      });
    });

    themeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTheme(btn.dataset.theme);
      });
    });

    langBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.dataset.lang);
      });
    });

    var prevBtn = document.getElementById("screen-prev");
    var nextBtn = document.getElementById("screen-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        render((state.index - 1 + chips.length) % chips.length, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        render((state.index + 1) % chips.length, true);
      });
    }

    // English is always the starting language, regardless of any earlier choice.
    setLanguage("en");

    // Warm the cache once the page is idle.
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(preloadAll, { timeout: 2500 });
    } else {
      window.setTimeout(preloadAll, 1200);
    }
  } else {
    setLanguage("en");
  }

  /* ---------------- Reveal on scroll ---------------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Gentle stagger inside card grids.
  document.querySelectorAll(".feature-grid").forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (child, i) {
      child.style.transitionDelay = (i % 3) * 70 + "ms";
    });
  });

  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
