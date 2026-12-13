const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];

// Mengatur pesan status di halaman
function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

// Mengubah angka menjadi format Rupiah
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// Membuat satu kartu produk
function createProductCard(product) {
  // Pembungkus kolom: 1 kolom di HP, 2 di tablet, 3 di layar besar
  const kolom = document.createElement("article");
  kolom.className = "col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "card h-100 shadow-sm";

  // Foto produk: lazy load, width dan height menjaga rasio sebelum gambar tampil
  const foto = document.createElement("img");
  foto.className = "card-img-top product-photo";
  foto.src = product.foto;
  foto.alt = product.alt;
  foto.width = 800;
  foto.height = 600;
  foto.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column gap-2";

  const kategori = document.createElement("span");
  kategori.className = "badge text-bg-secondary align-self-start";
  kategori.textContent = product.kategori;

  const nama = document.createElement("h3");
  nama.className = "h5 card-title mb-0";
  nama.textContent = product.nama;

  const deskripsi = document.createElement("p");
  deskripsi.className = "card-text mb-0";
  deskripsi.textContent = product.deskripsi;

  const harga = document.createElement("p");
  harga.className = "price mb-0";
  harga.textContent = formatRupiah(product.harga);

  // Minimal pemesanan (khas katering)
  const minPesan = document.createElement("p");
  minPesan.className = "mb-0";
  minPesan.textContent = "Minimal pesan: " + product.minPorsi + " porsi";

  // Ketersediaan produk
  const ketersediaan = document.createElement("p");
  ketersediaan.className = "product-stock mb-0 mt-auto";
  if (product.ketersediaan === "Habis") {
    ketersediaan.classList.add("habis");
  }
  ketersediaan.textContent = "Ketersediaan: " + product.ketersediaan;

  body.append(kategori, nama, deskripsi, harga, minPesan, ketersediaan);
  card.append(foto, body);
  kolom.append(card);
  return kolom;
}

// Membuat pesan kalau produk kosong
function createEmptyState() {
  const pesan = document.createElement("p");
  pesan.className = "empty-state";
  pesan.textContent = "Belum ada produk pada kategori ini.";
  return pesan;
}

// Menampilkan daftar produk ke halaman
function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("empty", "Request berhasil, tetapi tidak ada produk untuk ditampilkan.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = items.length + " produk ditampilkan.";
  setStatus("success", items.length + " produk berhasil dimuat.");
}

// Menampilkan nama produk unggulan
function renderFeatured() {
  const unggulan = products.filter((product) => product.unggulan);

  if (unggulan.length === 0) {
    produkUnggulan.textContent = "Belum ada produk unggulan.";
    return;
  }

  const daftarNama = unggulan.map((product) => product.nama);
  produkUnggulan.textContent = "Produk unggulan: " + daftarNama.join(", ");
}

// Mengambil data produk dari file JSON
async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error("HTTP status " + response.status);
    }

    products = await response.json();

    renderFeatured();
    renderProducts(products);
  } catch (error) {
    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Produk tidak dapat ditampilkan.";
    setStatus("error", "Gagal memuat produk: " + error.message);
  }
}

// Menyaring produk berdasarkan kategori
function applyFilter(category) {

  let filtered;
  if (category === "Semua") {
    filtered = products;
  } else {
    filtered = products.filter((product) => product.kategori === category);
  }

  renderProducts(filtered);
}

// Memasang klik pada tombol filter
tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    event.currentTarget.classList.add("is-active");
    event.currentTarget.setAttribute("aria-pressed", "true");
    applyFilter(event.currentTarget.dataset.filter);
  });
});

loadProducts();