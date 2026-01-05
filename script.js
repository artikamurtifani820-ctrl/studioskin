document.addEventListener("DOMContentLoaded", function () {

  // ===== WAKTU FOOTER =====
  const waktu = document.getElementById("waktu");
  if (waktu) {
    setInterval(() => {
      waktu.textContent =
        "Waktu: " + new Date().toLocaleString("id-ID");
    }, 1000);
  }

  // ===== FORM BOOKING =====
  const form = document.querySelector(".booking form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Terima kasih! Booking Anda berhasil.");
    });
  }

});
