const dataJurusan = {
    BDP: {
        nama: "BDP (Bisnis Distribusi dan Retail)",
        deskripsi: "Jurusan BDP mempelajari tentang manajemen toko, pelayanan konsumen, strategi pemasaran, promosi produk, pengelolaan inventaris, transaksi penjualan, hingga bisnis digital.",
        testimoni: "Setelah lulus dari BDP, saya berhasil membuka toko online sendiri dan mendapatkan penghasilan jutaan rupiah setiap bulan. - Alumni BDP 2023",
        gambar: "https://placehold.co/600x250/0056b3/FFFFFF?text=BDP+Bisnis+Retail"
    },

    RPL: {
        nama: "RPL (Rekayasa Perangkat Lunak)",
        deskripsi: "Jurusan RPL mempelajari pemrograman, pembuatan website, aplikasi, database, dan teknologi digital modern.",
        testimoni: "Belajar di RPL sangat seru dan menyenangkan. Sekarang saya bekerja sebagai Web Developer di perusahaan startup. - Alumni RPL 2022",
        gambar: "https://placehold.co/600x250/0056b3/FFFFFF?text=RPL+Perangkat+Lunak"
    },

    DKV: {
        nama: "DKV (Desain Komunikasi Visual)",
        deskripsi: "Jurusan DKV mempelajari desain grafis, fotografi, videografi, editing video, branding, dan konten kreatif digital.",
        testimoni: "DKV membuat kreativitas saya berkembang pesat dan sekarang saya bekerja sebagai desainer grafis profesional. - Alumni DKV 2023",
        gambar: "https://placehold.co/600x250/0056b3/FFFFFF?text=DKV+Desain+Visual"
    }
};

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

const cardsJurusan = document.querySelectorAll(".jurusan-card");
const detailSection = document.getElementById("detail-jurusan");
const namaJurusan = document.getElementById("nama-jurusan");
const imgJurusan = document.getElementById("img-jurusan");
const isiDeskripsi = document.getElementById("isi-deskripsi");
const isiTestimoni = document.getElementById("isi-testimoni");

cardsJurusan.forEach(card => {
    card.addEventListener("click", () => {
        const kode = card.getAttribute("data-jurusan");
        const data = dataJurusan[kode]; // Sekarang berfungsi karena 'kode' dan objek properti sama-sama huruf besar

        if (data) {
            namaJurusan.textContent = data.nama;
            imgJurusan.src = data.gambar;
            isiDeskripsi.textContent = data.deskripsi;
            isiTestimoni.textContent = data.testimoni;

            detailSection.style.display = "block";

            detailSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

function scrollToJurusan() {
    document.getElementById("jurusan").scrollIntoView({
        behavior: "smooth"
    });
}

function bukaFormulir() {
    alert("Pendaftaran PPDB akan segera dibuka!");
}