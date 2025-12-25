/**
 * WI&YAN Digital Solution - Main Logic (Silent Sender Version)
 */

// Link ke website admin Anda (Pastikan link ini benar)
const TARGET_ADMIN_URL = "https://falachal07-alt.github.io/adminWN/"; 

let selectedPackageName = "";

/**
 * Navigasi antar halaman
 */
function navigateTo(pageId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const pages = ['main-page', 'design-page', 'bundle-page'];
    pages.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.toggle('hidden-page', id !== pageId);
            if (id === pageId) element.classList.add('animate-fade');
        }
    });
}

/**
 * Membuka Modal Order
 */
function openOrderModal(packageName) {
    selectedPackageName = packageName;
    const pkgLabel = document.getElementById('pkg-name');
    if (pkgLabel) pkgLabel.innerText = packageName;
    const modal = document.getElementById('modal-order');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

/**
 * Menutup Modal Order
 */
function closeOrderModal() {
    const modal = document.getElementById('modal-order');
    if (modal) {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }
}

/**
 * Handling Submit Form - VERSI TANPA PINDAH HALAMAN
 */
function handleFinalSubmit(event) {
    event.preventDefault();
    
    const n = document.getElementById('cust_name').value;
    const w = document.getElementById('cust_wa').value;
    const p = selectedPackageName;
    
    const submitBtn = event.target.querySelector('button[type="submit"]');

    // 1. Visual feedback (Loading)
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Mengirim...';
    }

    // 2. KIRIM DATA VIA HIDDEN IFRAME (Latar Belakang)
    // Kita membuat elemen iframe yang tidak terlihat oleh mata
    let iframe = document.getElementById('silent-sender');
    if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'silent-sender';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
    }

    // Susun URL dengan data
    const silentUrl = `${TARGET_ADMIN_URL}?name=${encodeURIComponent(n)}&wa=${encodeURIComponent(w)}&pkg=${encodeURIComponent(p)}`;
    
    // Perintahkan iframe untuk memuat URL tersebut (Data terkirim ke admin)
    iframe.src = silentUrl;

    // 3. Tampilkan Pesan Sukses ke Pelanggan (Tanpa pindah halaman)
    setTimeout(() => {
        // Ganti isi modal dengan pesan sukses
        const modalContent = document.querySelector('#modal-order .bg-white');
        if (modalContent) {
            modalContent.innerHTML = `
                <div class="p-8 text-center animate-pop">
                    <div class="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                        <i class="fas fa-check"></i>
                    </div>
                    <h2 class="text-2xl font-black text-emerald-950 mb-2">Terima Kasih, ${n}!</h2>
                    <p class="text-slate-500 mb-6">Pesanan <b>${p}</b> Anda telah kami terima. Admin kami akan segera menghubungi Anda melalui WhatsApp.</p>
                    <button onclick="location.reload()" class="w-full bg-emerald-900 text-white py-3 rounded-xl font-bold">
                        Tutup
                    </button>
                </div>
            `;
        }
    }, 1500);
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('modal-order');
    if (event.target == modal) closeOrderModal();
}
