// 20+ Destinations Database with Package Prices (IDR / orang)
const destinations = [
    { id: 1, name: "Raja Ampat", location: "Papua Barat", cat: "Bahari", price: 3850000, img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=600&q=80", desc: "Gugusan pulau karang karst dengan kekayaan hayati laut luar biasa." },
    { id: 2, name: "Candi Borobudur", location: "Magelang, Jawa Tengah", cat: "Heritage", price: 450000, img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80", desc: "Candi Buddha terbesar di dunia ciptaan masa Wangsa Syailendra." },
    { id: 3, name: "Gunung Bromo", location: "Probolinggo, Jawa Timur", cat: "Alam", price: 750000, img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80", desc: "Pesona kawah aktif dengan pemandangan sunrise Pananjakan yang legendaris." },
    { id: 4, name: "Ubud Bali", location: "Gianyar, Bali", cat: "Alam", price: 950000, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80", desc: "Pusat seni, kebudayaan, dan panorama sawah bertingkat Tegalalang." },
    { id: 5, name: "Labuan Bajo & Komodo", location: "Nusa Tenggara Timur", cat: "Bahari", price: 2950000, img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80", desc: "Habitat alami Komodo dan pantai pasir merah muda (Pink Beach)." },
    { id: 6, name: "Danau Toba", location: "Sumatera Utara", cat: "Alam", price: 1150000, img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80", desc: "Danau vulkanik raksasa dengan Pulau Samosir di bagian tengahnya." },
    { id: 7, name: "Kuliner Rendang Padang", location: "Sumatera Barat", cat: "Kuliner", price: 550000, img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80", desc: "Wisata kuliner otentik olahan daging kaya rempah khas Minangkabau." },
    { id: 8, name: "Candi Prambanan", location: "Yogyakarta", cat: "Heritage", price: 420000, img: "https://images.unsplash.com/photo-1609946782701-1b9134a36f1b?auto=format&fit=crop&w=600&q=80", desc: "Kompleks candi Hindu terbesar berarsitektur langsing nan megah." },
    { id: 9, name: "Kawah Ijen", location: "Banyuwangi, Jawa Timur", cat: "Alam", price: 680000, img: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80", desc: "Fenomena keajaiban api biru (Blue Fire) dan danau kawah asam." },
    { id: 10, name: "Taman Laut Bunaken", location: "Manado, Sulawesi Utara", cat: "Bahari", price: 1850000, img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80", desc: "Surga laut dengan keanekaragaman terumbu karang dan dinding koral." },
    { id: 11, name: "Tana Toraja", location: "Sulawesi Selatan", cat: "Heritage", price: 1450000, img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=600&q=80", desc: "Warisan kebudayaan ritual adat serta rumah berarsitektur Tongkonan." },
    { id: 12, name: "Gudeg Jogja", location: "DI Yogyakarta", cat: "Kuliner", price: 380000, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", desc: "Tur kuliner manis gurih nangka muda khas tradisi Keraton Yogyakarta." },
    { id: 13, name: "Kepulauan Derawan", location: "Kalimantan Timur", cat: "Bahari", price: 2350000, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", desc: "Danau ubur-ubur tanpa sengat dan penyu hijau raksasa." },
    { id: 14, name: "Gunung Rinjani", location: "Lombok, NTB", cat: "Alam", price: 1750000, img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", desc: "Puncak tertinggi kedua di Indonesia dengan pemandangan Segara Anak." },
    { id: 15, name: "Kota Tua Jakarta", location: "DKI Jakarta", cat: "Heritage", price: 290000, img: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=600&q=80", desc: "Kawasan peninggalan era kolonial dengan arsitektur klasik zaman dulu." },
    { id: 16, name: "Sate Lilit & Ayam Betutu", location: "Bali", cat: "Kuliner", price: 490000, img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80", desc: "Pengalaman kuliner bumbu genep kaya rempah aromatik khas Pulau Dewata." },
    { id: 17, name: "Wakatobi", location: "Sulawesi Tenggara", cat: "Bahari", price: 2750000, img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80", desc: "Pusat karang terumbu biota laut dunia dengan perairan super jernih." },
    { id: 18, name: "Ngarai Sianok", location: "Bukittinggi, Sumbar", cat: "Alam", price: 890000, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80", desc: "Lembah curam yang dikelilingi tebing hijau yang mempesona." },
    { id: 19, name: "Istana Maimun", location: "Medan, Sumatera Utara", cat: "Heritage", price: 350000, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80", desc: "Istana Kesultanan Deli berarsitektur perpaduan Melayu, Islam, dan Eropa." },
    { id: 20, name: "Pempek Palembang", location: "Sumatera Selatan", cat: "Kuliner", price: 410000, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", desc: "Tur olahan ikan gurih berpadu dengan kuah cuko manis asam pedas." }
];

const PACKAGE_OPTIONS = {
    "1d": { label: "1 Hari (Day Trip)", multiplier: 1.0 },
    "2d1n": { label: "2 Hari 1 Malam", multiplier: 1.75 },
    "3d2n": { label: "3 Hari 2 Malam (VIP)", multiplier: 2.5 }
};

// State
let currentSlide = 0;
let slideInterval = null;
let isPaused = false;
let selectedCategory = 'All';
let isPlaying = false;
let selectedPaymentMethod = 'qris';
let ordersHistory = [];
let currentOrderDraft = null;
let paymentTimerInterval = null;

// Format Rupiah helper
function formatRupiah(amount) {
    return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

// Toast Notification helper (non-blocking)
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const colors = {
        success: 'bg-emerald-900 text-white border-gold-400',
        error: 'bg-red-700 text-white border-red-400',
        info: 'bg-emerald-950 text-gold-300 border-gold-500/40'
    };
    const icons = {
        success: 'fa-circle-check text-gold-400',
        error: 'fa-triangle-exclamation text-red-200',
        info: 'fa-circle-info text-gold-400'
    };

    const toast = document.createElement('div');
    toast.className = `toast-enter flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold ${colors[type] || colors.info}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.25s ease';
        setTimeout(() => toast.remove(), 250);
    }, 3200);
}

// Automatic Carousel Logic
function startCarousel() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        if (!isPaused) {
            nextSlide();
        }
    }, 4000);
}

function showSlideIndex(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.dot-indicator');
    const progressEl = document.getElementById('carouselProgress');

    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.remove('opacity-0');
            slide.classList.add('opacity-100');
        } else {
            slide.classList.remove('opacity-100');
            slide.classList.add('opacity-0');
        }
    });

    indicators.forEach((dot, i) => {
        if (i === index) {
            dot.className = 'dot-indicator w-6 h-3 rounded-full bg-gold-400 transition-all';
        } else {
            dot.className = 'dot-indicator w-3 h-3 rounded-full bg-white/40 hover:bg-white transition-all';
        }
    });

    currentSlide = index;

    if (progressEl) {
        progressEl.classList.remove('animate-progress');
        void progressEl.offsetWidth;
        progressEl.classList.add('animate-progress');
    }
}

function nextSlide() {
    const slides = document.querySelectorAll('.carousel-slide');
    if (!slides.length) return;
    let newIndex = (currentSlide + 1) % slides.length;
    showSlideIndex(newIndex);
}

function goToSlide(index) {
    showSlideIndex(index);
    startCarousel();
}

function toggleCarouselPause() {
    isPaused = !isPaused;
    const btn = document.getElementById('pauseBtn');
    const progressEl = document.getElementById('carouselProgress');
    if (isPaused) {
        btn.innerHTML = `<i class="fa-solid fa-play text-xs"></i>`;
        if (progressEl) progressEl.classList.add('paused');
    } else {
        btn.innerHTML = `<i class="fa-solid fa-pause text-xs"></i>`;
        if (progressEl) progressEl.classList.remove('paused');
    }
}

// Welcome Gate Enter Function
function enterApp() {
    const gate = document.getElementById('welcomeGate');
    gate.classList.add('opacity-0');
    setTimeout(() => {
        gate.classList.add('hidden');
    }, 700);
    startCarousel();
}

// Navigation Tabs Handling
function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-emerald-800', 'text-white');
        btn.classList.add('text-emerald-900');
    });

    const activeNav = document.getElementById(`nav-${tabName}`);
    if (activeNav) {
        activeNav.classList.add('bg-emerald-800', 'text-white');
        activeNav.classList.remove('text-emerald-900');
    }

    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) mobileMenu.classList.add('hidden');
}

// Search & Filter System
function renderSearchResults(items) {
    const container = document.getElementById('searchResultsGrid');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center text-emerald-800/70">
                <i class="fa-solid fa-compass-drafting text-4xl mb-3 text-gold-600"></i>
                <p class="font-medium">Destinasi tidak ditemukan. Coba kata kunci lainnya.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="glass-card rounded-2xl overflow-hidden group hover:shadow-xl transition duration-300 border border-emerald-900/10 flex flex-col">
            <div class="h-48 overflow-hidden relative">
                <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <span class="absolute top-3 left-3 bg-emerald-900/90 backdrop-blur-md text-gold-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase border border-gold-400/30">
                    ${item.cat}
                </span>
                <span class="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full shadow">
                    ${formatRupiah(item.price)}<span class="font-normal text-[10px] text-emerald-700">/org</span>
                </span>
            </div>
            <div class="p-5 flex-grow flex flex-col justify-between gap-4">
                <div class="space-y-2">
                    <div class="flex items-center gap-1.5 text-xs text-gold-700 font-bold">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>${item.location}</span>
                    </div>
                    <h4 class="font-serif text-xl font-bold text-emerald-950">${item.name}</h4>
                    <p class="text-xs text-emerald-800/80 leading-relaxed">${item.desc}</p>
                </div>
                <button onclick="openOrderModal(${item.id})" class="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-gold-500 hover:to-gold-600 text-white hover:text-emerald-950 font-bold text-xs rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm">
                    <i class="fa-solid fa-calendar-check"></i>
                    <span>Pesan & Pilih Tanggal</span>
                </button>
            </div>
        </div>
    `).join('');
}

function handleSearch() {
    const query = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const filtered = destinations.filter(item => {
        const matchCategory = (selectedCategory === 'All') || (item.cat === selectedCategory);
        const matchQuery = item.name.toLowerCase().includes(query) || item.location.toLowerCase().includes(query);
        return matchCategory && matchQuery;
    });
    renderSearchResults(filtered);
}

function filterCategory(cat, btnEl) {
    selectedCategory = cat;
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.className = 'category-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 hover:bg-emerald-200 transition';
    });
    if (btnEl) {
        btnEl.className = 'category-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-800 text-white shadow transition';
    }
    handleSearch();
}

// Audio Player
function toggleAudio() {
    const audio = document.getElementById('bgmAudio');
    const btn = document.getElementById('bgmBtn');
    if (!audio || !btn) return;
    if (isPlaying) {
        audio.pause();
        btn.innerHTML = `<i class="fa-solid fa-music"></i>`;
        btn.classList.remove('bg-gold-500', 'text-emerald-950');
    } else {
        audio.play().catch(() => {
            showToast('Klik sekali lagi pada halaman untuk memutar audio.', 'info');
        });
        btn.innerHTML = `<i class="fa-solid fa-volume-high"></i>`;
        btn.classList.add('bg-gold-500', 'text-emerald-950');
    }
    isPlaying = !isPlaying;
}

// Modals Logic: Video & Calculator
function openVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    iframe.src = "https://www.youtube.com/embed/52Gg9CqHBp8?autoplay=1";
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    iframe.src = "";
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openCalcModal() {
    const modal = document.getElementById('calcModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCalcModal() {
    const modal = document.getElementById('calcModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function calculateTripCost() {
    const persons = parseInt(document.getElementById('calcPersons').value) || 1;
    const days = parseInt(document.getElementById('calcDays').value) || 1;
    const hotelCost = parseInt(document.getElementById('calcHotel').value) || 500000;

    const totalHotel = hotelCost * days;
    const totalFoodAndTicket = (250000 * days) * persons;
    const totalCost = totalHotel + totalFoodAndTicket;

    const resultBox = document.getElementById('calcResult');
    const totalText = document.getElementById('calcTotalText');

    totalText.innerText = formatRupiah(totalCost);
    resultBox.classList.remove('hidden');
}

function proceedToOrderFromCalc() {
    const persons = Math.max(1, parseInt(document.getElementById('calcPersons').value) || 2);
    closeCalcModal();
    openOrderModal(destinations[0].id);
    const paxInput = document.getElementById('orderPersons');
    if (paxInput) {
        paxInput.value = persons;
        updateOrderSummary();
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// ==========================================
// ORDER, PILIH TANGGAL & PEMBAYARAN LANGSUNG
// ==========================================

function populateOrderDestinationSelect() {
    const select = document.getElementById('orderDestination');
    if (!select) return;
    select.innerHTML = destinations.map(d =>
        `<option value="${d.id}">${d.name} (${d.location}) — ${formatRupiah(d.price)}/org</option>`
    ).join('');
}

function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getTomorrowISO() {
    const tomorrow = new Date(Date.now() + 86400000);
    const y = tomorrow.getFullYear();
    const m = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const d = String(tomorrow.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function formatReadableDate(isoDate) {
    if (!isoDate) return '-';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const mIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
    return `${parseInt(parts[2], 10)} ${months[mIdx]} ${parts[0]}`;
}

function openOrderModal(destId = null) {
    const modal = document.getElementById('orderModal');
    if (!modal) return;

    populateOrderDestinationSelect();

    const destSelect = document.getElementById('orderDestination');
    if (destId && destSelect) {
        destSelect.value = String(destId);
    }

    const dateInput = document.getElementById('orderDate');
    if (dateInput) {
        const today = getTodayISO();
        dateInput.min = today;
        if (!dateInput.value || dateInput.value < today) {
            dateInput.value = getTomorrowISO();
        }
    }

    goToOrderStep(1, true);
    updateOrderSummary();

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    if (paymentTimerInterval) {
        clearInterval(paymentTimerInterval);
        paymentTimerInterval = null;
    }
}

function adjustOrderPersons(delta) {
    const input = document.getElementById('orderPersons');
    if (!input) return;
    const current = parseInt(input.value, 10) || 1;
    const nextVal = Math.max(1, Math.min(50, current + delta));
    input.value = nextVal;
    updateOrderSummary();
}

function getCalculatedOrderData() {
    const destId = parseInt(document.getElementById('orderDestination')?.value, 10) || 1;
    const dest = destinations.find(d => d.id === destId) || destinations[0];
    const pkgKey = document.getElementById('orderPackage')?.value || '1d';
    const pkg = PACKAGE_OPTIONS[pkgKey] || PACKAGE_OPTIONS['1d'];
    const persons = Math.max(1, parseInt(document.getElementById('orderPersons')?.value, 10) || 1);
    const departureDate = document.getElementById('orderDate')?.value || '';
    const fullName = (document.getElementById('orderName')?.value || '').trim();
    const email = (document.getElementById('orderEmail')?.value || '').trim();
    const phone = (document.getElementById('orderPhone')?.value || '').trim();
    const notes = (document.getElementById('orderNotes')?.value || '').trim();

    const unitPrice = Math.round(dest.price * pkg.multiplier);
    const subtotal = unitPrice * persons;
    const serviceFee = Math.round(subtotal * 0.02);
    const total = subtotal + serviceFee;

    return {
        dest,
        pkgKey,
        pkgLabel: pkg.label,
        persons,
        departureDate,
        fullName,
        email,
        phone,
        notes,
        unitPrice,
        subtotal,
        serviceFee,
        total
    };
}

function updateOrderSummary() {
    const data = getCalculatedOrderData();
    const setEl = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };

    setEl('summaryDestName', data.dest.name);
    setEl('summaryDateText', formatReadableDate(data.departureDate));
    setEl('summaryPkgText', `${data.pkgLabel} • ${data.persons} Orang`);
    setEl('summarySubtotal', formatRupiah(data.subtotal));
    setEl('summaryFee', formatRupiah(data.serviceFee));
    setEl('summaryTotal', formatRupiah(data.total));
    setEl('payAmountDisplay', formatRupiah(data.total));
}

function goToOrderStep(step, skipValidation = false) {
    if (step === 2 && !skipValidation) {
        const data = getCalculatedOrderData();
        if (!data.departureDate) {
            showToast('Silakan pilih tanggal keberangkatan terlebih dahulu.', 'error');
            return;
        }
        if (data.departureDate < getTodayISO()) {
            showToast('Tanggal keberangkatan tidak boleh di masa lalu.', 'error');
            return;
        }
        if (!data.fullName || data.fullName.length < 2) {
            showToast('Masukkan nama lengkap pemesan.', 'error');
            return;
        }
        if (!data.email || !data.email.includes('@')) {
            showToast('Masukkan alamat email yang valid untuk pengiriman e-tiket.', 'error');
            return;
        }
        if (!data.phone || data.phone.length < 8) {
            showToast('Masukkan nomor WhatsApp/HP yang aktif.', 'error');
            return;
        }
        currentOrderDraft = data;
        updatePaymentStepDetails();
        startPaymentCountdown();
    }

    [1, 2, 3].forEach(num => {
        const stepEl = document.getElementById(`orderStep${num}`);
        const badgeEl = document.getElementById(`stepIndicator${num}`);
        if (stepEl) {
            stepEl.classList.toggle('hidden', num !== step);
        }
        if (badgeEl) {
            if (num <= step) {
                badgeEl.className = 'flex items-center gap-1.5 text-xs font-bold text-emerald-950';
                badgeEl.querySelector('span').className = 'w-6 h-6 rounded-full bg-gold-500 text-emerald-950 flex items-center justify-center font-extrabold';
            } else {
                badgeEl.className = 'flex items-center gap-1.5 text-xs font-medium text-emerald-800/50';
                badgeEl.querySelector('span').className = 'w-6 h-6 rounded-full bg-emerald-100 text-emerald-800/60 flex items-center justify-center font-bold';
            }
        }
    });
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.pay-method-card').forEach(card => {
        card.classList.toggle('active', card.dataset.method === method);
    });

    ['qris', 'va', 'ewallet', 'card'].forEach(m => {
        const panel = document.getElementById(`payDetail-${m}`);
        if (panel) panel.classList.toggle('hidden', m !== method);
    });
}

function updatePaymentStepDetails() {
    if (!currentOrderDraft) return;
    document.getElementById('paySummaryTitle').innerText = `${currentOrderDraft.dest.name} (${currentOrderDraft.pkgLabel})`;
    document.getElementById('paySummaryMeta').innerText = `${formatReadableDate(currentOrderDraft.departureDate)} • ${currentOrderDraft.persons} Orang • ${currentOrderDraft.fullName}`;
    document.getElementById('payAmountDisplay').innerText = formatRupiah(currentOrderDraft.total);
    updateVANumber();
    selectPaymentMethod(selectedPaymentMethod);
}

function updateVANumber() {
    const bank = document.getElementById('vaBankSelect')?.value || 'BCA';
    const prefixes = { BCA: '3901', Mandiri: '8801', BNI: '8277', BRI: '1122' };
    const prefix = prefixes[bank] || '3901';
    const rand = String(Math.floor(10000000 + Math.random() * 89999999));
    const el = document.getElementById('vaNumberText');
    if (el) el.innerText = `${prefix} ${rand.slice(0, 4)} ${rand.slice(4)}`;
}

function startPaymentCountdown() {
    if (paymentTimerInterval) clearInterval(paymentTimerInterval);
    let seconds = 15 * 60;
    const timerEl = document.getElementById('paymentTimer');
    const renderTime = () => {
        const m = String(Math.floor(seconds / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        if (timerEl) timerEl.innerText = `${m}:${s}`;
    };
    renderTime();
    paymentTimerInterval = setInterval(() => {
        seconds = Math.max(0, seconds - 1);
        renderTime();
        if (seconds === 0) clearInterval(paymentTimerInterval);
    }, 1000);
}

function getPaymentMethodLabel() {
    if (selectedPaymentMethod === 'qris') return 'QRIS Instan';
    if (selectedPaymentMethod === 'va') {
        const bank = document.getElementById('vaBankSelect')?.value || 'BCA';
        return `Virtual Account ${bank}`;
    }
    if (selectedPaymentMethod === 'ewallet') {
        const ew = document.getElementById('ewalletSelect')?.value || 'GoPay';
        return `E-Wallet (${ew})`;
    }
    return 'Kartu Kredit / Debit';
}

function processInstantPayment() {
    if (selectedPaymentMethod === 'card') {
        const cardNum = (document.getElementById('cardNumberInput')?.value || '').replace(/\s+/g, '');
        const cardExp = (document.getElementById('cardExpiryInput')?.value || '').trim();
        const cardCvv = (document.getElementById('cardCvvInput')?.value || '').trim();
        if (cardNum.length < 12 || !cardExp || cardCvv.length < 3) {
            showToast('Lengkapi nomor kartu, masa berlaku, dan CVV dengan benar.', 'error');
            return;
        }
    }

    const payBtn = document.getElementById('confirmPayBtn');
    if (payBtn) {
        payBtn.disabled = true;
        payBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Memproses Pembayaran...`;
    }

    setTimeout(() => {
        if (paymentTimerInterval) {
            clearInterval(paymentTimerInterval);
            paymentTimerInterval = null;
        }

        const data = currentOrderDraft || getCalculatedOrderData();
        const code = `PWI-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
        const paidAt = new Date().toLocaleString('id-ID', {
            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        const orderRecord = {
            code,
            destName: data.dest.name,
            destLocation: data.dest.location,
            departureDate: data.departureDate,
            pkgLabel: data.pkgLabel,
            persons: data.persons,
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            notes: data.notes,
            paymentMethod: getPaymentMethodLabel(),
            total: data.total,
            paidAt,
            status: 'LUNAS'
        };

        ordersHistory.unshift(orderRecord);
        saveOrdersToStorage();
        updateOrdersBadge();
        renderReceiptStep3(orderRecord);

        if (payBtn) {
            payBtn.disabled = false;
            payBtn.innerHTML = `<i class="fa-solid fa-lock"></i> BAYAR SEKARANG`;
        }

        goToOrderStep(3, true);
        showToast(`Pembayaran berhasil! E-Tiket ${code} siap digunakan.`, 'success');
    }, 1000);
}

function renderReceiptStep3(order) {
    document.getElementById('receiptCode').innerText = order.code;
    document.getElementById('receiptDest').innerText = `${order.destName} (${order.destLocation})`;
    document.getElementById('receiptDate').innerText = formatReadableDate(order.departureDate);
    document.getElementById('receiptPackage').innerText = `${order.pkgLabel} • ${order.persons} Orang`;
    document.getElementById('receiptCustomer').innerText = `${order.fullName} (${order.phone})`;
    document.getElementById('receiptMethod').innerText = order.paymentMethod;
    document.getElementById('receiptPaidAt').innerText = order.paidAt;
    document.getElementById('receiptTotal').innerText = formatRupiah(order.total);
}

function copyBookingCode(codeText) {
    const text = codeText || document.getElementById('receiptCode')?.innerText || '';
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Kode booking ${text} disalin.`, 'success');
        }).catch(() => fallbackCopyText(text));
    } else {
        fallbackCopyText(text);
    }
}

function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showToast(`Kode booking ${text} disalin.`, 'success');
    } catch (e) {
        showToast('Gagal menyalin kode booking.', 'error');
    }
    document.body.removeChild(ta);
}

function saveOrdersToStorage() {
    try {
        localStorage.setItem('pwi_orders_v1', JSON.stringify(ordersHistory));
    } catch (e) {
        // Ignore storage restrictions
    }
}

function loadOrdersFromStorage() {
    try {
        const raw = localStorage.getItem('pwi_orders_v1');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) ordersHistory = parsed;
        }
    } catch (e) {
        ordersHistory = [];
    }
    updateOrdersBadge();
}

function updateOrdersBadge() {
    const badge = document.getElementById('ordersBadgeCount');
    if (!badge) return;
    if (ordersHistory.length > 0) {
        badge.innerText = ordersHistory.length;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function openOrdersHistoryModal() {
    const modal = document.getElementById('ordersHistoryModal');
    const list = document.getElementById('ordersHistoryList');
    if (!modal || !list) return;

    if (ordersHistory.length === 0) {
        list.innerHTML = `
            <div class="text-center py-10 space-y-3">
                <i class="fa-solid fa-ticket text-4xl text-gold-500/60"></i>
                <p class="text-sm text-emerald-800/80 font-medium">Belum ada pesanan tiket wisata.</p>
                <button onclick="closeOrdersHistoryModal(); openOrderModal(1);" class="px-5 py-2.5 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-900 transition">
                    Buat Pesanan Pertama
                </button>
            </div>
        `;
    } else {
        list.innerHTML = ordersHistory.map((ord, idx) => `
            <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1">
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 bg-emerald-800 text-gold-300 text-[10px] font-bold rounded-full">${ord.status}</span>
                        <span class="font-mono text-xs font-bold text-emerald-950">${ord.code}</span>
                    </div>
                    <h4 class="font-serif font-bold text-emerald-950">${ord.destName}</h4>
                    <p class="text-xs text-emerald-800/80">${formatReadableDate(ord.departureDate)} • ${ord.pkgLabel} (${ord.persons} org) • ${ord.paymentMethod}</p>
                </div>
                <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                    <span class="font-bold text-gold-700 text-sm">${formatRupiah(ord.total)}</span>
                    <button onclick="viewOrderTicket(${idx})" class="px-3 py-1.5 bg-white border border-emerald-900/15 hover:border-gold-500 text-emerald-900 text-xs font-bold rounded-lg transition">
                        Lihat E-Tiket
                    </button>
                </div>
            </div>
        `).join('');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeOrdersHistoryModal() {
    const modal = document.getElementById('ordersHistoryModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function viewOrderTicket(index) {
    const ord = ordersHistory[index];
    if (!ord) return;
    closeOrdersHistoryModal();
    const modal = document.getElementById('orderModal');
    renderReceiptStep3(ord);
    goToOrderStep(3, true);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Initial Initialization
window.onload = function() {
    showTab('home');
    renderSearchResults(destinations);
    populateOrderDestinationSelect();
    loadOrdersFromStorage();
};
