(() => {
const modal=document.querySelector('.social-dialog');let opener;
document.querySelectorAll('.social-item').forEach(link=>link.addEventListener('click',event=>{
if(!modal.showModal)return;event.preventDefault();opener=link;
modal.querySelector('[data-social-icon]').replaceChildren(link.querySelector('.social-icon').cloneNode(true));
modal.querySelector('h2').textContent=link.dataset.platform;
modal.querySelector('[data-social-description]').textContent=link.dataset.description;
modal.querySelector('[data-social-visit]').href=link.href;
modal.showModal();
}));
modal.querySelector('.social-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>opener?.focus());
})();