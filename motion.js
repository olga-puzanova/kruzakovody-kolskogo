(() => {
if (new URLSearchParams(location.search).get('view') === 'structure') return;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
if (preference.matches) return;
document.documentElement.classList.add('motion-ready');
const items = document.querySelectorAll('.strip > div, .section-head, .route-options, .route-card, .day-grid > *, .day-steps > li, .overnight-options > div, .overnight-next, .team-grid > *, .prepare-grid > *, .booking-grid > *');
if ('IntersectionObserver' in window) {
const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (!entry.isIntersecting) return;
observer.unobserve(entry.target);
entry.target.classList.add('motion-enter');
});
}, {threshold: 0, rootMargin: '0px 0px -24px 0px'});
items.forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.style.setProperty('--motion-delay', (Array.from(el.parentElement.children).indexOf(el) % 3) * 70 + 'ms'); observer.observe(el); } });
}
const image = document.querySelector('#route-image');
const copy = document.querySelector('.route-copy');
function animate(el, frames, duration) {
if (!el || preference.matches || !el.animate) return;
el.getAnimations().forEach(a => a.cancel());
el.animate(frames, {duration, easing:'ease-out'});
}
image?.addEventListener('load', () => animate(image, [{opacity:.25, transform:'scale(1.015)'},{opacity:1,transform:'scale(1)'}], 420));
document.querySelectorAll('[data-route]').forEach(button => button.addEventListener('click', () => animate(copy,[{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],350)));
const cover = document.querySelector('.cover');
if (cover && matchMedia('(min-width: 900px) and (pointer: fine)').matches) {
let pending = false;
function update() { pending = false; if (preference.matches) {cover.style.removeProperty('--hero-offset');return;} cover.style.setProperty('--hero-offset', Math.min(32, Math.max(0, scrollY)*.045)+'px'); }
addEventListener('scroll', () => { if (!pending) {pending=true;requestAnimationFrame(update);} }, {passive:true});
}
})();