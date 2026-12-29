// Ubah data di sini untuk menambah atau mengganti isi
const keahlian = {
  "Jaringan dan keamanan": [
    "MikroTik",
    "Routing",
    "Firewall",
    "DHCP",
    "NAT",
    "Kali Linux",
  ],
  Pemrograman: ["HTML", "CSS", "JavaScript", "Python", "C++"],
  Organisasi: ["Administrasi", "Ketelitian", "Koordinasi", "Kepemimpinan"],
};

const proyek = [
  {
    judul: "RegisTra",
    jenis: "HTML, JavaScript, Bootstrap",
    info: "Aplikasi web pembuat nomor surat organisasi secara otomatis, lengkap dengan arsip surat, edit dan hapus data, serta ekspor CSV.",
    tautan: "https://riven37.github.io/RegisTra/",
  },
  {
    judul: "Certivy",
    jenis: "HTML, JavaScript, Bootstrap",
    info: "Aplikasi web pembuat sertifikat massal dari desain dan data CSV/XLSX, dengan hasil unduhan ZIP (PNG) atau satu file PDF.",
    tautan: "https://riven37.github.io/Certivy/",
  },
];

document.getElementById("daftarKeahlian").innerHTML = Object.entries(keahlian)
  .map(
    ([nama, isi]) => `
  <div class="col-md-4">
    <div class="skill-card">
      <h3>${nama}</h3>
      <ul class="list-unstyled skill-list mb-0">${isi.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>
  </div>`,
  )
  .join("");

document.getElementById("daftarProyek").innerHTML = proyek
  .map(
    (p, index) => `
  <div class="col-md-6">
    <article class="project-card">
      <div class="card-body">
        <div class="project-index">
          <span>Proyek</span>
          <span>0${index + 1}</span>
        </div>
        <h3 class="card-title">${p.judul}</h3>
        <p class="card-text mb-0">${p.info}</p>
      </div>
      <div class="card-footer">
        <span class="project-tech">${p.jenis}</span>
        <a class="project-link" href="${p.tautan}" target="_blank" rel="noopener">Kunjungi</a>
      </div>
    </article>
  </div>`,
  )
  .join("");

const tombolTema = document.getElementById("tema");
const root = document.documentElement;

function terapkanTema(gelap) {
  root.dataset.bsTheme = gelap ? "dark" : "light";
  tombolTema.textContent = gelap ? "Mode terang" : "Mode gelap";
  tombolTema.setAttribute("aria-pressed", String(gelap));
  localStorage.setItem("tema", gelap ? "dark" : "light");
}

const temaTersimpan = localStorage.getItem("tema");
if (temaTersimpan === "dark" || temaTersimpan === "light") {
  terapkanTema(temaTersimpan === "dark");
}

tombolTema.onclick = () => terapkanTema(root.dataset.bsTheme !== "dark");

// Tutup menu di layar kecil setelah tautan diklik
document
  .querySelectorAll("#nav .nav-link")
  .forEach((a) =>
    a.addEventListener("click", () =>
      bootstrap.Collapse.getInstance(document.getElementById("nav"))?.hide(),
    ),
  );

document.getElementById("tahun").textContent = new Date().getFullYear();
