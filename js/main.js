/* =========================================================
   Eryaman Acil Kurs — Site Etkileşimleri
   1. Mobil menü          6. Geri sayım
   2. Program filtreleme  9. Galeri + lightbox
   3. Net hesaplayıcı    10. Duyuru pencereleri
   4. S.S.S. akordeon    11. Açık/Kapalı durumu
   5. Ön kayıt formu     12. Sayaçlar, animasyon, yukarı çık, aktif menü
   ========================================================= */

const KURUM = {
    telefon: '03122811005',
    formEmail: 'acilkursinfo@gmail.com',  // Ön kayıt formlarının geleceği e-posta adresi (bilgi amaçlı)
    web3formsKey: '',                      // web3forms.com'dan bu e-postaya gelen Access Key
    whatsapp: '905468177112',   // WhatsApp hattı farklıysa burayı değiştirin (ülke kodu ile, başında + olmadan)
    acilis: 9,                  // 09:00
    kapanis: 22,                // 22:00
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- 1. Mobil Menü ---------- */
const mobileMenuBtn = $('#mobile-menu-btn');
const mobileMenu = $('#mobile-menu');

function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.innerHTML = open
        ? '<i class="fa-solid fa-xmark text-xl"></i>'
        : '<i class="fa-solid fa-bars text-xl"></i>';
}
mobileMenuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
$$('.mobile-link').forEach(link => link.addEventListener('click', () => setMenu(false)));

/* ---------- 2. Program Filtreleme ---------- */
const filterBtns = $$('.filter-btn');
const programCards = $$('.program-card');
const ACTIVE = ['bg-carbon-900', 'text-sun-400', 'shadow-md', 'font-extrabold'];
const PASSIVE = ['bg-white', 'text-carbon-900', 'border', 'border-sun-300', 'font-bold'];

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => { b.classList.remove(...ACTIVE); b.classList.add(...PASSIVE); });
        btn.classList.remove(...PASSIVE);
        btn.classList.add(...ACTIVE);

        const filter = btn.dataset.filter;
        programCards.forEach(card => {
            card.classList.toggle('hidden', !(filter === 'all' || card.dataset.category === filter));
        });
    });
});

// Herhangi bir "data-program" bağlantısı tıklanınca formdaki seçimi ayarla
$$('[data-program]').forEach(el => {
    el.addEventListener('click', () => {
        const select = $('#program-select');
        if (select && [...select.options].some(o => o.value === el.dataset.program)) {
            select.value = el.dataset.program;
        }
    });
});

/* ---------- 3. YKS (TYT) & LGS Puan Hesaplayıcı ---------- */
let currentExam = 'tyt';

const examConfigs = {
    tyt: [
        { id: 'turkce', label: 'Türkçe (40 Soru)', max: 40, defaultNet: 28, weight: 3.3 },
        { id: 'matematik', label: 'Temel Matematik (40 Soru)', max: 40, defaultNet: 22, weight: 3.3 },
        { id: 'sosyal', label: 'Sosyal Bilimler (20 Soru)', max: 20, defaultNet: 13, weight: 3.4 },
        { id: 'fen', label: 'Fen Bilimleri (20 Soru)', max: 20, defaultNet: 11, weight: 3.4 },
    ],
    lgs: [
        { id: 'lgs_turkce', label: 'Türkçe (20 Soru)', max: 20, defaultNet: 16, weight: 4.35 },
        { id: 'lgs_mat', label: 'Matematik (20 Soru)', max: 20, defaultNet: 13, weight: 4.35 },
        { id: 'lgs_fen', label: 'Fen Bilimleri (20 Soru)', max: 20, defaultNet: 15, weight: 4.35 },
        { id: 'lgs_inkilap', label: 'İnkılap / Din / İng. (30 Soru)', max: 30, defaultNet: 24, weight: 1.75 },
    ],
};

const TAB_ON = 'calc-tab px-5 py-2 rounded-xl font-extrabold text-sm bg-sun-400 text-carbon-950 transition-all';
const TAB_OFF = 'calc-tab px-5 py-2 rounded-xl font-bold text-sm bg-white/10 text-slate-200 hover:bg-white/20 transition-all';

function switchCalcTab(exam) {
    currentExam = exam;
    $('#tab-tyt').className = exam === 'tyt' ? TAB_ON : TAB_OFF;
    $('#tab-lgs').className = exam === 'lgs' ? TAB_ON : TAB_OFF;
    renderCalcInputs();
    calculateScore();
}
$$('[data-exam]').forEach(btn => btn.addEventListener('click', () => switchCalcTab(btn.dataset.exam)));

function renderCalcInputs() {
    $('#calc-inputs').innerHTML = examConfigs[currentExam].map(sub => `
        <div class="p-3.5 rounded-2xl bg-sun-50 border border-sun-200">
            <div class="flex justify-between items-center mb-2">
                <label for="${sub.id}" class="font-extrabold text-sm text-carbon-950">${sub.label}</label>
                <span id="${sub.id}-val" class="px-2.5 py-0.5 rounded-lg bg-carbon-900 text-sun-400 font-extrabold text-xs">${sub.defaultNet} Net</span>
            </div>
            <input type="range" id="${sub.id}" data-calc min="0" max="${sub.max}" step="0.5" value="${sub.defaultNet}"
                class="w-full accent-carbon-900 cursor-pointer h-2 bg-sun-300 rounded-lg">
        </div>
    `).join('');

    $$('[data-calc]').forEach(input => input.addEventListener('input', () => {
        $(`#${input.id}-val`).textContent = `${input.value} Net`;
        calculateScore();
    }));
}

function calculateScore() {
    const subjects = examConfigs[currentExam];
    let totalNet = 0;
    let rawScore = currentExam === 'tyt' ? 100 : 190;

    subjects.forEach(sub => {
        const el = document.getElementById(sub.id);
        const net = el ? parseFloat(el.value) : sub.defaultNet;
        totalNet += net;
        rawScore += net * sub.weight;
    });

    $('#calc-score').textContent = Math.min(500, rawScore).toFixed(2);
    $('#calc-total-net').textContent = totalNet.toFixed(2);

    const advice = $('#calc-advice');
    const box = (icon, title, text) =>
        `<strong class="block mb-1 text-carbon-950"><i class="fa-solid ${icon} mr-1"></i> ${title}</strong> ${text}`;

    if (currentExam === 'tyt') {
        if (totalNet >= 85) {
            advice.innerHTML = box('fa-trophy text-gold-600', 'Derece Hedefi:', 'Harika bir seviye! Türkiye Geneli denemelerimiz ve AYT odaklı VIP koçluk programımızla ilk 10 bin hedefini garantileyebilirsin.');
        } else if (totalNet >= 55) {
            advice.innerHTML = box('fa-lightbulb text-gold-600', 'Gelişim Potansiyeli Yüksek:', "Temelin sağlam! 22:00'ye kadar açık kütüphanemiz ve birebir soru çözüm masalarımızla +20 net artış sağlayabiliriz.");
        } else {
            advice.innerHTML = box('fa-rocket text-carbon-900', 'Acil Hızlandırma Planı:', '8-12 kişilik VIP sınıflarımızda konu eksiklerini sıfırdan kapatarak netlerini kısa sürede 65+ bandına taşıyalım.');
        }
    } else if (totalNet >= 72) {
        advice.innerHTML = box('fa-trophy text-gold-600', 'Fen Lisesi Rotası:', "Çok güçlü bir başlangıç! Yeni nesil zorluk seviyesi yüksek LGS kamplarımızla %1'lik dilime odaklanalım.");
    } else {
        advice.innerHTML = box('fa-lightbulb text-gold-600', 'LGS Başarı Stratejisi:', 'Yeni nesil Matematik ve Fen soru çözüm teknikleriyle netlerini hızla yukarı taşıyabiliriz.');
    }
}

renderCalcInputs();
calculateScore();

/* ---------- 4. S.S.S. Akordeon ---------- */
const faqItems = $$('.faq-item');
faqItems.forEach(item => {
    const btn = $('.faq-btn', item);
    const content = $('.faq-content', item);
    btn.addEventListener('click', () => {
        const isOpen = !content.classList.contains('hidden');
        faqItems.forEach(other => {
            $('.faq-content', other).classList.add('hidden');
            $('.faq-btn i', other).classList.remove('rotate-180');
            $('.faq-btn', other).setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
            content.classList.remove('hidden');
            $('i', btn).classList.add('rotate-180');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
});

/* ---------- 5. Ön Kayıt Formu ----------
   Başvurular Web3Forms (web3forms.com) üzerinden acilkursinfo@gmail.com adresine e-posta olarak gelir.
   Access Key, web3forms.com'da bu e-posta adresi girilerek alınır ve yukarıdaki KURUM.web3formsKey'e yazılır.
   Sunucu 15 saniye içinde yanıt vermezse ziyaretçiye WhatsApp / telefon seçeneği gösterilir. */
const leadForm = $('#lead-form');
const formSuccess = $('#form-success');
const submitBtn = $('button[type="submit"]', leadForm);
const submitBtnHTML = submitBtn.innerHTML;

leadForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#student-name').value.trim();
    const program = $('#program-select').value;
    const phone = $('#phone-input').value.trim();
    const note = $('#note-input').value.trim();
    const pref = ($('input[name="contact-pref"]:checked') || {}).value || 'Telefon';
    const honey = ($('#form-honey') || {}).value || '';

    const msg = `Merhaba, Eryaman Acil Kurs ön kayıt talebi:\n• Ad Soyad: ${name}\n• Program: ${program}\n• Telefon: ${phone}\n• İletişim tercihi: ${pref}` + (note ? `\n• Not: ${note}` : '');
    $('#success-wa').href = `https://wa.me/${KURUM.whatsapp}?text=${encodeURIComponent(msg)}`;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gönderiliyor...';

    let sent = false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
        if (!KURUM.web3formsKey) throw new Error('Web3Forms anahtarı girilmemiş');
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: KURUM.web3formsKey,
                subject: `Yeni Ön Kayıt: ${name} – ${program}`,
                from_name: 'Eryaman Acil Kurs Web Sitesi',
                botcheck: honey,
                'Ad Soyad': name,
                'Program': program,
                'Telefon': phone,
                'İletişim Tercihi': pref,
                'Mesaj': note || '-',
                'KVKK Onayı': 'Evet',
            }),
            signal: ctrl.signal,
        });
        const data = await res.json().catch(() => ({}));
        sent = res.ok && data.success === true;
    } catch (err) {
        sent = false;
    } finally {
        clearTimeout(timer);
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = submitBtnHTML;

    if (sent) {
        $('#success-title').textContent = 'Başvurunuz Alındı!';
        $('#success-detail').textContent =
            `Sayın ${name}, "${program}" başvurunuz bize ulaştı. Eğitim koordinatörümüz ${phone} numarasından (${pref}) en kısa sürede dönüş yapacaktır.`;
        leadForm.reset();
    } else {
        $('#success-title').textContent = 'Başvuru şu an iletilemedi';
        $('#success-detail').textContent =
            `Bağlantıda bir sorun oluştu. Bilgilerinizi aşağıdaki butonla WhatsApp'tan gönderebilir ya da bizi arayabilirsiniz.`;
    }
    formSuccess.classList.remove('hidden');
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* ---------- 6. Sınav Geri Sayımı ---------- */
const pad = n => String(n).padStart(2, '0');
function tickCountdowns() {
    const now = Date.now();
    $$('.countdown-card').forEach(card => {
        let diff = Math.max(0, new Date(card.dataset.target).getTime() - now);
        const d = Math.floor(diff / 86400000); diff %= 86400000;
        const h = Math.floor(diff / 3600000); diff %= 3600000;
        const m = Math.floor(diff / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        $('.cd-days', card).textContent = d;
        $('.cd-hours', card).textContent = pad(h);
        $('.cd-mins', card).textContent = pad(m);
        $('.cd-secs', card).textContent = pad(s);
    });
}
tickCountdowns();
setInterval(tickCountdowns, 1000);

/* ---------- 9. Galeri + Lightbox ---------- */
const lightbox = $('#lightbox');
$$('.gallery-item').forEach(item => {
    const img = $('img', item);
    // Fotoğraf dosyası yoksa resmi gizle, yer tutucu görünsün
    const dropImg = () => { img.remove(); item.classList.add('no-photo'); };
    if (img.complete && img.naturalWidth === 0) dropImg();
    else img.addEventListener('error', dropImg, { once: true });
    item.addEventListener('click', () => {
        const photo = $('img', item);
        if (!photo) return; // fotoğraf eklenmemişse büyütme yok
        $('#lightbox-img').src = photo.src;
        $('#lightbox-img').alt = photo.alt;
        $('#lightbox-caption').textContent = item.dataset.caption || '';
        lightbox.classList.remove('hidden');
    });
});
const closeLightbox = () => lightbox.classList.add('hidden');
lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Kütüphane videosu: ses aç/kapat
const kVideo = $('#kutuphane-video');
const soundBtn = $('#video-sound');
if (kVideo && soundBtn) {
    soundBtn.addEventListener('click', () => {
        kVideo.muted = !kVideo.muted;
        if (!kVideo.muted) kVideo.play();
        soundBtn.innerHTML = kVideo.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
        soundBtn.setAttribute('aria-label', kVideo.muted ? 'Sesi aç' : 'Sesi kapat');
    });
}

/* ---------- 10. Duyuru Pencereleri ---------- */
$$('[data-modal]').forEach(btn => btn.addEventListener('click', () => {
    const dlg = document.getElementById(btn.dataset.modal);
    if (dlg && dlg.showModal) dlg.showModal();
}));
$$('.news-modal').forEach(dlg => dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }));

/* ---------- 11. Açık / Kapalı Durumu ---------- */
(function openStatus() {
    const hour = new Date().getHours();
    const isOpen = hour >= KURUM.acilis && hour < KURUM.kapanis;
    const status = $('#open-status');
    const dot = $('#open-dot');
    if (!status) return;
    status.textContent = isOpen ? 'Açık' : 'Kapalı';
    status.classList.toggle('text-emerald-400', isOpen);
    status.classList.toggle('text-red-400', !isOpen);
    dot.classList.toggle('bg-emerald-400', isOpen);
    dot.classList.toggle('bg-red-400', !isOpen);
    dot.classList.toggle('animate-pulse', isOpen);
})();


/* ---------- 12. Sayaçlar, Animasyon, Yukarı Çık, Aktif Menü ---------- */
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.classList.contains('counter')) {
            const to = +el.dataset.to;
            const start = performance.now();
            const step = t => {
                const p = Math.min(1, (t - start) / 1200);
                el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        } else {
            el.classList.add('is-visible');
        }
        io.unobserve(el);
    });
}, { threshold: 0.15 });
$$('.reveal, .counter').forEach(el => io.observe(el));

const backToTop = $('#back-to-top');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 700);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Kaydırırken menüde bulunulan bölümü vurgula
const navLinks = $$('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(link => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) sectionObserver.observe(target);
});

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// Giriş pop-up'ı: Bursluluk Sınavı afişi (oturum başına bir kez gösterilir)
(() => {
    const popup = document.getElementById('burs-popup');
    if (!popup) return;
    const img = popup.querySelector('.burs-popup__img');
    const showFallback = () => popup.classList.add('no-img');
    if (img) {
        img.addEventListener('error', showFallback);
        if (img.complete && img.naturalWidth === 0) showFallback();
    }
    let seen = false;
    try { seen = sessionStorage.getItem('bursPopupSeen') === '1'; } catch (e) {}
    if (seen) return;
    const open = () => {
        popup.hidden = false;
        requestAnimationFrame(() => popup.classList.add('is-open'));
        document.body.style.overflow = 'hidden';
    };
    const close = () => {
        popup.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => { popup.hidden = true; }, 250);
        try { sessionStorage.setItem('bursPopupSeen', '1'); } catch (e) {}
    };
    popup.querySelectorAll('[data-burs-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !popup.hidden) close(); });
    setTimeout(open, 600);
})();
