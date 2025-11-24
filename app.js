// app.js - handles floating WhatsApp, contact form (mail fallback), gallery modal
document.addEventListener('DOMContentLoaded', function(){

  // Floating WhatsApp button behavior
  var wa = document.getElementById('whatsappFloat');
  if(wa){
    wa.addEventListener('click', function(){ window.open('https://wa.me/50246468585','_blank'); });
  }

  // Gallery modal (works on pages with gallery items)
  var items = document.querySelectorAll('.gallery-item');
  var modal = document.getElementById('galleryModal');
  var modalImg = document.getElementById('galleryModalImg');
  var close = document.getElementById('closeModal');

  items.forEach(function(it){
    it.addEventListener('click', function(){
      if(modal && modalImg){
        modalImg.src = it.src;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    });
  });

  if(close){
    close.addEventListener('click', function(){
      if(modal){
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  // Contact form simulation: Validate and open mailto as fallback
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var message = document.getElementById('message').value.trim();
      var status = document.getElementById('formStatus');

      if(!name || !phone || !message){
        status.textContent = 'Por favor completa todos los campos.';
        return;
      }

      // Try to open mail client as fallback
      var subject = encodeURIComponent('Contacto desde web - ' + name);
      var body = encodeURIComponent('Nombre: ' + name + '\\nTelefono: ' + phone + '\\n\\nMensaje:\\n' + message);
      var mailto = 'mailto:info@codigo9.com?subject=' + subject + '&body=' + body;
      window.location.href = mailto;
      status.textContent = 'Abriendo tu cliente de correo...';
    });
  }

});
