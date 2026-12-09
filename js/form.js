const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");

const formFeedback = document.querySelector("#form-feedback");
const fields = ["nama", "email", "telepon", "paket", "jumlah", "pesan", "setuju"].map((id) => document.querySelector(`#${id}`));
const topikInputs = document.querySelectorAll('input[name="topik"]');
const waktuInputs = document.querySelectorAll('input[name="waktu"]');
const DATA_URL = "data/products.json";
const paketSelect = document.querySelector("#paket");
const jumlahInput = document.querySelector("#jumlah");
const estimasi = document.querySelector("#estimasi");
let produkList = [];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function cariProduk() {
  return produkList.find((produk) => produk.id === paketSelect.value);
}

async function muatPaket() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error("HTTP status " + response.status);
    }
    produkList = await response.json();

    produkList.forEach((produk) => {
      const opsi = document.createElement("option");
      opsi.value = produk.id;
      opsi.textContent = produk.nama + " - " + formatRupiah(produk.harga);
      if (produk.ketersediaan === "Habis") {
        opsi.disabled = true;
        opsi.textContent += " (habis)";
      }
      paketSelect.append(opsi);
    });
  } catch (error) {
    estimasi.textContent = "Daftar paket tidak dapat dimuat. Muat ulang halaman.";
  }
}

function hitungEstimasi() {
  const produk = cariProduk();
  const jumlah = Number(jumlahInput.value);

  if (!produk || !Number.isInteger(jumlah) || jumlah < 1) {
    estimasi.textContent = "Pilih paket dan isi jumlah porsi untuk melihat estimasi biaya.";
    return;
  }

  let teks = `Estimasi: ${jumlah} x ${formatRupiah(produk.harga)} = ${formatRupiah(produk.harga * jumlah)}.`;
  if (jumlah < produk.minPorsi) {
    teks += ` Perhatian: minimal pemesanan paket ini ${produk.minPorsi} porsi.`;
  }
  estimasi.textContent = teks;
}

paketSelect.addEventListener("change", () => {
  hitungEstimasi();
  if (jumlahInput.value) {
    validasiField(jumlahInput);
  }
});

jumlahInput.addEventListener("input", hitungEstimasi);

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
    if (field.type === "checkbox") return "Centang persetujuan terlebih dahulu.";
    return "Bagian ini wajib diisi.";
  }
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format belum sesuai contoh yang diminta.";

  if (field.id === "jumlah") {
    const jumlah = Number(field.value);
    const produk = cariProduk();
    if (!Number.isInteger(jumlah) || jumlah < 1) {
      return "Masukkan jumlah porsi berupa angka bulat, minimal 1.";
    }
    if (produk && jumlah < produk.minPorsi) {
      return `${produk.nama} minimal ${produk.minPorsi} porsi.`;
    }
  }

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

function validasiRadio(inputs, idError, pesan) {
  const adaDipilih = Array.from(inputs).some((input) => input.checked);
  document.querySelector(`#${idError}`).textContent = adaDipilih ? "" : pesan;
  return adaDipilih;
}

fields.forEach((field) => {
  ["input", "change"].forEach((namaEvent) => {
    field.addEventListener(namaEvent, () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validasiField(field);
      }
    });
  });
});

// Validasi langsung berjalan saat fokus meninggalkan kolom (feedback P12)
fields.forEach((field) => {
  field.addEventListener("blur", () => {
    validasiField(field);
  });
});

topikInputs.forEach((input) => {
  input.addEventListener("change", () => validasiRadio(topikInputs, "topik-error", "Pilih topik pertanyaan."));
});

waktuInputs.forEach((input) => {
  input.addEventListener("change", () => validasiRadio(waktuInputs, "waktu-error", "Pilih waktu untuk dihubungi."));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let semuaValid = true;
  fields.forEach((field) => {
    if (!validasiField(field)) semuaValid = false;
  });

  const topikValid = validasiRadio(topikInputs, "topik-error", "Pilih topik pertanyaan.");
  const waktuValid = validasiRadio(waktuInputs, "waktu-error", "Pilih waktu untuk dihubungi.");

  if (!semuaValid || !topikValid || !waktuValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");
    preview.textContent = "Data form akan muncul setelah tombol dikirim.";
    form.querySelector("input:invalid, select:invalid, textarea:invalid")?.focus();
    return;
  }

    const data = new FormData(form);
    const produk = cariProduk();
    const jumlah = Number(data.get("jumlah"));
    preview.textContent = [
        `Nama: ${data.get("nama")}`,
        `Email: ${data.get("email")}`,
        `WhatsApp: ${data.get("telepon")}`,
        `Paket: ${produk ? produk.nama : data.get("paket")}`,
        `Jumlah porsi: ${jumlah}`,
        `Estimasi total: ${produk ? formatRupiah(produk.harga * jumlah) : "-"}`,
        `Topik: ${data.get("topik")}`,
        `Waktu: ${data.get("waktu")}`,
        `Pesan: ${data.get("pesan")}`,
    ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
});

const STORAGE_KEY = "dapur-mak-win-preferensi-kontak";
const statusPreferensi = document.querySelector("#status-preferensi");
const tombolSimpan = document.querySelector("#simpan-preferensi");

function simpanPreferensi() {
  const data = new FormData(form);
  const channelDipilih = Array.from(document.querySelectorAll('input[name="channel"]:checked')).map((input) => input.value);

  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    channel: channelDipilih,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
    statusPreferensi.textContent = "Preferensi disimpan.";
  } catch (error) {
    statusPreferensi.textContent = "Preferensi tidak dapat disimpan di browser ini.";
  }
}

tombolSimpan.addEventListener("click", simpanPreferensi);

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);

    document.querySelector("#paket").value = preferensi.paket ?? "";

    const topik = document.querySelector(`input[name="topik"][value="${preferensi.topik}"]`);
    if (topik) topik.checked = true;

    (preferensi.channel ?? []).forEach((nilai) => {
      const kotak = document.querySelector(`input[name="channel"][value="${nilai}"]`);
      if (kotak) kotak.checked = true;
    });

    statusPreferensi.textContent = "Preferensi dimuat dari penyimpanan lokal.";
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

muatPaket().then(() => {
  muatPreferensi();
  hitungEstimasi();
});

const tombolHapus = document.querySelector("#hapus-preferensi");

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);

  document.querySelector("#paket").value = "";
  topikInputs.forEach((input) => {
    input.checked = false;
  });
  document.querySelectorAll('input[name="channel"]').forEach((kotak) => {
    kotak.checked = false;
  });

  hitungEstimasi();
  statusPreferensi.textContent = "Preferensi dihapus.";
}

tombolHapus.addEventListener("click", hapusPreferensi);