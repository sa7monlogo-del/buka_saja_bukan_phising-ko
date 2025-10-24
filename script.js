document.getElementById("yesBtn").addEventListener("click", function() {
  const message = encodeURIComponent("Hai! Aku mau jadi pacarmu ❤️");
  const phone = "6281246262248"; // Ganti dengan nomor WA kamu
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});

document.getElementById("noBtn").addEventListener("click", function() {
  alert("Yah, gapapa kok... yang penting udah jujur 😢");
});