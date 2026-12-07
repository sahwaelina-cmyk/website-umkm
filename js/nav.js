"use strict";

// Menu hamburger untuk tampilan mobile (P07)
const tombolMenu = document.querySelector(".nav-toggle");
const menuUtama = document.querySelector("#menu-utama");

// Buka menu kalau tertutup, tutup menu kalau terbuka
function bukaTutupMenu() {
  const sedangTerbuka = menuUtama.classList.contains("is-open");

  if (sedangTerbuka) {
    menuUtama.classList.remove("is-open");
    tombolMenu.setAttribute("aria-expanded", "false");
  } else {
    menuUtama.classList.add("is-open");
    tombolMenu.setAttribute("aria-expanded", "true");
  }
}

if (tombolMenu && menuUtama) {
  tombolMenu.addEventListener("click", bukaTutupMenu);
}