const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

document.querySelectorAll('[data-service]').forEach(link=>{
  link.addEventListener('click',()=>{
    document.getElementById('serviceSelect').value=link.dataset.service;
  });
});

document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  document.getElementById('success').classList.add('show');
  form.reset();
});
