/**
 * CHRONOLUXE - Luxury Watch Marketplace Core Script
 * Fungsi: Sistem Estimasi Penjualan, Filter Koleksi, & Animasi Angka
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. KALKULATOR ESTIMASI HARGA JUAL ROLEX
    // ==========================================
    const watchModel = document.getElementById("watchModel");
    const watchCondition = document.getElementById("watchCondition");
    const watchBoxPapers = document.getElementById("watchBoxPapers");
    const calculateBtn = document.getElementById("calculateBtn");
    const resultPrice = document.getElementById("resultPrice");

    // Hanya berjalan jika elemen kalkulator ada di halaman HTML
    if (calculateBtn && resultPrice) {
        // Data base harga pasar perkiraan (dalam juta Rupiah)
        const basePrices = {
            submariner: 195,
            daytona: 450,
            datejust: 120,
            gmt: 280
        };

        calculateBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            const selectedModel = watchModel.value;
            const selectedCondition = parseFloat(watchCondition.value);
            const selectedKit = parseFloat(watchBoxPapers.value);

            if (!selectedModel) {
                alert("Silakan pilih model jam tangan Anda terlebih dahulu.");
                return;
            }

            // Rumus kalkulasi: Harga Dasar * Pengali Kondisi * Pengali Kelengkapan
            const base = basePrices[selectedModel];
            const finalEstimateInMillions = Math.round(base * selectedCondition * selectedKit);

            // Format angka menjadi mata uang Rupiah (IDR)
            const formattedPrice = new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0
            }).format(finalEstimateInMillions * 1000000);

            // Tampilkan hasil dengan efek teks memudar masuk
            resultPrice.style.opacity = 0;
            resultPrice.textContent = `${formattedPrice} *`;
            
            setTimeout(() => {
                resultPrice.style.transition = "opacity 0.5s ease";
                resultPrice.style.opacity = 1;
            }, 50);
        });
    }


    // ==========================================
    // 2. FILTER GALERI PRODUK INSTAN
    // ==========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    if (filterButtons.length > 0 && productCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                // Ubah status aktif tombol filter
                filterButtons.forEach(btn => btn.classList.remove("bg-rolexGold", "text-luxuryDark"));
                button.classList.add("bg-rolexGold", "text-luxuryDark");

                const filterValue = button.getAttribute("data-filter");

                productCards.forEach(card => {
                    const productStatus = card.getAttribute("data-status");
                    
                    if (filterValue === "all" || productStatus === filterValue) {
                        card.style.display = "block";
                        setTimeout(() => card.style.opacity = "1", 50);
                    } else {
                        card.style.opacity = "0";
                        setTimeout(() => card.style.display = "none", 300);
                    }
                });
            });
        });
    }


    // ==========================================
    // 3. ANIMASI ANGKA STATISTIK (COUNTER UP)
    // ==========================================
    const counterElements = document.querySelectorAll(".stat-counter");
    
    if (counterElements.length > 0) {
        const animateCounters = () => {
            counterElements.forEach(counter => {
                const target = +counter.getAttribute("data-target");
                const speed = 100; // Semakin kecil, semakin cepat angkanya naik
                const increment = target / speed;

                const updateCount = () => {
                    const current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        };

        // Memicu animasi ketika pengguna men-scroll ke bagian statistik
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target); // Hanya animasi 1 kali
                }
            });
        }, { threshold: 0.5 });

        // Mengamati kontainer statistik pertama saja untuk memicu semuanya
        const statsSection = document.querySelector(".stats-section");
        if (statsSection) observer.observe(statsSection);
    }
});
