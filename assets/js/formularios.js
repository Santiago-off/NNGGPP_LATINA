/* =========================================================
   NNGG PP LATINA — Formularios (inscripciones / contacto)
   ---------------------------------------------------------
   Si CONFIG.formEndpoint tiene una URL (Formspree u otro),
   los formularios ENVÍAN de verdad por POST.
   Si está vacío, funcionan en MODO DEMO (validan y muestran
   un mensaje de éxito, pero no envían nada).
   ========================================================= */
(function(){
  "use strict";
  var C = window.CONFIG || {};

  /* Enviar un formulario. Devuelve una promesa. */
  window.enviarFormulario = function(datos){
    if(C.formEndpoint){
      return fetch(C.formEndpoint, {
        method:"POST",
        headers:{ "Accept":"application/json", "Content-Type":"application/json" },
        body: JSON.stringify(datos)
      }).then(function(r){ if(!r.ok) throw new Error("Error de envío"); return r.json().catch(function(){return {};}); });
    }
    // Modo demo: simula envío correcto
    return new Promise(function(res){ setTimeout(res, 500); });
  };

  /* Conecta un <form> con mensajes de éxito/error */
  window.conectarFormulario = function(form, opciones){
    opciones = opciones || {};
    var okBox = form.querySelector(".form-ok");
    var errBox = form.querySelector(".form-error");
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      if(okBox) okBox.style.display="none";
      if(errBox) errBox.style.display="none";
      var fd = new FormData(form);
      var datos = {}; fd.forEach(function(v,k){ datos[k]=v; });
      datos._asunto = opciones.asunto || "Formulario web NNGG Latina";
      var btn = form.querySelector('[type="submit"]');
      var txt = btn ? btn.textContent : "";
      if(btn){ btn.disabled=true; btn.textContent="Enviando..."; }
      enviarFormulario(datos).then(function(){
        form.reset();
        if(okBox){
          okBox.innerHTML = (C.formEndpoint ? "✅ ¡Recibido! Te contactaremos muy pronto." :
            "✅ Formulario válido (modo demostración). Configura <strong>CONFIG.formEndpoint</strong> en <em>datos.js</em> para recibir los envíos por correo.");
          okBox.style.display="block";
          okBox.scrollIntoView({behavior:"smooth",block:"center"});
        }
        if(typeof opciones.alEnviar==="function") opciones.alEnviar(datos);
      }).catch(function(){
        if(errBox){ errBox.textContent="❌ No se pudo enviar. Inténtalo de nuevo o escríbenos a "+(C.email||""); errBox.style.display="block"; }
      }).finally(function(){
        if(btn){ btn.disabled=false; btn.textContent=txt; }
      });
    });
  };

  /* Modal "Apuntarse a un evento" (usado en eventos.html) */
  window.abrirModalApuntarse = function(evento){
    var modal = document.getElementById("modal");
    var cont = document.getElementById("modalContenido");
    if(!modal || !cont || !evento) return;
    cont.innerHTML =
      '<h3>Apuntarme al evento</h3>'+
      '<p class="texto-suave" style="font-size:.95rem"><strong>'+esc(evento.titulo)+'</strong><br>'+
        (window.fechaLarga?fechaLarga(evento.fecha):evento.fecha)+' · '+esc(evento.hora)+' · '+esc(evento.lugar)+'</p>'+
      '<form class="formulario" id="formEvento" style="margin-top:1rem">'+
        '<input type="hidden" name="evento" value="'+esc(evento.titulo)+'">'+
        '<div class="campo"><label>Nombre <span class="req">*</span></label><input name="nombre" required></div>'+
        '<div class="fila-2">'+
          '<div class="campo"><label>Email <span class="req">*</span></label><input type="email" name="email" required></div>'+
          '<div class="campo"><label>Teléfono</label><input name="telefono"></div>'+
        '</div>'+
        '<div class="campo--check"><input type="checkbox" id="chkEv" required><label for="chkEv">Acepto que NNGG Latina trate mis datos para gestionar mi asistencia a este evento.</label></div>'+
        '<div class="form-ok"></div><div class="form-error"></div>'+
        '<button type="submit" class="btn btn--primario btn--bloque">Confirmar asistencia</button>'+
      '</form>';
    modal.classList.add("abierto");
    window.conectarFormulario(document.getElementById("formEvento"), { asunto:"Inscripción evento: "+evento.titulo });
  };

  /* Cierre genérico de modal para páginas que lo incluyan */
  document.addEventListener("DOMContentLoaded", function(){
    var modal = document.getElementById("modal");
    var cerrar = document.getElementById("cerrarModal");
    if(cerrar && modal) cerrar.addEventListener("click", function(){ modal.classList.remove("abierto"); });
    if(modal) modal.addEventListener("click", function(e){ if(e.target===modal) modal.classList.remove("abierto"); });
  });

})();
