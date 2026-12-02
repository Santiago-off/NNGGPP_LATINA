/* =========================================================
   NNGG PP LATINA — Lógica del Foro
   ---------------------------------------------------------
   MODO DEMOSTRACIÓN (estático, sin servidor):
   - La LECTURA es pública (cualquiera ve los hilos).
   - La PUBLICACIÓN exige "identificarse" como miembro; en esta
     demo la identidad y los mensajes nuevos se guardan en el
     navegador (localStorage), sólo en este dispositivo.

   PARA LA VERSIÓN REAL necesitas un backend que:
     1) Autentique a los miembros (login real).
     2) Guarde los hilos en una base de datos compartida.
     3) Modere las publicaciones antes de hacerlas públicas.
   Opciones sencillas: Supabase, Firebase, un CMS headless,
   o incluso un foro alojado (Discourse) incrustado aquí.
   ========================================================= */
(function(){
  "use strict";
  var LS_USER = "nngg_foro_usuario";
  var LS_HILOS = "nngg_foro_hilos";

  function getUsuario(){ try{ return JSON.parse(localStorage.getItem(LS_USER)); }catch(e){ return null; } }
  function setUsuario(u){ try{ localStorage.setItem(LS_USER, JSON.stringify(u)); }catch(e){} }
  function cerrarSesion(){ try{ localStorage.removeItem(LS_USER); }catch(e){} }

  function getHilosLocales(){ try{ return JSON.parse(localStorage.getItem(LS_HILOS))||[]; }catch(e){ return []; } }
  function setHilosLocales(a){ try{ localStorage.setItem(LS_HILOS, JSON.stringify(a)); }catch(e){} }

  function todosLosHilos(){
    // Hilos de ejemplo + los creados en esta demo (primero los nuevos)
    return getHilosLocales().concat(window.HILOS_FORO||[]);
  }

  var filtroCat = "Todas";

  function render(){
    renderEstado();
    renderCategorias();
    renderHilos();
  }

  function renderEstado(){
    var u = getUsuario();
    var cont = document.getElementById("estadoSesion");
    if(u){
      cont.innerHTML = '<span class="avatar" style="display:inline-grid;vertical-align:middle;margin-right:.4rem">'+iniciales(u.nombre)+'</span>'+
        'Identificado como <strong>'+esc(u.nombre)+'</strong> '+
        '<button id="salir" style="background:none;border:0;color:var(--azul-pp);cursor:pointer;text-decoration:underline;font-size:.85rem">(salir)</button> '+
        '<span class="badge-demo">demo</span>';
      cont.querySelector("#salir").addEventListener("click", function(){ cerrarSesion(); render(); });
    } else {
      cont.innerHTML = '<span class="texto-suave">'+IC.ojo+' Estás viendo el foro en modo lectura pública.</span>';
    }
  }

  function renderCategorias(){
    var hilos = todosLosHilos();
    var cuenta = {};
    hilos.forEach(function(h){ cuenta[h.categoria]=(cuenta[h.categoria]||0)+1; });
    var cats = ["Todas"].concat(window.CATEGORIAS_FORO||[]);
    var ul = document.getElementById("listaCategorias");
    ul.innerHTML = cats.map(function(c){
      var n = c==="Todas" ? hilos.length : (cuenta[c]||0);
      var act = c===filtroCat ? 'style="font-weight:700;color:var(--azul-pp)"' : '';
      return '<li '+act+'><a href="#" data-cat="'+esc(c)+'" style="color:inherit">'+esc(c)+'</a><span class="cuenta">'+n+'</span></li>';
    }).join("");
    ul.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(ev){ ev.preventDefault(); filtroCat=a.getAttribute("data-cat"); render(); });
    });
  }

  function renderHilos(){
    var hilos = todosLosHilos().filter(function(h){ return filtroCat==="Todas"||h.categoria===filtroCat; });
    var cont = document.getElementById("listaHilos");
    if(!hilos.length){ cont.innerHTML='<p class="texto-suave">No hay publicaciones en esta categoría todavía.</p>'; return; }
    cont.innerHTML = hilos.map(function(h){
      return '<article class="hilo">'+
        '<div class="hilo__cab">'+
          '<span class="chip chip--nngg">'+esc(h.categoria)+'</span>'+
          '<span class="texto-suave" style="font-size:.8rem">'+(h.nuevo?'<span class="badge-demo">tu demo</span> ':'')+fechaLarga(h.fecha)+'</span>'+
        '</div>'+
        '<h3>'+esc(h.titulo)+'</h3>'+
        '<p class="texto-suave" style="margin-bottom:.6rem">'+esc(h.mensaje)+'</p>'+
        '<div class="hilo__autor"><span class="avatar">'+iniciales(h.autor)+'</span>'+esc(h.autor)+'</div>'+
        '<div class="hilo__pie">'+
          '<button data-accion="like">'+IC.corazon+' <span>'+(h.likes||0)+'</span></button>'+
          '<button data-accion="responder">'+IC.respuesta+' '+(h.respuestas||0)+' respuestas</button>'+
        '</div>'+
      '</article>';
    }).join("");
    cont.querySelectorAll('[data-accion]').forEach(function(b){
      b.addEventListener("click", function(){
        if(!getUsuario()){ abrirModalLogin("Para interactuar en el foro necesitas identificarte como miembro."); }
        else { alert("En esta demo las respuestas no se guardan. En la versión real se conectaría a la base de datos del foro."); }
      });
    });
  }

  /* ---------- Modal ---------- */
  var modal = document.getElementById("modal");
  var modalCont = document.getElementById("modalContenido");
  function abrirModal(html){ modalCont.innerHTML=html; modal.classList.add("abierto"); }
  function cerrarModal(){ modal.classList.remove("abierto"); }
  document.getElementById("cerrarModal").addEventListener("click", cerrarModal);
  modal.addEventListener("click", function(e){ if(e.target===modal) cerrarModal(); });

  function abrirModalLogin(mensaje){
    abrirModal(
      '<h3>'+IC.candado+' Identifícate como miembro</h3>'+
      '<p class="texto-suave" style="font-size:.92rem">'+(mensaje||"Introduce tus datos de miembro para publicar.")+' <span class="badge-demo">modo demostración</span></p>'+
      '<form class="formulario" id="formLogin" style="margin-top:1rem">'+
        '<div class="campo"><label>Nombre y apellido <span class="req">*</span></label><input name="nombre" required placeholder="Ej. Lucía G." maxlength="40"></div>'+
        '<div class="campo"><label>Correo o nº de afiliado <span class="req">*</span></label><input name="id" required placeholder="tucorreo@email.com"></div>'+
        '<button type="submit" class="btn btn--primario btn--bloque">Entrar</button>'+
        '<p class="texto-suave" style="font-size:.78rem;text-align:center;margin:0">Demo local: no se valida contra ningún servidor. ¿No eres miembro? <a href="unete.html">Únete aquí</a>.</p>'+
      '</form>'
    );
    document.getElementById("formLogin").addEventListener("submit", function(ev){
      ev.preventDefault();
      var fd=new FormData(ev.target);
      setUsuario({ nombre:fd.get("nombre"), id:fd.get("id") });
      cerrarModal(); render();
      abrirModalNuevo();
    });
  }

  function abrirModalNuevo(){
    var u=getUsuario();
    if(!u){ abrirModalLogin(); return; }
    var opciones=(window.CATEGORIAS_FORO||[]).map(function(c){return '<option>'+esc(c)+'</option>';}).join("");
    abrirModal(
      '<h3>Nueva publicación</h3>'+
      '<p class="texto-suave" style="font-size:.9rem">Publicas como <strong>'+esc(u.nombre)+'</strong>. <span class="badge-demo">se guarda sólo en este navegador</span></p>'+
      '<form class="formulario" id="formNuevo" style="margin-top:1rem">'+
        '<div class="campo"><label>Categoría</label><select name="categoria">'+opciones+'</select></div>'+
        '<div class="campo"><label>Título <span class="req">*</span></label><input name="titulo" required maxlength="100" placeholder="Resume tu propuesta o tema"></div>'+
        '<div class="campo"><label>Mensaje <span class="req">*</span></label><textarea name="mensaje" required maxlength="1000" placeholder="Desarrolla tu idea..."></textarea></div>'+
        '<button type="submit" class="btn btn--primario btn--bloque">Publicar</button>'+
      '</form>'
    );
    document.getElementById("formNuevo").addEventListener("submit", function(ev){
      ev.preventDefault();
      var fd=new FormData(ev.target);
      var nuevo={
        id:"local_"+Date.now(), categoria:fd.get("categoria"),
        titulo:fd.get("titulo"), mensaje:fd.get("mensaje"),
        autor:u.nombre, fecha:new Date().toISOString().slice(0,10),
        respuestas:0, likes:0, nuevo:true
      };
      var arr=getHilosLocales(); arr.unshift(nuevo); setHilosLocales(arr);
      cerrarModal(); filtroCat="Todas"; render();
      window.scrollTo({top:document.getElementById("listaHilos").offsetTop-120,behavior:"smooth"});
    });
  }

  document.getElementById("btnNuevo").addEventListener("click", function(){
    if(getUsuario()) abrirModalNuevo(); else abrirModalLogin();
  });

  document.addEventListener("DOMContentLoaded", render);
  // main.js ya se ejecutó en DOMContentLoaded; si este corre después, forzamos:
  if(document.readyState!=="loading") render();
})();
