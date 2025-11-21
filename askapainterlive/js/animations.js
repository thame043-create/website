// Reveal timeline items as they enter the viewport
(function(){
  if (typeof window === 'undefined') return;
  const items = document.querySelectorAll('.timeline-item');
  if (!items || !('IntersectionObserver' in window)){
    // fallback: reveal all
    items.forEach(i => i.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('visible');
        // optionally unobserve to keep DOM clean
        io.unobserve(entry.target);
      }
    })
  },{root:null,rootMargin:'0px 0px -10% 0px',threshold:0.08});

  items.forEach(i=>io.observe(i));
})();
