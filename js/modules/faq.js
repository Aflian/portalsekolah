function toggleFaq(idx) {
    const body = document.getElementById('faq-body-' + idx);
    const icon = document.getElementById('faq-icon-' + idx);
    if (body && icon) {
        body.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    }
}
