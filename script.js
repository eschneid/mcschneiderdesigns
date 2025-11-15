// Gallery modal and simple contact handler
document.addEventListener('DOMContentLoaded',()=>{
  // year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // gallery modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalClose = document.getElementById('modalClose');
  const galleryImgs = document.querySelectorAll('.gallery-grid img');

  function openModal(src, alt){
    modalImg.src = src;
    modalImg.alt = alt || '';
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  galleryImgs.forEach(img=>{
    img.addEventListener('click', ()=>{
      const large = img.getAttribute('data-large') || img.src;
      openModal(large, img.alt);
    })
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=>{
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeModal();
  });

  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth'});
      }
    })
  });

  // contact form: open mailto with prefilled subject and body
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const project = document.getElementById('project').value.trim();
      const message = document.getElementById('message').value.trim();
      const subject = encodeURIComponent(`Quote request: ${project}`);
      const bodyLines = [`Name: ${name}`, `Email: ${email}`, `Project: ${project}`, '', message];
      const body = encodeURIComponent(bodyLines.join('\n'));
      // open mail client
      window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`;
    })
  }
});
