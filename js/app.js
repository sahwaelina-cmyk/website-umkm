"use strict";

const promoButton = document.querySelector("#promoButton");
const promoPesan = document.querySelector("#promoPesan");

if (promoButton && promoPesan) {
  promoButton.addEventListener("click", () => {
    promoPesan.textContent = "Promo hari ini: gratis 1 kotak untuk pemesanan 20 kotak!";
  });
}