// ===============================
// Tombol Pesan pada Halaman Beranda
// ===============================

const tombolPesan = document.querySelectorAll(".card button");

tombolPesan.forEach(function(button){

    button.addEventListener("click", function(){

        alert("Silakan isi form pemesanan.");

        window.location.href = "transaksi.html";

    });

});

// ===============================
// Validasi Login
// ===============================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        let username = document.getElementById("username").value.trim();

        let password = document.getElementById("password").value.trim();

        if(username === "" || password === ""){

            alert("Username dan Password wajib diisi!");

            return;

        }

        alert("Login berhasil.\nSelamat datang " + username + "!");

        window.location.href = "index.html";

    });

}

// ===============================
// Validasi Form Transaksi
// ===============================

const formTransaksi = document.getElementById("formTransaksi");

if(formTransaksi){

    formTransaksi.addEventListener("submit", function(e){

        e.preventDefault();

        let nama = document.getElementById("nama").value.trim();

        let menu = document.getElementById("menu").value;

        let kategori = document.getElementById("kategori").value;

        let jumlah = document.getElementById("jumlah").value;

        let alamat = document.getElementById("alamat").value.trim();

        if(nama === ""){

            alert("Nama pemesan harus diisi.");

            return;

        }

        if(menu === ""){

            alert("Silakan pilih menu.");

            return;
        if(kategori === ""){

    alert("Silakan pilih kategori.");

    return;

}

        }

        if(jumlah === "" || jumlah <= 0){

            alert("Jumlah pesanan tidak valid.");

            return;

        }

        if(alamat === ""){

            alert("Alamat harus diisi.");

            return;

        }

        let konfirmasi = confirm("Apakah data pesanan sudah benar?");

        if(konfirmasi){

            alert("Pesanan berhasil disimpan.");

            formTransaksi.reset();

        }

    });

}

// ===============================
// Efek Header Saat Scroll
// ===============================

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";

    }else{

        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";

    }

});