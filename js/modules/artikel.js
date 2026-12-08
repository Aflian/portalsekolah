// Buka Halaman Penuh Baca Cerita / Berita (Full Page)
function openArticlePage(index) {
    const art = cmsArticles[index];
    if (!art) return;

    document.getElementById('page-article-category').innerText = art.category;
    document.getElementById('page-article-category-top').innerText = art.category;
    document.getElementById('page-article-title').innerText = art.title;
    document.getElementById('page-article-date').innerText = art.date;
    document.getElementById('page-article-body').innerHTML = art.content;

    const plainText = art.content.replace(/<[^>]*>/g, ' ').trim();
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(wordCount / 180));
    document.getElementById('page-article-readtime').innerText = `${mins} Menit Baca`;

    const coverEl = document.getElementById('page-article-cover');
    if (art.image) {
        coverEl.style.backgroundImage = `linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.15)), url('${art.image}')`;
        coverEl.style.backgroundSize = 'cover';
        coverEl.style.backgroundPosition = 'center';
    } else {
        coverEl.style.backgroundImage = '';
    }

    const relatedContainer = document.getElementById('related-articles-list');
    relatedContainer.innerHTML = cmsArticles.map((item, idx) => {
        const isCurrent = idx === index;
        return `
            <div onclick="openArticlePage(${idx})" class="group cursor-pointer p-2.5 -mx-2.5 rounded-xl transition ${isCurrent ? 'bg-muh-light/70 border border-muh-green/20' : 'hover:bg-slate-50'}">
                <div class="flex items-start gap-3">
                    <div class="w-16 h-14 rounded-lg bg-muh-dark text-muh-gold overflow-hidden shrink-0 flex items-center justify-center">
                        ${item.image 
                            ? `<img src="${item.image}" alt="Thumb" class="w-full h-full object-cover">` 
                            : `<i class="fa-solid fa-newspaper text-base"></i>`}
                    </div>
                    <div class="flex-1 min-w-0">
                        <span class="text-[10px] font-bold text-muh-green block">${item.category}</span>
                        <h4 class="text-xs font-bold text-slate-900 group-hover:text-muh-green transition line-clamp-2 mt-0.5">${item.title}</h4>
                        <span class="text-[10px] text-slate-400 mt-1 block">${item.date}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    switchView('artikel');
}

function copyArticleLink() {
    const title = document.getElementById('page-article-title').innerText;
    const tempInput = document.createElement('input');
    tempInput.value = `${title} - Portal SMP Muhammadiyah Bangkinang Kota`;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Tautan cerita berhasil disalin ke clipboard!');
}
