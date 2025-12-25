/**
 * WI&YAN Digital Solution - Main Logic (Updated for Connection)
 */

// 1. ISI ALAMAT FILE ADMIN ANDA DI SINI
const TARGET_REDIRECT_URL = "admin.html";window.location.href = `admin.html?name=${encodeURIComponent(n)}&wa=${encodeURIComponent(w)}&pkg=${encodeURIComponent(currentPkg)}`;

let selectedPackageName = "";

/**
 * Navigasi antar halaman (SPA Style)
 */
function navigateTo(pageId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const pages = ['main-page', 'design-page', 'bundle-page'];
    
    pages.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            if (id === pageId) {
                element.classList.remove('hidden-page');
                element.classList.add('animate-fade');
            } else {
                element.classList.add('hidden-page');
            }
        }
    });
}

/**
 * Membuka Modal Order
 */
function openOrderModal(packageName) {
    selectedPackageName = packageName;
    
    // Set teks paket di modal
    const pkgLabel = document.getElementById('pkg-name');
    if (pkgLabel) pkgLabel.innerText = packageName;
    
    // Tampilkan modal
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
 * Handling Submit Form
 */
function handleFinalSubmit(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('cust_name').value;
    const waInput = document.getElementById('cust_wa').value;
    const submitBtn = event.target.querySelector('button[type="submit"]');

    // Visual feedback
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Memproses...';
    }

    /**
     * PENTING: Nama parameter harus sesuai dengan yang dibaca script.js admin:
     * - name
     * - wa
     * - pkg
     */
    const finalUrl = `${TARGET_REDIRECT_URL}?name=${encodeURIComponent(nameInput)}&wa=${encodeURIComponent(waInput)}&pkg=${encodeURIComponent(selectedPackageName)}`;

    // Redirect otomatis ke website admin
    setTimeout(() => {
        window.location.href = finalUrl;
    }, 800);
}

// Menutup modal jika user klik di area luar box putih
window.onclick = function(event) {
    const modal = document.getElementById('modal-order');
    if (event.target == modal) {
        closeOrderModal();
    }
}