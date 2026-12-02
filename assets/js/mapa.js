/* =========================================================
   NNGG PP LATINA — Mapa de mesas (Leaflet + OpenStreetMap)
   Sin clave de API. Edita las ubicaciones en datos.js
   ========================================================= */
(function(){
  "use strict";
  document.addEventListener("DOMContentLoaded", function(){
    var C = window.CONFIG || {};
    var sede = C.sede || { lat:40.4042, lng:-3.7386 };
    if(typeof L === "undefined"){
      document.getElementById("mapa").innerHTML = '<div style="padding:2rem;text-align:center;color:#64748b">No se pudo cargar el mapa (sin conexión). Consulta las ubicaciones en el listado.</div>';
      pintarLista(null);
      return;
    }

    var mapa = L.map("mapa", { scrollWheelZoom:false }).setView([sede.lat, sede.lng], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(mapa);

    // Permitir zoom con rueda sólo al hacer clic en el mapa
    mapa.on("click", function(){ mapa.scrollWheelZoom.enable(); });

    function icono(color, emoji){
      return L.divIcon({
        className:"", html:'<div style="background:'+color+';width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 6px rgba(0,0,0,.4);display:grid;place-items:center;border:2px solid #fff"><span style="transform:rotate(45deg);font-size:15px">'+emoji+'</span></div>',
        iconSize:[34,34], iconAnchor:[17,34], popupAnchor:[0,-32]
      });
    }
    var icoProxima = icono("#0099d8","📍");
    var icoHabitual = icono("#64748b","📌");
    var icoSede = icono("#004b93","🏛️");

    var marcadores = {};

    // Sede
    L.marker([sede.lat, sede.lng], { icon: icoSede }).addTo(mapa)
      .bindPopup('<strong>'+esc(sede.nombre||"Sede de distrito")+'</strong><br>'+esc(sede.direccion||"")+'<br><small>'+esc(sede.horario||"")+'</small>');

    // Mesas
    (window.MESAS||[]).forEach(function(m){
      var ico = m.estado==="proxima" ? icoProxima : icoHabitual;
      var mk = L.marker([m.lat, m.lng], { icon: ico }).addTo(mapa)
        .bindPopup('<strong>'+esc(m.nombre)+'</strong><br><em>'+esc(m.barrio)+'</em><br>'+esc(m.descripcion)+'<br><strong style="color:#004b93">'+esc(m.fecha)+'</strong>');
      marcadores[m.id] = mk;
    });

    pintarLista(marcadores, mapa);
  });

  function pintarLista(marcadores, mapa){
    var cont = document.getElementById("listaMesas");
    cont.innerHTML = (window.MESAS||[]).map(function(m){
      var tag = m.estado==="proxima" ? '<span class="chip chip--nngg">Próxima</span>' : '<span class="chip" style="background:#eef2f7;color:#64748b">Habitual</span>';
      return '<div class="mesa-item" data-id="'+m.id+'">'+
        '<div style="display:flex;justify-content:space-between;gap:.5rem;align-items:center"><h4>'+esc(m.nombre)+'</h4>'+tag+'</div>'+
        '<p>'+esc(m.barrio)+' — '+esc(m.descripcion)+'</p>'+
        '<div class="fecha-mesa">🗓️ '+esc(m.fecha)+'</div>'+
      '</div>';
    }).join("");

    if(marcadores && mapa){
      cont.querySelectorAll(".mesa-item").forEach(function(el){
        el.addEventListener("click", function(){
          cont.querySelectorAll(".mesa-item").forEach(function(x){x.classList.remove("activa");});
          el.classList.add("activa");
          var id = el.getAttribute("data-id");
          var mk = marcadores[id];
          if(mk){ mapa.setView(mk.getLatLng(), 15, {animate:true}); mk.openPopup(); }
        });
      });
    }

    // Rellena datos de la sede en la caja lateral
    var C = window.CONFIG||{}; var s=C.sede||{};
    var dir=document.getElementById("sedeDir"), hor=document.getElementById("sedeHorario");
    if(dir) dir.innerHTML = (window.IC?IC.pin:'📍')+'<div><strong>'+esc(s.nombre||"")+'</strong><br>'+esc(s.direccion||"")+'</div>';
    if(hor) hor.innerHTML = (window.IC?IC.reloj:'🕒')+'<div>'+esc(s.horario||"")+'</div>';
  }
})();
