/* =========================================================
   NNGG PP LATINA — Motor común (cabecera, pie, utilidades)
   ========================================================= */
(function () {
  "use strict";
  var C = window.CONFIG || {};

  /* ---------- Iconos SVG (línea) ---------- */
  var IC = {
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    tel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>',
    reloj: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    calendario: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    megafono: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    noticia: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6z"/></svg>',
    usuarios: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    mapa: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2 3 5v17l6-3 6 3 6-3V2l-6 3-6-3z"/><path d="M9 2v17M15 5v17"/></svg>',
    candado: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    ojo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    flecha: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    corazon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    respuesta: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    ig: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.1 3.3c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.3s0-2.1-.1-3.3c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2zm6.3-8.2a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.3 8.3L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.8-8.9L1 2h7l4.8 6.3L18.9 2zm-2.4 18h1.9L7.6 4H5.6l10.9 16z"/></svg>',
    tt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.3v13.4a2.4 2.4 0 1 1-2.4-2.4c.2 0 .5 0 .7.1V8.6a5.9 5.9 0 0 0-.7 0 5.8 5.8 0 1 0 5.8 5.8V8.9a7.5 7.5 0 0 0 4.3 1.4V7a4.3 4.3 0 0 1-3.4-1.2z"/></svg>',
    fb: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
    yt: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>',
    wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.5 23.5l1.6-5.9a11.4 11.4 0 1 1 4.3 4.2L.5 23.5zM6.6 20l.4.2a9.5 9.5 0 1 0-3.2-3.1l.2.4-1 3.5 3.6-1zm11.3-5.4c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5 0a7.8 7.8 0 0 1-2.3-1.4 8.6 8.6 0 0 1-1.6-2c-.2-.3 0-.4.1-.5l.4-.4c.1-.2.2-.3.2-.5.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c.6.3 1.1.4 1.5.5a3.6 3.6 0 0 0 1.6.1c.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"/></svg>',
    tg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 2.9 11.6c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.9 5.9c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.2-15c.3-1.3-.5-1.9-1.3-1.5zM8.5 14.4l10.6-6.7c.5-.3 1-.1.6.2l-8.7 7.9-.3 3.6-1.9-5z"/></svg>'
  };
  window.IC = IC;

  function iconoRed(tipo){ return IC[tipo] || IC.chat; }

  /* ---------- Redes para la barra superior ---------- */
  function redesMini(){
    return (C.redes || []).map(function(r){
      return '<a href="'+r.url+'" target="_blank" rel="noopener" aria-label="'+r.nombre+'" title="'+r.nombre+'">'+iconoRed(r.tipo)+'</a>';
    }).join("");
  }

  /* ---------- Menú ---------- */
  var ENLACES = [
    { txt:"Inicio",   href:"index.html" },
    { txt:"Noticias", href:"noticias.html" },
    { txt:"Foro",     href:"foro.html" },
    { txt:"Eventos",  href:"eventos.html" },
    { txt:"Mesas",    href:"mesas.html" },
    { txt:"Únete",    href:"unete.html" },
    { txt:"Contacto", href:"contacto.html" }
  ];

  function paginaActual(){
    var p = location.pathname.split("/").pop();
    return p || "index.html";
  }

  function construirCabecera(){
    var actual = paginaActual();
    var menu = ENLACES.map(function(e){
      var act = e.href === actual ? ' class="activo"' : '';
      return '<li><a href="'+e.href+'"'+act+'>'+e.txt+'</a></li>';
    }).join("");

    return ''+
    '<div class="barra-superior">'+
      '<div class="contenedor">'+
        '<span class="oculto-movil">'+IC.pin+' '+esc(C.sede ? C.sede.direccion : "Distrito de Latina, Madrid")+'</span>'+
        '<div class="redes-mini"><span class="oculto-movil" style="opacity:.8">Síguenos</span>'+redesMini()+'</div>'+
      '</div>'+
    '</div>'+
    '<div class="cabecera">'+
      '<div class="contenedor">'+
        '<nav class="nav">'+
          '<a class="logo" href="index.html">'+
            '<span class="logo__icono">NG</span>'+
            '<span class="logo__marca"><small>Nuevas Generaciones</small>PP Latina</span>'+
          '</a>'+
          '<ul class="menu" id="menu">'+menu+'</ul>'+
          '<div class="nav__cta">'+
            '<a href="unete.html" class="btn btn--primario btn--sm">Hazte de NNGG</a>'+
            '<button class="menu-btn" id="menuBtn" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>'+
          '</div>'+
        '</nav>'+
      '</div>'+
    '</div>';
  }

  function construirPie(){
    var redes = (C.redes || []).map(function(r){
      return '<a href="'+r.url+'" target="_blank" rel="noopener" aria-label="'+r.nombre+'" title="'+r.nombre+'">'+iconoRed(r.tipo)+'</a>';
    }).join("");
    var anio = new Date().getFullYear();
    return ''+
    '<footer class="pie">'+
      '<div class="contenedor">'+
        '<div class="pie__grid">'+
          '<div>'+
            '<div class="pie__marca"><span class="logo__icono">NG</span><strong style="color:#fff;font-family:var(--titular)">NNGG PP Latina</strong></div>'+
            '<p style="font-size:.92rem">'+esc(C.lema || "")+'</p>'+
            '<div class="pie__redes">'+redes+'</div>'+
          '</div>'+
          '<div><h4>Navegación</h4><ul>'+
            ENLACES.map(function(e){return '<li><a href="'+e.href+'">'+e.txt+'</a></li>';}).join("")+
          '</ul></div>'+
          '<div><h4>Participa</h4><ul>'+
            '<li><a href="unete.html">Hazte de NNGG</a></li>'+
            '<li><a href="unete.html#sede">Visita la sede</a></li>'+
            '<li><a href="foro.html">Foro de debate</a></li>'+
            '<li><a href="mesas.html">Mesas informativas</a></li>'+
            '<li><a href="'+(C.urlAfiliacion||'#')+'" target="_blank" rel="noopener">Afíliate (nacional)</a></li>'+
          '</ul></div>'+
          '<div><h4>Contacto</h4><ul>'+
            '<li>'+IC.pin+' '+esc(C.sede ? C.sede.direccion : "")+'</li>'+
            '<li><a href="mailto:'+(C.email||'')+'">'+IC.mail+' '+esc(C.email||'')+'</a></li>'+
            '<li><a href="tel:'+(C.telefono||'').replace(/\s/g,'')+'">'+IC.tel+' '+esc(C.telefono||'')+'</a></li>'+
          '</ul></div>'+
        '</div>'+
        '<div class="pie__legal">'+
          '<span>© '+anio+' '+esc(C.nombreCompleto||'NNGG PP Latina')+'. Todos los derechos reservados.</span>'+
          '<span><a href="#">Aviso legal</a> · <a href="#">Privacidad</a> · <a href="#">Cookies</a></span>'+
        '</div>'+
      '</div>'+
    '</footer>';
  }

  /* ---------- Utilidades ---------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  window.esc = esc;

  var MESES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  var MESES_LARGO = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function partesFecha(iso){
    var p = (iso||"").split("-");
    return { anio:+p[0], mes:(+p[1]||1)-1, dia:+p[2]||1 };
  }
  window.fechaCorta = function(iso){ var f=partesFecha(iso); return f.dia+' '+MESES[f.mes]; };
  window.fechaLarga = function(iso){ var f=partesFecha(iso); return f.dia+' de '+MESES_LARGO[f.mes]+' de '+f.anio; };
  window.partesFecha = partesFecha;

  function iniciales(nombre){
    return (nombre||"?").split(" ").map(function(x){return x[0];}).slice(0,2).join("").toUpperCase();
  }
  window.iniciales = iniciales;

  /* ---------- Pintar bloques auxiliares ---------- */
  function pintarRedesGrid(cont){
    if(!cont) return;
    cont.innerHTML = (C.redes||[]).map(function(r){
      return '<a class="red" href="'+r.url+'" target="_blank" rel="noopener">'+
        '<span class="red__icono '+r.clase+'">'+iconoRed(r.tipo)+'</span>'+
        '<span>'+esc(r.nombre)+'</span>'+
        '<small>'+esc(r.usuario)+'</small>'+
      '</a>';
    }).join("");
  }
  window.pintarRedesGrid = pintarRedesGrid;

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", function(){
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if(h) h.innerHTML = construirCabecera();
    if(f) f.innerHTML = construirPie();

    // Menú móvil
    var btn = document.getElementById("menuBtn");
    var menu = document.getElementById("menu");
    if(btn && menu){
      btn.addEventListener("click", function(){
        var ab = menu.classList.toggle("abierto");
        btn.setAttribute("aria-expanded", ab ? "true":"false");
      });
    }

    // Rellenar automáticamente cualquier contenedor de redes
    document.querySelectorAll("[data-redes]").forEach(pintarRedesGrid);

    // Año / datos dinámicos en la página
    document.querySelectorAll("[data-config]").forEach(function(el){
      var k = el.getAttribute("data-config");
      var val = k.split(".").reduce(function(o,key){ return o ? o[key] : ""; }, C);
      if(val != null) el.textContent = val;
    });
  });
})();
