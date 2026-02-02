const humberger = document.querySelector(".ri-menu-line");
const navMenu = document.querySelector(".menu");

humberger.addEventListener("click", () => {
  navMenu.classList.toggle("menu-active");
});

// remove menu when click menu link
window.onscroll = () => {
  navMenu.classList.remove("menu-active");
};

// click pada tombol ul li produk
const btnProduk = document.querySelectorAll(".produk-box ul li");
const imgProduk = document.querySelectorAll(".produk-items img");

btnProduk.forEach((button) => {
  button.onclick = () => {
    // remove active class pada semua tombol
    btnProduk.forEach((btn) => btn.classList.remove("active"));
    // tambahkan active class pada tombol yang diklik
    button.classList.add("active");

    // filter produk - jalankan saat tombol diklik
    const btnText = button.textContent.trim();
    imgProduk.forEach((img) => {
      img.style.display = "none";
      if (img.getAttribute("data-filter") == btnText.toLowerCase() || btnText == "Semua Produk") {
        img.style.display = "block";
      }
    });
  };
});

// Handle form submit
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ambil nilai form
    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;
    const pesan = document.getElementById("pesan").value;

    // Validasi sederhana
    if (nama && email && pesan) {
      alert(`Terima kasih ${nama}! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.`);
      contactForm.reset();
    } else {
      alert("Mohon lengkapi semua field yang wajib diisi!");
    }
  });
}
