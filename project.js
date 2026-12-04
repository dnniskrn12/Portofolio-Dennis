(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  const REPO = "https://github.com/dnniskrn12";
  const NAME = "Dennis Ma'rifatul Kurnia";

  /* =========================================================
     DATA PROYEK
     ========================================================= */

  const PROJECTS = [
    {
      slug: "deteksi-kantuk",
      demo: "",
      repo: "https://awake-lens.vercel.app/dashboard",
      images: [
        "images/projects/awakelens-1.png",
        "images/projects/awakelens-2.png",
        "images/projects/awakelens-3.png",
        "images/projects/awakelens-4.png",
        "images/projects/awakelens-5.png",
        "images/projects/awakelens-6.png",
      ],
      fit: "contain",
      title: "AwakeLens (Sistem Deteksi Kantuk Real-Time)",
      role: "AI & Computer Vision Developer",
      period: "Januari 2026 - Juni 2026",
      team: "Solo Project",
      icon: "fa-eye",
      color: "#474af0",
      cats: ["AI & CV", "Web"],
      summary:
        "Memantau tingkat kesadaran mahasiswa di kelas secara real-time dengan YOLOv8, ditampilkan lewat antarmuka web.",
      points: [
        "Mengembangkan sistem monitoring tingkat kesadaran (alertness level) mahasiswa secara real-time di lingkungan kelas menggunakan YOLOv8.",
        "Merancang dan melatih model deteksi objek untuk mengklasifikasikan status visual mahasiswa dari tingkat keterbukaan mata dan aktivitas menguap.",
        "Mengintegrasikan model Deep Learning ke fase deployment dan menghubungkannya dengan antarmuka web untuk menyajikan data analitik yang responsif.",
      ],
      stack: [
        "Python",
        "YOLOv8",
        "Computer Vision",
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },

    {
      slug: "sekawan",
      demo: "",
      repo: REPO,
      images: [
        "images/projects/sekawan-1.png",
        "images/projects/sekawan-2.png",
        "images/projects/sekawan-3.png",
        "images/projects/sekawan-4.png",
        "images/projects/sekawan-5.png",
        "images/projects/sekawan-6.png",
        "images/projects/sekawan-7.png",
      ],
      fit: "contain",
      title: "SEKAWAN (Sistem Kepegawaian Non-ASN)",
      role: "Full-stack Developer",
      period: "Agustus 2025 - September 2025",
      team: "Team Project (3 members)",
      icon: "fa-building-columns",
      color: "#0f766e",
      cats: ["Web"],
      summary:
        "Sistem informasi Diskominfo Kota Kediri untuk data pegawai, magang, SK kerja, dan sertifikat magang.",
      points: [
        "Bekerja dalam tim 3 orang untuk merancang dan membangun sistem informasi web yang mengelola data pegawai, data magang, SK kerja, SK magang, dan sertifikat magang.",
        "Mengimplementasikan fitur CRUD lengkap, autentikasi multi-role (Admin, Super Admin, Pimpinan), dan dashboard interaktif dengan Blade & Tailwind CSS.",
        "Bertanggung jawab atas desain database, logika back-end, dan integrasi ke tampilan front-end.",
      ],
      stack: ["Laravel", "Tailwind CSS", "MySQL", "Blade"],
    },

    {
      slug: "padangscan",
      demo: "",
      repo: REPO,
      images: [
        "images/projects/padangscan-1.png",
        "images/projects/padangscan-2.png",
        "images/projects/padangscan-3.png",
        "images/projects/padangscan-4.png",
        "images/projects/padangscan-5.png",
        "images/projects/padangscan-6.png",
        "images/projects/padangscan-7.png",
        "images/projects/padangscan-8.png",
      ],
      fit: "cover",
      title: "PadangScan (Absensi dan Penggajian QR Code)",
      role: "Project Manager, Front-End Developer & UI/UX Designer",
      period: "September 2024 - Desember 2024",
      team: "Team Project (4 members)",
      icon: "fa-qrcode",
      color: "#be123c",
      cats: ["Web", "UI/UX"],
      summary:
        "Sistem absensi dan penggajian karyawan berbasis QR Code untuk UMKM rumah makan Padang.",
      points: [
        "Mengembangkan sistem absensi dan penggajian karyawan berbasis QR Code untuk UMKM rumah makan Padang, bersama tim 4 orang.",
        "Memimpin tim, mengelola jadwal proyek, dan menyelesaikan proyek dengan kepatuhan 100% terhadap tenggat.",
        "Merancang struktur data untuk perhitungan gaji dan laporan kehadiran karyawan.",
        "Membuat halaman web responsif dengan HTML, CSS, dan JavaScript, serta membantu pemrograman logika front-end.",
      ],
      stack: ["PHP", "HTML", "CSS", "JavaScript", "Figma"],
    },

    {
      slug: "weather",
      demo: "https://www.figma.com/proto/0j0CBkxgGdebKxeZlj0y3T/Weather-App?node-id=1022-719&p=f&t=4di7YVsV6qLc5Oaz-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",

      images: [
        "images/projects/weatherapp-1.png",
        "images/projects/weatherapp-2.png",
      ],
      fit: "contain",
      title: "Weather (Aplikasi Perkiraan Cuaca)",
      role: "UX Designer",
      period: "Maret 2025 - Juni 2025",
      team: "Team Project (4 Memebers)",
      icon: "fa-cloud-sun",
      color: "#0284c7",
      cats: ["Mobile", "UI/UX"],
      summary:
        "Prototipe aplikasi cuaca mobile di Figma dengan visualisasi data real-time dan desain minimalis.",
      points: [
        "Merancang prototipe aplikasi cuaca di Figma dengan fokus pada visualisasi data cuaca real-time dan desain minimalis, bersama tim 10 orang.",
        "Membuat wireframe dan alur pengguna untuk fitur prakiraan harian dan mingguan. Saat ini proyek berada di tahap pengujian pengguna.",
        "Berkolaborasi dengan tim pengembang agar desain siap diimplementasikan pada tahap berikutnya.",
      ],
      stack: ["Figma", "Wireframe", "Usability Testing"],
    },

    {
      slug: "my-notes",
      demo: "",
      repo: REPO,
      images: [
        "images/projects/my-notes-1.jpg",
        "images/projects/my-notes-2.jpg",
        "images/projects/my-notes-3.jpg",
      ],
      fit: "contain",
      title: "My Notes (Aplikasi Catatan Harian)",
      role: "UX Designer & Flutter Developer",
      period: "Mei 2025",
      team: "Team Project (2 members)",
      icon: "fa-note-sticky",
      color: "#b45309",
      cats: ["Mobile", "UI/UX"],
      summary:
        "Aplikasi catatan harian berbasis Flutter dengan tema gelap dan terang.",
      points: [
        "Mengembangkan aplikasi catatan harian berbasis Flutter bersama tim 2 orang.",
        "Merancang antarmuka di Figma dengan alur navigasi yang intuitif serta tema gelap/terang untuk pengalaman pengguna yang fleksibel.",
        "Membangun fitur tambah, edit, dan hapus catatan, mengoptimalkan UI responsif, dan memperbaiki bug rendering.",
      ],
      stack: ["Flutter", "Dart", "Figma"],
    },

    {
      slug: "to-do-list",
      demo: "https://www.figma.com/proto/gOlXvTAijLQvxuWbCFXUDT/To-do-List-App?node-id=1-289&t=mye1981ufqxgpgQX-1",
      repo: REPO,
      images: [
        "images/projects/todolist-1.png",
        "images/projects/todolist-2.png",
      ],
      fit: "contain",
      title: "To Do List (Aplikasi Manajemen Tugas)",
      role: "UX Designer",
      period: "April 2025",
      team: "Team Project (10 members)",
      icon: "fa-list-check",
      color: "#7c3aed",
      cats: ["Mobile", "UI/UX"],
      summary:
        "Aplikasi manajemen tugas berbasis Flutter dengan fitur prioritas dan pengingat.",
      points: [
        "Bersama tim 10 orang mengembangkan aplikasi manajemen tugas berbasis Flutter.",
        "Membuat wireframe dan prototipe di Figma dengan dukungan fitur prioritas dan pengingat.",
        "Merancang alur pengguna yang mendukung 50+ tugas harian, meningkatkan efisiensi pengelolaan tugas dalam simulasi.",
      ],
      stack: ["Flutter", "Figma", "Prototyping"],
    },

    {
      slug: "sipena",
      demo: "",
      repo: REPO,
      images: [
        "images/projects/sipena-1.png",
        "images/projects/sipena-2.png",
        "images/projects/sipena-3.png",
        "images/projects/sipena-4.png",
        "images/projects/sipena-5.png",
        "images/projects/sipena-.png",
        "images/projects/sipena-6.png",
        "images/projects/sipena-7.png"
      ],
      fit: "contain",
      title: "SIPENA (Sistem Informasi Perpustakaan Nusantara)",
      role: "Programmer",
      period: "2024",
      team: "Team Project (4 members)",
      icon: "fa-book-open",
      color: "#2563eb",
      cats: ["Web", "Development"],
      summary:
        "Sistem informasi perpustakaan berbasis web untuk membantu pengelolaan data buku dan transaksi perpustakaan.",
      points: [
        "Bersama tim 4 orang mengembangkan Sistem Informasi Perpustakaan berbasis web menggunakan PHP Native dan MySQL.",
        "Mengembangkan fitur pengelolaan data buku, anggota perpustakaan, serta pencatatan peminjaman dan pengembalian.",
        "Menerapkan metode Waterfall sebagai pendekatan dalam proses pengembangan sistem.",
      ],
      stack: ["PHP Native", "MySQL", "HTML", "CSS", "JavaScript"],
    },

    {
      slug: "rumah-laundry",
      demo: "",
      repo: REPO,
      images: [
        "images/projects/laundry-1.png",
        "images/projects/laundry-2.png",
        "images/projects/laundry-3.png",
      ],
      fit: "contain",
      title: "Mak Sup Laundry (Website Rekap Order Jasa Laundry)",
      role: "Programmer",
      period: "2024",
      team: "Team Project (8 members)",
      icon: "fa-shirt",
      color: "#0d9488",
      cats: ["Web", "Development"],
      summary:
        "Website untuk membantu pencatatan pesanan, pengelolaan transaksi, dan rekapitulasi operasional jasa laundry.",
      points: [
        "Bersama tim 8 orang mengembangkan Website Rekap Order Jasa Laundry menggunakan PHP Native dan MySQL.",
        "Mengembangkan fitur pencatatan pesanan dan pengelolaan data transaksi laundry.",
        "Membantu proses rekapitulasi pesanan dan transaksi untuk mempermudah pengelolaan operasional laundry.",
      ],
      stack: ["PHP Native", "MySQL", "HTML", "CSS", "JavaScript"],
    },
  ];

  /* =========================================================
     HELPER
     ========================================================= */

  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const link = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

  /* =========================================================
     RENDER HALAMAN DETAIL
     ========================================================= */

  const mount = $("#detail");
  const slug = new URLSearchParams(location.search).get("p");
  const i = PROJECTS.findIndex((p) => p.slug === slug);

  function renderMissing() {
    document.title = `Proyek tidak ditemukan | ${NAME}`;

    mount.innerHTML = `
      <section class="pd-missing container">
        <i class="fa-regular fa-folder-open"></i>
        <h1>Proyek tidak ditemukan</h1>
        <p>Tautan ini tidak cocok dengan proyek mana pun. Pilih salah satu dari daftar proyek.</p>
        <a class="btn btn-primary" href="index.html#projects">
          <i class="fa-solid fa-arrow-left"></i>
          Kembali ke proyek
        </a>
      </section>
    `;
  }

  function neighbour(p, dir) {
    const label = dir === "prev" ? "Sebelumnya" : "Berikutnya";
    const arrow = dir === "prev" ? "fa-arrow-left" : "fa-arrow-right";

    return `
      <a class="card glow pd-nav-card ${dir}"
         href="${link(p)}"
         style="--c1:${p.color}"
         data-cursor="${label}">

        <span class="pd-nav-icon">
          <i class="fa-solid ${p.icon}"></i>
        </span>

        <span class="pd-nav-text">
          <small>${label}</small>
          <strong>${esc(p.title)}</strong>
        </span>

        <i class="fa-solid ${arrow} pd-nav-arrow"></i>
      </a>
    `;
  }

  const arrowBtn = (dir) => `
    <button type="button"
            class="pd-arrow ${dir}"
            aria-label="Foto ${dir === "prev" ? "sebelumnya" : "berikutnya"}">

      <i class="fa-solid fa-chevron-${dir === "prev" ? "left" : "right"}"></i>
    </button>
  `;

  function render(p) {
    document.title = `${p.title} | ${NAME}`;

    const metaDesc = $('meta[name="description"]');

    if (metaDesc) {
      metaDesc.setAttribute("content", p.summary);
    }

    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];

    const facts = [
      ["Peran", p.role],
      ["Periode", p.period],
      p.team ? ["Jenis", p.team] : null,
      p.status ? ["Status", p.status] : null,
      // ['Kategori', p.cats.join(', ')]
    ].filter(Boolean);

    const demoBtn = p.demo
      ? `
        <a class="btn btn-light"
           href="${esc(p.demo)}"
           target="_blank"
           rel="noopener">

          <i class="fa-solid fa-play"></i>
          Demo
        </a>
      `
      : `
        <span class="btn btn-light is-disabled"
              role="link"
              aria-disabled="true"
              title="Demo belum tersedia">

          <i class="fa-solid fa-play"></i>
          Demo segera hadir
        </span>
      `;

    mount.innerHTML = `
      <section class="pd-hero" style="--c1:${p.color}">
        <div class="container">

          <nav class="pd-crumbs pd-anim"
               style="--d:0ms"
               aria-label="Jejak halaman">

            <a href="index.html#projects">Proyek</a>
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">${esc(p.cats[0])}</span>
          </nav>

          <p class="pd-role pd-anim" style="--d:80ms">
            ${esc(p.role)}
          </p>

          <h1 class="pd-anim" style="--d:160ms">
            ${esc(p.title)}
          </h1>

          <p class="pd-sum pd-anim" style="--d:240ms">
            ${esc(p.summary)}
          </p>

          <div class="pd-actions pd-anim" style="--d:320ms">
            ${demoBtn}

            <a class="btn btn-outline-light"
               href="${esc(p.repo || REPO)}"
               target="_blank"
               rel="noopener">

              <i class="fa-brands fa-github"></i>
              GitHub
            </a>
          </div>

        </div>
      </section>

      <section class="pd-body">
        <div class="container pd-grid">

          <div class="pd-main">

            <div class="pd-gallery"
                 id="pd-gallery"
                 style="--c1:${p.color}">
            </div>

            <h2 class="pd-h2">Yang saya kerjakan</h2>

            <ul class="pd-points">
              ${p.points.map((t) => `<li>${esc(t)}</li>`).join("")}
            </ul>

          </div>

          <aside class="pd-aside" aria-label="Ringkasan proyek">

            <div class="card pd-info" style="--c1:${p.color}">

              <dl class="pd-facts">
                ${facts
                  .map(
                    ([k, v]) => `
                  <div>
                    <dt>${k}</dt>
                    <dd>${esc(v)}</dd>
                  </div>
                `,
                  )
                  .join("")}
              </dl>

              <div class="pd-stack">
                <p class="pd-stack-title">Teknologi</p>

                <div class="tags">
                  ${p.stack
                    .map(
                      (s) => `
                    <span class="chip">${esc(s)}</span>
                  `,
                    )
                    .join("")}
                </div>
              </div>

            </div>
          </aside>

        </div>
      </section>

      <section class="pd-more">
        <div class="container">

          <h2 class="pd-h2">Proyek lainnya</h2>

          <div class="pd-nav">
            ${neighbour(prev, "prev")}
            ${neighbour(next, "next")}
          </div>

        </div>
      </section>
    `;

    buildGallery(p);
  }

  /* =========================================================
     GALERI FOTO / IMAGE SLIDER
     ========================================================= */

  const probe = (src) =>
    new Promise((res) => {
      const im = new Image();

      im.onload = () => res(src);
      im.onerror = () => res(null);

      im.src = src;
    });

  async function buildGallery(p) {
    const host = $("#pd-gallery");

    if (!host) return;

    const shots = (await Promise.all((p.images || []).map(probe))).filter(
      Boolean,
    );

    // Jika gambar tidak ditemukan
    if (!shots.length) {
      host.innerHTML = `
        <div class="pd-ph">
          <i class="fa-solid ${p.icon}"></i>
          <strong>Preview proyek belum tersedia</strong>
          <p>Tambahkan gambar ke folder images/projects/</p>
        </div>
      `;

      return;
    }

    const many = shots.length > 1;

    host.innerHTML = `
      <div class="pd-carousel ${p.fit === "contain" ? "fit-contain" : ""}"
           role="region"
           aria-roledescription="carousel"
           aria-label="Galeri ${esc(p.title)}"
           tabindex="0">

        <div class="pd-track"
             data-cursor="${many ? "Geser gambar" : "Preview proyek"}">

          ${shots
            .map(
              (src, n) => `
            <figure class="pd-slide"
                    role="group"
                    aria-roledescription="slide"
                    aria-label="Gambar ${n + 1} dari ${shots.length}">

              <img src="${esc(src)}"
                   alt="Tampilan ${esc(p.title)} — gambar ${n + 1}"
                   draggable="false"
                   ${n ? 'loading="lazy"' : ""}>

            </figure>
          `,
            )
            .join("")}

        </div>

        ${
          many
            ? `
          ${arrowBtn("prev")}
          ${arrowBtn("next")}

          <div class="pd-carousel-meta">
            <span class="pd-count" aria-live="polite">
              01 / ${String(shots.length).padStart(2, "0")}
            </span>

            <span class="pd-hint">
              <i class="fa-solid fa-arrows-left-right"></i>
              Geser untuk melihat tampilan lainnya
            </span>
          </div>
        `
            : ""
        }

      </div>

      ${
        many
          ? `
        <div class="pd-thumbs" aria-label="Pilih gambar proyek">

          ${shots
            .map(
              (src, n) => `
            <button type="button"
                    class="pd-thumb${n === 0 ? " active" : ""}"
                    data-i="${n}"
                    aria-label="Tampilkan gambar ${n + 1}"
                    aria-pressed="${n === 0}">

              <img src="${esc(src)}"
                   alt=""
                   loading="lazy">

            </button>
          `,
            )
            .join("")}

        </div>
      `
          : ""
      }
    `;

    if (!many) return;

    const car = $(".pd-carousel", host);
    const track = $(".pd-track", host);
    const prevB = $(".pd-arrow.prev", host);
    const nextB = $(".pd-arrow.next", host);
    const thumbs = $$(".pd-thumb", host);
    const count = $(".pd-count", host);

    const total = shots.length;

    let cur = 0;
    let scrollFrame = false;

    // Pindah gambar
    const go = (n, instant = false) => {
      const target = Math.max(0, Math.min(total - 1, n));

      track.scrollTo({
        left: target * track.clientWidth,
        behavior: instant || reduceMotion ? "auto" : "smooth",
      });

      update(target);
    };

    // Update indikator dan thumbnail
    const update = (n) => {
      cur = Math.max(0, Math.min(total - 1, n));

      count.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

      prevB.disabled = cur === 0;
      nextB.disabled = cur === total - 1;

      thumbs.forEach((thumb, index) => {
        const active = index === cur;

        thumb.classList.toggle("active", active);
        thumb.setAttribute("aria-pressed", String(active));

        if (active) {
          thumb.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "nearest",
            inline: "nearest",
          });
        }
      });
    };

    // Tombol navigasi kiri dan kanan
    prevB.addEventListener("click", () => go(cur - 1));
    nextB.addEventListener("click", () => go(cur + 1));

    // Klik thumbnail
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        go(Number(thumb.dataset.i));
      });
    });

    // Deteksi posisi gambar saat slider digeser
    track.addEventListener(
      "scroll",
      () => {
        if (scrollFrame) return;

        scrollFrame = true;

        requestAnimationFrame(() => {
          update(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)));

          scrollFrame = false;
        });
      },
      { passive: true },
    );

    // Navigasi menggunakan keyboard
    car.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(cur - 1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(cur + 1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        go(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        go(total - 1);
      }
    });

    // Drag gambar menggunakan mouse
    // Swipe di HP menggunakan scroll-snap bawaan browser
    let drag = null;

    track.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      drag = {
        x: event.clientX,
        left: track.scrollLeft,
      };

      track.classList.add("drag");
      track.setPointerCapture(event.pointerId);
    });

    track.addEventListener("pointermove", (event) => {
      if (!drag) return;

      track.scrollLeft = drag.left - (event.clientX - drag.x);
    });

    const stopDrag = () => {
      if (!drag) return;

      drag = null;
      track.classList.remove("drag");

      go(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)));
    };

    track.addEventListener("pointerup", stopDrag);
    track.addEventListener("pointercancel", stopDrag);

    // Menyesuaikan slider saat ukuran layar berubah
    window.addEventListener(
      "resize",
      () => {
        go(cur, true);
      },
      { passive: true },
    );

    update(0);
  }

  // Jalankan halaman sesuai proyek yang dipilih
  if (i === -1) {
    renderMissing();
  } else {
    render(PROJECTS[i]);
  }

  /* =========================================================
     TAHUN FOOTER
     ========================================================= */

  const yearEl = $("#year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================================
     DARK MODE / LIGHT MODE
     ========================================================= */

  const themeBtn = $("#theme-toggle");
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "dark" ? "#0d0f17" : "#f3f5f9",
      );
    }

    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Beralih ke mode terang" : "Beralih ke mode gelap",
      );

      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  applyTheme(root.getAttribute("data-theme") || "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";

      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        // Abaikan jika localStorage tidak tersedia
      }

      if (!document.startViewTransition || reduceMotion) {
        applyTheme(next);
        return;
      }

      const r = themeBtn.getBoundingClientRect();

      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;

      const radius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y),
      );

      const t = document.startViewTransition(() => {
        applyTheme(next);
      });

      t.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 650,
              easing: "cubic-bezier(.65,0,.35,1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    });
  }

  /* =========================================================
     DOCK INDICATOR
     ========================================================= */

  const indicator = $(".dock-indicator");

  function moveIndicator() {
    if (!indicator) return;

    const active = $(".dock-list a.active");

    if (!active) {
      indicator.style.opacity = "0";
      return;
    }

    indicator.style.opacity = "1";
    indicator.style.width = active.offsetWidth + "px";

    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  moveIndicator();

  window.addEventListener("resize", moveIndicator);
  window.addEventListener("load", moveIndicator);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(moveIndicator);
  }

  /* =========================================================
     SCROLL PROGRESS BAR
     ========================================================= */

  const progressBar = $(".scroll-progress span");

  let ticking = false;

  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;

    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;

    if (progressBar) {
      progressBar.style.setProperty("--p", p.toFixed(4));
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );

  onScroll();

  /* =========================================================
     GLOW EFFECT PADA KARTU
     ========================================================= */

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".glow");

    if (!card) return;

    const r = card.getBoundingClientRect();

    card.style.setProperty("--gx", e.clientX - r.left + "px");

    card.style.setProperty("--gy", e.clientY - r.top + "px");
  });

  /* =========================================================
     CUSTOM CURSOR
     ========================================================= */

  if (finePointer) {
    const dot = $(".cursor-dot");
    const ring = $(".cursor-ring");
    const tag = $(".tag", ring);
    const spot = $(".bg-fx .spotlight");

    let mx = innerWidth / 2;
    let my = innerHeight / 2;

    let rx = mx;
    let ry = my;

    let started = false;

    root.classList.add("has-cursor");

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;

        mx = e.clientX;
        my = e.clientY;

        if (!started) {
          started = true;

          rx = mx;
          ry = my;

          root.classList.add("cursor-on");
        }

        if (dot) {
          dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        }
      },
      { passive: true },
    );

    const ease = reduceMotion ? 1 : 0.17;

    (function loop() {
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;

      if (ring) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }

      if (spot) {
        spot.style.setProperty("--mx", rx + "px");
        spot.style.setProperty("--my", ry + "px");
      }

      requestAnimationFrame(loop);
    })();

    document.addEventListener("pointerover", (e) => {
      const t = e.target;

      if (!t.closest) return;

      const label = t.closest("[data-cursor]");

      const linkEl = t.closest(
        'a, button, [role="button"], label, select, summary',
      );

      if (label && tag) {
        tag.textContent = label.dataset.cursor;
      }

      root.classList.toggle("cur-label", !!label);
      root.classList.toggle("cur-link", !!linkEl && !label);
    });

    document.addEventListener("pointerdown", () => {
      root.classList.add("cur-down");
    });

    document.addEventListener("pointerup", () => {
      root.classList.remove("cur-down");
    });

    root.addEventListener("mouseleave", () => {
      root.classList.add("cur-hide");
    });

    root.addEventListener("mouseenter", () => {
      root.classList.remove("cur-hide");
    });
  }
})();
