
    // Validação simples + toast de sucesso (demo)
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    const btn = document.getElementById('submitBtn');

    function showToast(msg){
      toast.textContent = msg;
      toast.style.display = 'block';
      toast.style.opacity = '0';
      toast.animate([{opacity:0, transform:'translateY(8px)'}, {opacity:1, transform:'translateY(0)'}], {duration:220, fill:'forwards', easing:'ease-out'});
      setTimeout(() => {
        toast.animate([{opacity:1}, {opacity:0}], {duration:220, fill:'forwards'});
        setTimeout(() => toast.style.display = 'none', 230);
      }, 2800);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!form.reportValidity()) return;
      btn.disabled = true;
      btn.textContent = 'Enviando…';
      // Simula requisição
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Send message';
        form.reset();
        showToast('Mensagem enviada!');
      }, 800);
    });
