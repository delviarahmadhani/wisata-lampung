
/* ========================================
   1. DATA DESTINASI WISATA
======================================== */

const destinations = [

    {
        id: 1,
        name: "Pantai Gigi Hiu",
        location: "Kelumbayan, Tanggamus",
        category: "Pantai",
        image: "images/gigi-hiu.jpg",
        description: "Pantai Gigi Hiu terkenal dengan formasi batu karang yang menjulang tinggi menyerupai deretan gigi hiu. Pemandangan alamnya sangat unik dan menjadi daya tarik fotografi.",
        tips: "Gunakan kendaraan yang sesuai dengan kondisi jalan, perhatikan ombak, dan datang saat cuaca cerah."
    },

    {
        id: 2,
        name: "Teluk Kiluan",
        location: "Kelumbayan, Tanggamus",
        category: "Pantai",
        image: "images/teluk-kiluan.jpeg",
        description: "Teluk Kiluan merupakan destinasi wisata bahari dengan pemandangan teluk yang indah, air laut yang jernih, dan suasana alam yang menenangkan.",
        tips: "Periksa kondisi cuaca sebelum perjalanan dan gunakan jasa perahu wisata yang terpercaya."
    },

    {
        id: 3,
        name: "Pulau Pahawang",
        location: "Pesawaran",
        category: "Pulau",
        image: "images/pahawang.jpg",
        description: "Pulau Pahawang menawarkan keindahan laut, pasir putih, serta panorama bawah laut yang cocok untuk aktivitas snorkeling.",
        tips: "Bawa perlengkapan snorkeling, gunakan pelindung matahari, dan jangan merusak terumbu karang."
    },

    {
        id: 4,
        name: "Air Terjun Putri Malu",
        location: "Way Kanan",
        category: "Air Terjun",
        image: "images/putri-malu.jpg",
        description: "Air Terjun Putri Malu menyuguhkan pemandangan air terjun yang dikelilingi pepohonan hijau dan suasana alam yang asri.",
        tips: "Gunakan alas kaki yang tidak licin dan tetap berhati-hati ketika melewati jalur menuju air terjun."
    },

    {
        id: 5,
        name: "Bukit Pangonan",
        location: "Pringsewu",
        category: "Alam",
        image: "images/bukit-pangonan.jpeg",
        description: "Bukit Pangonan merupakan salah satu destinasi wisata alam dengan suasana perbukitan yang menarik untuk menikmati pemandangan dan bersantai.",
        tips: "Datang ketika cuaca cerah dan siapkan perlengkapan pribadi untuk aktivitas luar ruangan."
    },

    {
        id: 6,
        name: "Pantai Sebalang",
        location: "Tarahan, Lampung Selatan",
        category: "Pantai",
        image: "images/pantai-sebalang.jpeg",
        description: "Pantai Sebalang menawarkan suasana pantai yang santai dengan pemandangan laut yang menarik untuk menikmati waktu bersama keluarga dan teman.",
        tips: "Jaga kebersihan pantai dan perhatikan kondisi cuaca sebelum berkunjung."
    },

    {
        id: 7,
        name: "Pantai Sari Ringgung",
        location: "Pesawaran",
        category: "Pantai",
        image: "images/sari-ringgung.jpg",
        description: "Pantai Sari Ringgung memiliki panorama laut yang indah dan berbagai aktivitas wisata bahari yang dapat dinikmati pengunjung.",
        tips: "Gunakan perlengkapan yang sesuai untuk aktivitas pantai dan ikuti arahan petugas wisata."
    },

    {
        id: 8,
        name: "Pulau Tegal Mas",
        location: "Pesawaran",
        category: "Pulau",
        image: "images/tegal-mas.jpg",
        description: "Pulau Tegal Mas menawarkan pemandangan laut yang jernih, suasana tropis, dan panorama pulau yang menarik untuk dikunjungi.",
        tips: "Siapkan perlengkapan perjalanan dan pastikan transportasi laut tersedia."
    }

];


/* ========================================
   2. MENGAMBIL ELEMENT HTML
======================================== */

const destinationList =
    document.getElementById("destinationList");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const destinationCount =
    document.getElementById("destinationCount");

const emptyMessage =
    document.getElementById("emptyMessage");

const detailModal =
    document.getElementById("detailModal");

const closeModal =
    document.getElementById("closeModal");

/* ========================================
   3. MENAMPILKAN DESTINASI
======================================== */

function shortenText(text, limit) {
    if (text.length <= limit) return text;

    const cut = text.slice(0, limit + 1);
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "") + "...";
}

function displayDestinations(data) {

    destinationList.innerHTML = "";

    // Menghitung jumlah destinasi
    destinationCount.textContent =
        `${String(data.length).padStart(2, "0")} ${data.length === 1 ? "DESTINATION" : "DESTINATIONS"}`;

    // Jika data kosong
    if (data.length === 0) {

        const keyword = searchInput.value.trim();
        emptyMessage.textContent = keyword
            ? `Destinasi wisata "${keyword}" tidak ditemukan.`
            : "Destinasi wisata tidak ditemukan.";

        const resetButton = document.createElement("button");
        resetButton.type = "button";
        resetButton.className = "detail-btn reset-btn";
        resetButton.textContent = "Tampilkan semua destinasi";
        resetButton.style.display = "block";
        resetButton.style.margin = "20px auto 0";
        resetButton.addEventListener("click", () => {
            searchInput.value = "";
            categoryFilter.value = "all";
            filterDestinations();
            searchInput.focus();
        });
        emptyMessage.appendChild(resetButton);

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";


    // Membuat kartu destinasi
    data.forEach((item) => {

        const card = document.createElement("article");

        card.className = "destination-card";

        card.innerHTML = `

           <div class="card-image-wrapper">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="destination-image"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=Foto+Wisata'"
                >

            </div>

            <div class="card-content">

                <span class="card-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <p class="card-location">
                    📍 ${item.location}
                </p>

                <p class="card-description">
                    ${shortenText(item.description, 100)}
                </p>

                <button class="detail-btn" type="button">
                    Explore More →
                </button>

            </div>

        `;


        // Tombol detail dan foto kartu
        const detailButton =
            card.querySelector(".detail-btn");

        const cardImage =
            card.querySelector(".destination-image");

        detailButton.setAttribute("aria-label", `Explore More: ${item.name}`);
        detailButton.addEventListener("click", () => showDetail(item));
        cardImage.addEventListener("click", () => {
            detailButton.focus({ preventScroll: true });
            showDetail(item);
        });


        destinationList.appendChild(card);

    });

}


/* ========================================
   4. FITUR PENCARIAN DAN FILTER
======================================== */

function filterDestinations() {

    try {
        localStorage.setItem("lastSearchKeyword", searchInput.value);
    } catch (error) {
        // Penyimpanan diblokir: pencarian tetap berjalan
    }

    const keyword =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;


    const filteredData = destinations.filter((item) => {

        const searchableText =
            `${item.name} ${item.location} ${item.category} ${item.description}`.toLowerCase();

        // Setiap kata harus ditemukan, urutannya bebas
        const matchKeyword =
            keyword.split(/\s+/).every((word) => searchableText.includes(word));


        const matchCategory =

            selectedCategory === "all" ||

            item.category === selectedCategory;


        return matchKeyword && matchCategory;

    });


    displayDestinations(filteredData);

}


// Kembalikan kata kunci pencarian terakhir
try {
    searchInput.value = localStorage.getItem("lastSearchKeyword") || "";
} catch (error) {
    searchInput.value = "";
}

// Event pencarian
searchInput.addEventListener(
    "input",
    filterDestinations
);


searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && searchInput.value) {
        event.preventDefault();
        searchInput.value = "";
        filterDestinations();
    }
});


// Event filter kategori
categoryFilter.addEventListener(
    "change",
    filterDestinations
);


/* ========================================
   5. DETAIL DESTINASI / MODAL
======================================== */

let lastFocused = null;

function showDetail(item) {

    lastFocused = document.activeElement;

    // Foto
    const modalImage = document.getElementById("modalImage");
    modalImage.onerror = () => {
        modalImage.onerror = null;
        modalImage.src = "https://placehold.co/600x400?text=Foto+Wisata";
    };

    document.getElementById("modalImage").src =
        item.image;

    document.getElementById("modalImage").alt =
        item.name;


    // Informasi
    document.getElementById("modalCategory").textContent =
        item.category;

    document.getElementById("modalName").textContent =
        item.name;

    document.getElementById("modalLocation").textContent =
        "📍 " + item.location;

    document.getElementById("modalDescription").textContent =
        item.description;

    document.getElementById("modalTips").textContent =
        item.tips;


    // Google Maps
    const mapsButton =
        document.getElementById("modalMaps");

    mapsButton.href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(item.name + " " + item.location);

    let shareWaButton = document.getElementById("modalShareWa");
    if (!shareWaButton) {
        shareWaButton = document.createElement("a");
        shareWaButton.id = "modalShareWa";
        shareWaButton.target = "_blank";
        shareWaButton.rel = "noopener noreferrer";
        shareWaButton.className = "btn-secondary";
        shareWaButton.classList.add("share-wa");
        shareWaButton.textContent = "Bagikan ke WhatsApp →";
        mapsButton.parentNode.appendChild(shareWaButton);
    }
    const shareText = `Yuk liburan ke ${item.name} (${item.location})! ${item.description}\nLokasi: ${mapsButton.href}`;
    shareWaButton.href = "https://wa.me/?text=" + encodeURIComponent(shareText);

    // Menampilkan modal
    detailModal.style.display = "flex";
    closeModal.focus();
    detailModal.querySelector(".modal-content").scrollTop = 0;

    document.body.style.overflow = "hidden";
    document.title = `${item.name} | Explore Lampung`;

}


// Fungsi menutup modal
function hideDetail() {
    if (detailModal.style.display !== "flex") return;

    detailModal.style.display = "none";
    if (lastFocused) lastFocused.focus();
    document.body.style.overflow = "auto";
    document.title = "Explore Lampung | Discover Hidden Paradise";
}


// Tombol close
closeModal.addEventListener("click", hideDetail);


// Klik bagian luar modal
let pressedOnBackdrop = false;

detailModal.addEventListener("mousedown", (event) => {
    pressedOnBackdrop = event.target === detailModal;
});

detailModal.addEventListener("click", (event) => {

    if (event.target === detailModal && pressedOnBackdrop) {

        hideDetail();

    }

});


// Tombol Tab hanya berputar di dalam jendela detail
detailModal.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusable = detailModal.querySelectorAll("button, a[href]");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const edge = event.shiftKey ? first : last;

    if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    }
});


// Menutup modal dengan tombol ESC
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        hideDetail();

    }

});

/* ========================================
   6. RESPONSIVE NAVIGATION
======================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");

document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove("active");
    }
});

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        menuToggle.focus();
    }
});

// Selaraskan status menu untuk pembaca layar
new MutationObserver(() => {
    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
}).observe(navMenu, { attributes: true, attributeFilter: ["class"] });

window.matchMedia("(min-width: 601px)").addEventListener("change", (event) => {
    if (event.matches) navMenu.classList.remove("active");
});

// Menutup menu ketika link diklik
const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* ========================================
   7. ACTIVE NAVIGATION
======================================== */

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
    } else {
        navbar.style.boxShadow = "0 2px 15px rgba(0, 0, 0, 0.04)";
    }
});
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 150;
    const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    sections.forEach((sec) => {
        const inView = atBottom
            ? sec === sections[sections.length - 1]
            : scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight;
        if (inView) {
            navLinks.forEach((link) => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sec.id}`) {
                    link.classList.add("active");
                }
            });
        }
    });
});

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((nav) => {

            nav.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// aria-current mengikuti menu yang aktif
function updateCurrentLink() {
    navLinks.forEach((link) => {
        if (link.classList.contains("active")) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

const currentLinkObserver = new MutationObserver(updateCurrentLink);
navLinks.forEach((link) => {
    currentLinkObserver.observe(link, { attributes: true, attributeFilter: ["class"] });
});
updateCurrentLink();


/* ========================================
   8. MENAMPILKAN DATA AWAL
======================================== */

document.addEventListener("keydown", (event) => {
    if (event.key === "/" &&
        !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.target.closest("input, textarea, select") &&
        document.activeElement !== searchInput &&
        detailModal.style.display !== "flex") {
        event.preventDefault();
        searchInput.focus();
    }
});

filterDestinations();

console.log("Explore Lampung berhasil dijalankan!");
console.log("Jumlah destinasi:", destinations.length);

// Tahun footer mengikuti tahun berjalan
document.getElementById("footerYear").textContent = new Date().getFullYear();
