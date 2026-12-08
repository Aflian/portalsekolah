// =====================================================================
// CMS MODUL: QUILL.JS RICH TEXT EDITOR, UPLOAD GAMBAR, & KATEGORI
// =====================================================================
function initQuillEditor() {
    const container = document.getElementById('quill-editor-container');
    if (!quillEditor && container && typeof Quill !== 'undefined') {
        quillEditor = new Quill('#quill-editor-container', {
            theme: 'snow',
            placeholder: 'Tulis isi berita, pengumuman, atau artikel sekolah dengan format lengkap...',
            modules: {
                toolbar: [
                    [{ 'header': [2, 3, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    [{ 'align': [] }],
                    ['link', 'blockquote'],
                    ['clean']
                ]
            }
        });
    }
}

function renderCategoryControls() {
    // 1. Admin Category Badges
    const adminBadges = document.getElementById('admin-category-badges');
    if (adminBadges) {
        adminBadges.innerHTML = cmsCategories.map(cat => `
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muh-light text-muh-green font-bold text-xs border border-muh-green/20">
                <i class="fa-solid fa-tag text-[10px]"></i> ${cat}
            </span>
        `).join('');
    }

    // 2. Select Dropdown inside Add News Modal
    const catSelect = document.getElementById('news-cat-input');
    if (catSelect) {
        catSelect.innerHTML = cmsCategories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    }

    // 3. Public Homepage Category Filter Pills
    const publicFilters = document.getElementById('public-category-filters');
    if (publicFilters) {
        const allCats = ['Semua', ...cmsCategories];
        publicFilters.innerHTML = allCats.map(cat => {
            const isActive = activePublicCategory === cat;
            return `
                <button onclick="filterPublicNews('${cat}')" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition ${isActive ? 'bg-muh-green text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-muh-green'}">
                    ${cat}
                </button>
            `;
        }).join('');
    }
}

function handleAddCategory(e) {
    e.preventDefault();
    const input = document.getElementById('new-category-input');
    const val = input.value.trim();
    if (val && !cmsCategories.includes(val)) {
        cmsCategories.push(val);
        renderCategoryControls();
        input.value = '';
        showToast(`Kategori "${val}" berhasil ditambahkan!`);
    }
}

function previewNewsImage(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedNewsCoverUrl = e.target.result;
            document.getElementById('news-img-placeholder').classList.add('hidden');
            document.getElementById('news-img-preview-box').classList.remove('hidden');
            document.getElementById('news-img-name').innerText = file.name;
            document.getElementById('news-img-preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function openAddNewsModal() {
    renderCategoryControls();
    uploadedNewsCoverUrl = '';
    document.getElementById('news-img-placeholder').classList.remove('hidden');
    document.getElementById('news-img-preview-box').classList.add('hidden');
    document.getElementById('modal-add-news').classList.remove('hidden');
    initQuillEditor();
    if (quillEditor) quillEditor.setContents([]);
}

function handleAddNews(e) {
    e.preventDefault();
    const title = document.getElementById('news-title-input').value;
    const category = document.getElementById('news-cat-input').value;
    const richHtml = quillEditor ? quillEditor.root.innerHTML : '<p>Konten berita sekolah.</p>';
    const plainExcerpt = quillEditor ? quillEditor.getText().trim().substring(0, 140) + '...' : title;

    cmsArticles.unshift({
        title,
        category,
        date: '08 Desember 2026',
        image: uploadedNewsCoverUrl,
        excerpt: plainExcerpt,
        content: richHtml
    });

    renderAdminCmsList();
    renderPublicNews();
    closeModal('modal-add-news');
    e.target.reset();
    showToast('Artikel Rich Text & Gambar Cover berhasil diterbitkan ke Beranda!');
}

function renderAdminCmsList() {
    const list = document.getElementById('admin-cms-list');
    document.getElementById('admin-cms-count-badge').innerText = cmsArticles.length;

    list.innerHTML = cmsArticles.map((art, idx) => `
        <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50">
            <div class="flex items-start gap-3.5">
                <div class="w-16 h-12 rounded-lg bg-muh-light border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                    ${art.image 
                        ? `<img src="${art.image}" alt="Thumb" class="w-full h-full object-cover">` 
                        : `<i class="fa-solid fa-newspaper text-muh-green text-lg"></i>`}
                </div>
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <span class="px-2 py-0.5 rounded bg-muh-light text-muh-green text-[10px] font-bold">${art.category}</span>
                        <span class="text-[11px] text-slate-400">${art.date}</span>
                    </div>
                    <div class="font-bold text-slate-900 text-xs sm:text-sm">${art.title}</div>
                    <p class="text-xs text-slate-500 mt-0.5 line-clamp-1">${art.excerpt}</p>
                </div>
            </div>
            <div class="flex items-center gap-2 self-start sm:self-center shrink-0">
                <button onclick="openArticlePage(${idx})" class="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-white text-xs font-semibold text-slate-700">
                    Buka Halaman
                </button>
                <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">Published</span>
            </div>
        </div>
    `).join('');
}

function filterPublicNews(category) {
    activePublicCategory = category;
    renderCategoryControls();
    renderPublicNews();
}

function renderPublicNews() {
    const container = document.getElementById('public-news-container');
    if (!container) return;

    const filtered = activePublicCategory === 'Semua' 
        ? cmsArticles 
        : cmsArticles.filter(a => a.category === activePublicCategory);

    container.innerHTML = filtered.map((art) => {
        const originalIndex = cmsArticles.indexOf(art);
        const coverBlock = art.image 
            ? `<div class="h-44 relative overflow-hidden bg-slate-900">
                    <img src="${art.image}" alt="${art.title}" class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-300">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 flex flex-col justify-between">
                        <span class="self-start px-2.5 py-1 rounded-md bg-muh-gold text-muh-dark text-xs font-bold shadow-sm">${art.category}</span>
                        <span class="text-white text-xs font-medium"><i class="fa-regular fa-calendar mr-1.5"></i>${art.date}</span>
                    </div>
               </div>`
            : `<div class="h-44 bg-gradient-to-tr from-muh-dark to-muh-emerald p-5 flex flex-col justify-between relative">
                    <span class="self-start px-2.5 py-1 rounded-md bg-muh-gold text-muh-dark text-xs font-bold">${art.category}</span>
                    <i class="fa-solid fa-bullhorn text-white/20 text-6xl absolute right-4 bottom-3"></i>
                    <span class="text-white/90 text-xs font-medium"><i class="fa-regular fa-calendar mr-1.5"></i>${art.date}</span>
               </div>`;

        return `
            <article class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col group">
                <div onclick="openArticlePage(${originalIndex})" class="cursor-pointer">
                    ${coverBlock}
                </div>
                <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 onclick="openArticlePage(${originalIndex})" class="cursor-pointer font-bold text-slate-900 hover:text-muh-green transition text-base mb-2 line-clamp-2">${art.title}</h3>
                        <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">${art.excerpt}</p>
                    </div>
                    <button onclick="openArticlePage(${originalIndex})" class="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-muh-green hover:underline text-left">
                        Baca Cerita Selengkapnya <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

function openArticleReader(index) {
    const art = cmsArticles[index];
    if (!art) return;

    document.getElementById('reader-category').innerText = art.category;
    document.getElementById('reader-title').innerText = art.title;
    document.getElementById('reader-date').innerText = art.date;
    document.getElementById('reader-body').innerHTML = art.content;

    const coverContainer = document.getElementById('reader-cover-container');
    if (art.image) {
        coverContainer.style.backgroundImage = `linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.25)), url('${art.image}')`;
        coverContainer.style.backgroundSize = 'cover';
        coverContainer.style.backgroundPosition = 'center';
    } else {
        coverContainer.style.backgroundImage = '';
    }

    document.getElementById('modal-read-article').classList.remove('hidden');
}
