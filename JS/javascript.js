/* ===================================================================
   CORVUS CARMESÍ — El Códice de Nuestro Amor
   app.js · Interactividad, juegos, IndexedDB, constelaciones y más
   ===================================================================
   Estructura:
     1.  Configuración editable [EDITAR]
     2.  Pétalos flotantes
     3.  Login
     4.  Navegación + fade-in al scroll
     5.  Acordeón de recuerdos
     6.  Contador de tiempo juntos
     7.  IndexedDB (fotos y videos) + Exportar / Importar
     8.  Galerías de fotos y videos
     9.  Tabla periódica del amor (118 elementos)
     10. Constelaciones animadas (canvas)
     11. Botones flotantes (mensajes + lluvia de corazones)
     12. Sala de juegos (15 juegos)
   =================================================================== */

(function () {
  'use strict';

  /* =========================================================
     1. CONFIGURACIÓN EDITABLE  [EDITAR]
     ========================================================= */

  // [EDITAR] Contraseña para abrir el códice
  var CONTRASENA = '27/01/2026';

  // [EDITAR] Fecha de inicio de la relación (año, mes 0-11, día)
  var FECHA_INICIO = new Date(2026, 0, 27, 0, 0, 0);

  // [EDITAR] Mensajes de amor aleatorios (botón flotante ♥)
  var MENSAJES_AMOR = [
    'Eres lo mejor que me ha pasado en esta vida.',
    'Eres mi lugar favorito.',
    'Si el amor tuviera forma, tendría tu carita.',
    'Tú eres la razon de mi felicidad.',
    'Te amo no por lo que eres, sino por lo que soy cuando estoy contigo.',
    'Mi corazón es solo tuyo.',
    'Contigo en las buenas y las malas, siempre.',
    'Eres mi todo amorcito.',
    'Pasar un dia mas de vida contigo es lo mejor que me pudo haber pasado.',
    'Siempre una parte de mi pasa pensando en ti todo el tiempo.',
    'Nunca me canso de demostrarte mi amor sincero.',
    'Tu sonrisa es lo mas lindo que he visto, y lo que mas me puede llenar el corazon.',
    'Te amo con todo mi ser Dominic.',
    'Eres lo que quiero en mi vida y en mi futuro.',
    'Te amo como no he amado a ningun ser vivo en este mundo.'
  ];

  // [EDITAR] Palabras para el ahorcado (relacionadas con el amor)
  var AHORCADO_PALABRAS = [
    'BESO', 'ABRAZO', 'AMOR', 'CORAZON', 'PROMESA', 'ETERNIDAD',
    'CARIÑO', 'ENTREGA', 'QUERER', 'ROMANCE', 'DETALLE', 'COMPROMISO',
    'FIDELIDAD', 'TERNURA', 'PASION', 'CONFIANZA', 'COMPAÑIA', 'DOMINIC', 'PACIENCIA', 'LEALTAD', 'CONFIANZA', 'AMOR PURO', 'SINCERIDAD', 'ALMA GEMELA'
    
  ];

  // [EDITAR] Preguntas del quiz de amor
  var QUIZ_PREGUNTAS = [
    {
      q: '¿Cuándo inició nuestra historia?',
      ops: ['15/09/2025', '27/01/2026', '03/11/2025', '08/12/2025'],
      r: 1
    },
    {
      q: '¿Cuál fue nuestra primera salida?',
      ops: ['Paseo Venecia', 'Metrocentro', 'Multiplaza', 'Plaza Mundo'],
      r: 0
    },
    {
      q: '¿Cuál fue el primer regalo que te di?',
      ops: ['Comida', 'Pulsera de corazón compartida', 'Llavero', 'Alex'],
      r: 3
    },
    {
      q: '¿Cuál fue nuestra primera interacción?',
      ops: ['Para hacer grupo de crea-j', 'Antes de ensayo', 'El curso de admisión', 'La entrevista de inglés'],
      r: 1
    },
    {
      q: '¿Cuál fue nuestro primer gesto de amor?',
      ops: ['Un abrazo', 'Un beso', 'Agarrarnos la mano', 'Una mordida'],
      r: 2
    },
    {
      q: '¿Qué es lo más vergonzoso que nos ha pasado?',
      ops: ['Que Dominic se cayera en las gradas del baño de tercer ciclo', 'Que Kevin le rompiera el pantalón a Dominic', 'Que Kevin vomitara en el Pollo Campero', 'Que se difundiera que Dominic golpea a Kevin'],
      r: 2
    },
    {
      q: '¿Cuál ha sido nuestro mayor susto?',
      ops: ['Que Carlitos nos descubriera', 'Que la Inge casi pusiera código a Dom', 'Casi no poder entrar al colegio cuando nos escapamos', 'El susto de la casi primera vez'],
      r: 3
    },
    {
      q: '¿Cuál ha sido nuestra salida más cara y bonita?',
      ops: ['Ir a Metrocentro', 'Cuando salimos en exámenes y fuimos a Plaza Mundo', 'Ir al Espíritu Santo después de examen'],
      r: 1
    },
    {
      q: '¿Cuál ha sido el lugar donde más hemos ido?',
      ops: ['Multiplaza', 'Venecia', 'Metrocentro', 'Plaza Mundo'],
      r: 2
    },
    {
      q: '¿A qué lugar vamos a parar siempre en las salidas?',
      ops: ['Prismamoda', 'Siman', 'Bershka', 'Juguetón'],
      r: 1
    }
  ];

  // [EDITAR] Retos para la ruleta
  var RULETA_RETOS = [
    'Escribe tres cosas que ames de tu pareja.',
    'Cuenta tu recuerdo favorito juntos.',
    'Cántale una canción (aunque desafines).',
    'Dedícale un poema improvisado.',
    'Hazle una promesa nueva para hoy.',
    'Dile cuándo supiste que le amabas.',
    'Recuerda tu primer beso con ella/él.',
    'Imagina vuestro futuro en una frase.',
    'Di su nombre con tres adjetivos.',
    'Bésala/o ahora mismo.'
  ];

  // [EDITAR] Preguntas del dado de la verdad
  var DADO_VERDAD = [
    '¿Cuál fue el momento exacto en que te enamoraste?',
    '¿Qué detalle mío te robó el corazón?',
    '¿Qué extrañarías más si no estuviera?',
    '¿Cuál ha sido nuestro mejor día juntos?',
    '¿Qué promesa quieres hacerme hoy?',
    '¿En qué piensas cuando me ves llegar?'
  ];

  /* =========================================================
     2. FONDO ANIMADO — Pétalos + Estrellas + Partículas
     ========================================================= */
  function crearPetalos() {
    var cont = document.getElementById('petals-container');
    if (!cont) return;
    var simbolos = ['❦', '✦', '✧', '❧', '❀', '♥', '†'];
    function spawn() {
      var p = document.createElement('span');
      p.className = 'petalo';
      p.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
      p.style.left = Math.random() * 100 + 'vw';
      var dur = 8 + Math.random() * 12;
      p.style.animationDuration = dur + 's';
      p.style.fontSize = (10 + Math.random() * 14) + 'px';
      p.style.color = Math.random() > 0.7 ? '#e60000' : '#ffffff';
      p.style.opacity = 0.2 + Math.random() * 0.3;
      cont.appendChild(p);
      setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, dur * 1000 + 200);
    }
    setInterval(spawn, 1200);
    for (var i = 0; i < 5; i++) setTimeout(spawn, i * 400);
  }

  // Canvas de fondo — optimizado para fluidez
  function initFondoCanvas() {
    var canvas = document.getElementById('fondo-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W, H;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    // Estrellas con profundidad (optimizado: menos estrellas)
    var estrellas = [];
    for (var i = 0; i < 150; i++) {
      var profundidad = Math.random();
      estrellas.push({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * 1.2 + 0.3) * (0.5 + profundidad * 0.7),
        tw: Math.random() * Math.PI * 2,
        tws: 0.01 + Math.random() * 0.025,
        c: Math.random() > 0.85 ? '#e60000' : '#ffffff',
        op: 0.3 + Math.random() * 0.5
      });
    }
    // Partículas carmesí (optimizado: menos)
    var particulas = [];
    for (var i = 0; i < 25; i++) {
      particulas.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3, vy: -0.2 - Math.random() * 0.4,
        r: Math.random() * 3 + 1, a: 0.2 + Math.random() * 0.3,
        pulso: Math.random() * Math.PI * 2,
        pulsoS: 0.015 + Math.random() * 0.02
      });
    }
    // Nebulosas (2, más simples)
    var nebulosas = [
      { x: W * 0.25, y: H * 0.2, r: 250, drift: 0, driftS: 0.0015 },
      { x: W * 0.7, y: H * 0.7, r: 300, drift: Math.PI, driftS: 0.001 }
    ];

    function animar() {
      ctx.clearRect(0, 0, W, H);
      // Nebulosas (sin gradiente cada frame - pre-renderizado simple)
      nebulosas.forEach(function(n) {
        n.drift += n.driftS;
        var nx = n.x + Math.sin(n.drift) * 40;
        var ny = n.y + Math.cos(n.drift) * 25;
        var grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.r);
        grad.addColorStop(0, 'rgba(139,0,0,0.06)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      });
      // Estrellas (simple, sin halo para reducir render)
      estrellas.forEach(function(s) {
        s.tw += s.tws;
        var op = s.op * (0.4 + Math.abs(Math.sin(s.tw)) * 0.6);
        ctx.globalAlpha = op;
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      // Partículas (sin shadow para rendimiento)
      particulas.forEach(function(p) {
        p.x += p.vx; p.y += p.vy;
        p.pulso += p.pulsoS;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        ctx.globalAlpha = p.a * (0.7 + Math.sin(p.pulso) * 0.3);
        ctx.fillStyle = '#b80000';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + Math.sin(p.pulso) * 0.2), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(animar);
    }
    animar();
  }

  /* =========================================================
     3. LOGIN
     ========================================================= */
  function initLogin() {
    var pantalla = document.getElementById('login-screen');
    var input = document.getElementById('password-input');
    var btn = document.getElementById('login-btn');
    var error = document.getElementById('login-error');
    var main = document.getElementById('main-content');
    var btnMensajes = document.getElementById('btn-mensajes');
    var btnCorazones = document.getElementById('btn-corazones');

    function intentar() {
      if (input.value.trim() === CONTRASENA) {
        pantalla.style.transition = 'opacity 0.6s';
        pantalla.style.opacity = '0';
        setTimeout(function () {
          pantalla.style.display = 'none';
          main.hidden = false;
          btnMensajes.hidden = false;
          btnCorazones.hidden = false;
          iniciarTrasLogin();
        }, 600);
      } else {
        error.textContent = 'La llave no encaja. Inténtalo de nuevo, mi amor.';
        input.value = '';
        input.focus();
        pantalla.classList.add('temblor');
        setTimeout(function () { pantalla.classList.remove('temblor'); }, 400);
      }
    }

    btn.addEventListener('click', intentar);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') intentar();
    });
  }

  /* =========================================================
     4. NAVEGACIÓN + FADE-IN AL SCROLL
     ========================================================= */
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var panel = document.getElementById('nav-panel');
    var overlay = document.getElementById('nav-overlay');
    var closeBtn = document.getElementById('nav-panel-close');
    var logo = document.getElementById('nav-logo');
    var search = document.getElementById('nav-search');
    var searchResults = document.getElementById('nav-search-results');

    // Abrir/cerrar panel hamburguesa
    function abrirPanel() {
      if (panel) panel.classList.add('abierto');
      if (overlay) overlay.classList.add('abierto');
      if (toggle) toggle.classList.add('abierto');
      document.body.classList.add('nav-abierto');
    }
    function cerrarPanel() {
      if (panel) panel.classList.remove('abierto');
      if (overlay) overlay.classList.remove('abierto');
      if (toggle) toggle.classList.remove('abierto');
      document.body.classList.remove('nav-abierto');
    }

    if (toggle) toggle.addEventListener('click', abrirPanel);
    if (closeBtn) closeBtn.addEventListener('click', cerrarPanel);
    if (overlay) overlay.addEventListener('click', cerrarPanel);

    // Logo clicable para volver al inicio
    if (logo) {
      logo.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.mostrarSeccion) window.mostrarSeccion('portada');
        cerrarPanel();
      });
    }

    // Intercepta clics en los enlaces del panel para usar mostrarSeccion()
    var navLinks = document.querySelectorAll('.nav-categoria a[data-seccion]');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var id = link.getAttribute('data-seccion');
        if (id && window.mostrarSeccion) {
          window.mostrarSeccion(id);
        }
        cerrarPanel();
      });
    });

    // Buscador de apartados
    if (search && searchResults) {
      var allLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-categoria a[data-seccion]'));
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        if (!q) {
          searchResults.hidden = true;
          searchResults.innerHTML = '';
          return;
        }
        var matches = allLinks.filter(function (link) {
          var nombre = (link.getAttribute('data-nombre') || '') + ' ' + link.textContent;
          return nombre.toLowerCase().indexOf(q) !== -1;
        });
        if (matches.length === 0) {
          searchResults.innerHTML = '<a href="#" style="cursor:default;opacity:0.5;">Sin resultados…</a>';
        } else {
          searchResults.innerHTML = '';
          matches.forEach(function (link) {
            var clone = document.createElement('a');
            clone.href = '#';
            clone.innerHTML = link.innerHTML;
            clone.addEventListener('click', function (e) {
              e.preventDefault();
              var id = link.getAttribute('data-seccion');
              if (id && window.mostrarSeccion) window.mostrarSeccion(id);
              search.value = '';
              searchResults.hidden = true;
            });
            searchResults.appendChild(clone);
          });
        }
        searchResults.hidden = false;
      });
      // Cerrar resultados al hacer clic fuera
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav-search-wrap')) {
          searchResults.hidden = true;
        }
      });
      // Mostrar resultados al focus
      search.addEventListener('focus', function () {
        if (search.value.trim()) {
          searchResults.hidden = false;
        }
      });
    }
  }

  function initFadeIn() {
    var secciones = document.querySelectorAll('.seccion');
    if (!('IntersectionObserver' in window)) {
      secciones.forEach(function (s) { s.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) en.target.classList.add('visible');
      });
    }, { threshold: 0.08 });
    secciones.forEach(function (s) { obs.observe(s); });
  }

  /* =========================================================
     5. ACORDEÓN
     ========================================================= */
  function initAcordeon() {
    var titulos = document.querySelectorAll('.acordeon-titulo');
    titulos.forEach(function (t) {
      t.addEventListener('click', function () {
        var item = t.parentElement;
        item.classList.toggle('activo');
      });
    });
  }

  /* =========================================================
     6. CONTADOR DE TIEMPO JUNTOS
     ========================================================= */
  function initContador() {
    var anios = document.getElementById('contador-anios');
    var meses = document.getElementById('contador-meses');
    var dias = document.getElementById('contador-dias');
    var horas = document.getElementById('contador-horas');
    var minutos = document.getElementById('contador-minutos');
    var segundos = document.getElementById('contador-segundos');
    if (!anios) return;

    function actualizar() {
      var ahora = new Date();
      var diff = ahora - FECHA_INICIO;
      if (diff < 0) diff = 0;
      var totalSeg = Math.floor(diff / 1000);
      var s = totalSeg % 60;
      var totalMin = Math.floor(totalSeg / 60);
      var m = totalMin % 60;
      var totalHor = Math.floor(totalMin / 60);
      var h = totalHor % 24;
      var totalDias = Math.floor(totalHor / 24);

      // Cálculo aproximado de años/meses/días
      var anioInicio = FECHA_INICIO.getFullYear();
      var anioAhora = ahora.getFullYear();
      var a = anioAhora - anioInicio;
      var fechaTemp = new Date(FECHA_INICIO);
      fechaTemp.setFullYear(anioAhora);
      if (ahora < fechaTemp) { a--; fechaTemp = new Date(FECHA_INICIO); fechaTemp.setFullYear(anioAhora - 1); }
      var msRestantes = ahora - fechaTemp;
      var diasRestantes = Math.floor(msRestantes / 86400000);
      var mes = Math.floor(diasRestantes / 30.4375);
      var dia = Math.floor(diasRestantes - mes * 30.4375);

      anios.textContent = Math.max(0, a);
      meses.textContent = mes;
      dias.textContent = dia;
      horas.textContent = h;
      minutos.textContent = m;
      segundos.textContent = s;
    }
    actualizar();
    setInterval(actualizar, 1000);
  }

  /* =========================================================
     7. INDEXEDDB (Fotos y Videos) + Exportar / Importar
     ========================================================= */
  var DB = {
    db: null,
    nombre: 'CorvusCarmesiDB',
    version: 1,
    init: function (callback) {
      var self = this;
      if (this.db) { callback(this.db); return; }
      var req = indexedDB.open(this.nombre, this.version);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains('fotos')) {
          db.createObjectStore('fotos', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('videos')) {
          db.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
        }
      };
      req.onsuccess = function (e) {
        self.db = e.target.result;
        callback(self.db);
      };
      req.onerror = function () {
        console.error('Error al abrir IndexedDB');
        callback(null);
      };
    },
    // tipo: 'fotos' o 'videos'
    add: function (tipo, registro, callback) {
      this.init(function (db) {
        if (!db) { callback(null); return; }
        var tx = db.transaction(tipo, 'readwrite');
        var store = tx.objectStore(tipo);
        var req = store.add(registro);
        req.onsuccess = function () { callback(req.result); };
        req.onerror = function () { callback(null); };
      });
    },
    getAll: function (tipo, callback) {
      this.init(function (db) {
        if (!db) { callback([]); return; }
        var tx = db.transaction(tipo, 'readonly');
        var store = tx.objectStore(tipo);
        var req = store.getAll();
        req.onsuccess = function () { callback(req.result || []); };
        req.onerror = function () { callback([]); };
      });
    },
    remove: function (tipo, id, callback) {
      this.init(function (db) {
        if (!db) { callback(false); return; }
        var tx = db.transaction(tipo, 'readwrite');
        var store = tx.objectStore(tipo);
        var req = store.delete(id);
        req.onsuccess = function () { callback(true); };
        req.onerror = function () { callback(false); };
      });
    },
    update: function (tipo, registro, callback) {
      this.init(function (db) {
        if (!db) { callback(false); return; }
        var tx = db.transaction(tipo, 'readwrite');
        var store = tx.objectStore(tipo);
        var req = store.put(registro);
        req.onsuccess = function () { callback(true); };
        req.onerror = function () { callback(false); };
      });
    },
    // Exporta a JSON: {fotos:[...], videos:[...]}
    exportar: function (callback) {
      var self = this;
      this.getAll('fotos', function (fotos) {
        self.getAll('videos', function (videos) {
          callback({
            tipo: 'CorvusCarmesi-Backup',
            version: 1,
            fecha: new Date().toISOString(),
            fotos: fotos,
            videos: videos
          });
        });
      });
    },
    // Importa desde JSON (reemplaza todo)
    importar: function (datos, callback) {
      var self = this;
      this.init(function (db) {
        if (!db) { callback(false); return; }
        var tx = db.transaction(['fotos', 'videos'], 'readwrite');
        var sFotos = tx.objectStore('fotos');
        var sVideos = tx.objectStore('videos');
        sFotos.clear();
        sVideos.clear();
        var f = datos.fotos || [];
        var v = datos.videos || [];
        f.forEach(function (item) { delete item.id; sFotos.add(item); });
        v.forEach(function (item) { delete item.id; sVideos.add(item); });
        tx.oncomplete = function () { callback(true); };
        tx.onerror = function () { callback(false); };
      });
    }
  };

  /* =========================================================
     8. GALERÍAS DE FOTOS Y VIDEOS
     ========================================================= */

  // Convierte un File a base64 dataURL
  function fileADataUrl(file, callback) {
    var reader = new FileReader();
    reader.onload = function () { callback(reader.result); };
    reader.onerror = function () { callback(null); };
    reader.readAsDataURL(file);
  }

  // Crea la tarjeta de un medio (foto o video)
  function crearMediaItem(tipo, registro, onEliminar, onEditarDesc) {
    var div = document.createElement('div');
    div.className = 'media-item';

    var media;
    if (tipo === 'fotos') {
      media = document.createElement('img');
      media.src = registro.data;
      media.alt = registro.descripcion || 'Foto';
      media.style.cursor = 'pointer';
      media.addEventListener('click', function() {
        var lb = document.getElementById('lightbox');
        var lbImg = document.getElementById('lightbox-img');
        if (lb && lbImg) {
          lbImg.src = registro.data;
          lb.style.display = 'flex';
        }
      });
    } else {
      // VIDEO: sin controls nativos, muted siempre, controles personalizados sin volumen
      media = document.createElement('video');
      media.src = registro.data;
      media.muted = true;
      media.setAttribute('muted', '');
      media.playsInline = true;
      media.preload = 'metadata';
      // NO usar media.controls = true (oculta el botón de volumen nativo)
      // Crear contenedor con controles personalizados
      var wrapper = document.createElement('div');
      wrapper.style.cssText = 'position:relative;width:100%;height:300px;overflow:hidden;background:#000;border-radius:4px;';
      media.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      // Botón play/pause
      var playBtn = document.createElement('div');
      playBtn.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:60px;height:60px;border-radius:50%;background:rgba(139,0,0,0.8);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:1.8rem;color:#fff;cursor:pointer;z-index:5;transition:opacity 0.3s;';
      playBtn.textContent = '▶';
      playBtn.addEventListener('click', function(ev) {
        ev.stopPropagation();
        if (media.paused) { media.play().catch(function(){}); playBtn.textContent = '⏸'; playBtn.style.opacity = '0'; }
        else { media.pause(); playBtn.textContent = '▶'; playBtn.style.opacity = '1'; }
      });
      // Barra de progreso
      var progressBar = document.createElement('div');
      progressBar.style.cssText = 'position:absolute;bottom:0;left:0;right:0;height:6px;background:rgba(0,0,0,0.6);cursor:pointer;z-index:5;';
      var progressFill = document.createElement('div');
      progressFill.style.cssText = 'height:100%;width:0%;background:#e60000;transition:width 0.1s;';
      progressBar.appendChild(progressFill);
      progressBar.addEventListener('click', function(ev) {
        ev.stopPropagation();
        var rect = progressBar.getBoundingClientRect();
        var pct = (ev.clientX - rect.left) / rect.width;
        if (media.duration) media.currentTime = pct * media.duration;
      });
      // Eventos del video
      media.addEventListener('play', function() { playBtn.textContent = '⏸'; playBtn.style.opacity = '0'; });
      media.addEventListener('pause', function() { playBtn.textContent = '▶'; playBtn.style.opacity = '1'; });
      media.addEventListener('ended', function() { playBtn.textContent = '▶'; playBtn.style.opacity = '1'; });
      media.addEventListener('timeupdate', function() {
        if (media.duration) progressFill.style.width = (media.currentTime / media.duration * 100) + '%';
      });
      media.addEventListener('loadedmetadata', function() { media.muted = true; });
      wrapper.appendChild(media);
      wrapper.appendChild(playBtn);
      wrapper.appendChild(progressBar);
      media = wrapper; // Reemplazar el elemento media con el wrapper
    }

    var desc = document.createElement('div');
    desc.className = 'media-desc';
    desc.contentEditable = true;
    desc.textContent = registro.descripcion || 'Escribe una descripción…';
    desc.addEventListener('blur', function () {
      onEditarDesc(registro, desc.textContent);
    });

    var acc = document.createElement('div');
    acc.className = 'media-acciones';
    var btnEl = document.createElement('button');
    btnEl.textContent = '✖ Eliminar';
    btnEl.addEventListener('click', function () { onEliminar(registro); });
    var btnEdit = document.createElement('button');
    btnEdit.textContent = '✎ Editar';
    btnEdit.addEventListener('click', function () { desc.focus(); });
    acc.appendChild(btnEdit);
    acc.appendChild(btnEl);

    div.appendChild(media);
    div.appendChild(desc);
    div.appendChild(acc);
    return div;
  }

  function initGaleria(tipo) {
    var pref = tipo === 'fotos' ? 'foto' : 'video';
    var input = document.getElementById(pref + '-input');
    var subirBtn = document.getElementById(pref + '-subir-btn');
    var exportBtn = document.getElementById(pref + '-exportar-btn');
    var importBtn = document.getElementById(pref + '-importar-btn');
    var importInput = document.getElementById(pref + '-import-input');
    var galeria = document.getElementById('galeria-' + tipo);
    var vacio = document.getElementById(tipo + '-vacio');
    if (!input) return;

    function render() {
      DB.getAll(tipo, function (lista) {
        galeria.innerHTML = '';
        if (!lista.length) {
          var p = document.createElement('p');
          p.className = 'galeria-vacia';
          p.textContent = tipo === 'fotos'
            ? 'Aún no hay fotos. Sube la primera. ❦'
            : 'Aún no hay videos. Sube el primero. ❦';
          galeria.appendChild(p);
          return;
        }
        lista.forEach(function (reg) {
          var item = crearMediaItem(tipo, reg,
            function (registro) { // eliminar
              DB.remove(tipo, registro.id, function () { render(); });
            },
            function (registro, texto) { // editar descripción
              registro.descripcion = texto;
              DB.update(tipo, registro, function () {});
            });
          galeria.appendChild(item);
        });
      });
    }

    subirBtn.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      var archivos = Array.prototype.slice.call(input.files);
      if (!archivos.length) return;
      var i = 0;
      function siguiente() {
        if (i >= archivos.length) { input.value = ''; render(); return; }
        var file = archivos[i++];
        fileADataUrl(file, function (dataUrl) {
          if (dataUrl) {
            DB.add(tipo, { data: dataUrl, descripcion: '', nombre: file.name, fecha: Date.now() }, function () {
              siguiente();
            });
          } else { siguiente(); }
        });
      }
      siguiente();
    });

    exportBtn.addEventListener('click', function () {
      // Exporta ambos tipos en un mismo JSON (copia completa del códice)
      DB.exportar(function (datos) {
        var blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'corvus-carmesi-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    });

    importBtn.addEventListener('click', function () { importInput.click(); });
    importInput.addEventListener('change', function () {
      var file = importInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var datos = JSON.parse(reader.result);
          DB.importar(datos, function (ok) {
            if (ok) {
              alert('Backup importado correctamente. Se han cargado ' +
                    (datos.fotos ? datos.fotos.length : 0) + ' fotos y ' +
                    (datos.videos ? datos.videos.length : 0) + ' videos.');
              render();
              // También refresca la otra galería
              var otro = tipo === 'fotos' ? 'videos' : 'fotos';
              var otraGaleria = document.getElementById('galeria-' + otro);
              if (otraGaleria) {
                var ev = new Event('refrescar');
                otraGaleria.dispatchEvent(ev);
              }
            } else {
              alert('Hubo un problema al importar el archivo.');
            }
            importInput.value = '';
          });
        } catch (err) {
          alert('El archivo no es un backup válido.');
          importInput.value = '';
        }
      };
      reader.readAsText(file);
    });

    // Permite refrescar desde el otro tipo al importar
    galeria.addEventListener('refrescar', render);

    render();
  }

  /* =========================================================
     9. TABLA PERIÓDICA DEL AMOR (118 elementos)
     ========================================================= */

  // [EDITAR] Datos de los 118 elementos. Cada uno: [numero, simbolo, nombre, descripcion, fila, columna, grupo]
  // fila/columna corresponden a la disposición estándar (1-7 para la tabla,
  // 8 para lantánidos, 9 para actínidos). columna de 1 a 18.
  var ELEMENTOS = [
    /* TABLA PERIÓDICA DEL AMOR — Distribución estándar de 18 columnas */
    [1,'Am','Amor','El principio de todo. El elemento del que nacen los demás. Irreducible, eterno, total.',1,1,'nometal'],
    [2,'Un','Unión','El vínculo que nos mantiene unidos sin esfuerzo, presente y eterno.',1,18,'noble'],
    [3,'Be','Beso','Un beso tuyo calma cualquier tormenta. Suaves, cálidos, memorables.',2,1,'metal'],
    [4,'Ab','Abrazo','Transparente y fuerte, como la confianza que se siente en cada abrazo.',2,2,'metal'],
    [5,'Ci','Cariño','Resistente al calor de las dificultades. Lo que nos une cada día.',2,13,'metaloide'],
    [6,'Co','Corazón','La base de la vida y del amor. Late por ti, solo por ti.',2,14,'nometal'],
    [7,'Pa','Pasión','Invisible pero esencial. La pasión que me quema por dentro sin cesar.',2,15,'nometal'],
    [8,'Vi','Vínculo','Sin tu presencia no respiro. El vínculo que me da aire y vida.',2,16,'nometal'],
    [9,'Te','Ternura','Reacciona con todo, como mi corazón reacciona a cada gesto tuyo.',2,17,'nometal'],
    [10,'Ri','Risa','Brilla en la oscuridad, como tu risa ilumina mis noches más grises.',2,18,'noble'],
    [11,'Mr','Mirada','Esencial y cotidiana. Las miradas que sostenemos sin decir nada.',3,1,'metal'],
    [12,'Su','Susurro','Brilla blanco intenso, como el primer susurro de te amo que escuché.',3,2,'metal'],
    [13,'Pr','Promesa','Ligero y duradero. Cada promesa que nos hacemos es para siempre.',3,13,'metal'],
    [14,'Cf','Confianza','Flexible y firme. Nuestra forma de adaptarnos y confiar el uno en el otro.',3,14,'metaloide'],
    [15,'Es','Esperanza','Brilla en la oscuridad, como la esperanza que me das cada mañana.',3,15,'nometal'],
    [16,'De','Deseo','Intenso y memorable, como los besos que me marcan para siempre.',3,16,'nometal'],
    [17,'Ho','Honestidad','Purifica, como tu honestidad limpia todas mis dudas y miedos.',3,17,'nometal'],
    [18,'Ca','Calma','Inerte pero presente, el techo silencioso que nos cobija en paz.',3,18,'noble'],
    [19,'Al','Alma','Vital para el latido, como tú para mi corazón. Eres parte de mi alma.',4,1,'metal'],
    [20,'Hu','Huella','La estructura de todo lo que somos. Huellas que dejamos juntos.',4,2,'metal'],
    [21,'En','Encuentro','Raro y especial, como el encuentro que cambió nuestras vidas para siempre.',4,3,'metal'],
    [22,'Vi','Vínculo','Resistente y ligero. Indestructible es el vínculo que nos une.',4,4,'metal'],
    [23,'Ve','Verdad','Colorido y versátil, así son nuestros días cuando nos decimos la verdad.',4,5,'metal'],
    [24,'Lu','Luz','Brilla sin oxidarse, como tu luz que no envejece nunca.',4,6,'metal'],
    [25,'Fu','Fuerza','Endurece el acero, como las pruebas nos fortalecen como pareja.',4,7,'metal'],
    [26,'Fe','Fe','Sólido y fundamental. La fe es columna sobre la que construimos.',4,8,'metal'],
    [27,'Az','Azúcar','Dulce como el azúcar. La dulzura que endulza cada momento juntos.',4,9,'metal'],
    [28,'Ni','Nitidez','Resistente a la corrosión. No hay nada que desgaste lo que sentimos.',4,10,'metal'],
    [29,'Ca','Calor','Conduce el calor, como yo conduzco mi amor hacia ti sin freno.',4,11,'metal'],
    [30,'Pr','Protección','Protege contra el óxido. Así nos cuidamos mutuamente de todo mal.',4,12,'metal'],
    [31,'Du','Dulzura','Se derrite con el calor, como me derrito con cada mirada tuya.',4,13,'metal'],
    [32,'Cr','Cristal','Cristalino, como la claridad y transparencia entre nosotros.',4,14,'metaloide'],
    [33,'Ar','Arrebato','Peligroso en exceso. Símbolo de que te amo sin medida ni freno.',4,15,'metaloide'],
    [34,'So','Sostén','Traza pero vital. Así son tus detalles que me sostienen cada día.',4,16,'nometal'],
    [35,'Ro','Rubor','Líquido rojizo, del color que sube a mis mejillas cuando te veo.',4,17,'nometal'],
    [36,'Me','Misterio','Raro y brillante, como el misterio de haberte encontrado en este mundo.',4,18,'noble'],
    [37,'Im','Impulso','Reacciona rápido, como me enamoré de ti sin poder evitarlo.',5,1,'metal'],
    [38,'La','Llama','Rojo en las llamas. Carmesí del fuego que arde entre nosotros.',5,2,'metal'],
    [39,'Br','Brillo','Brilla en pantallas, como brillas en cada momento de mi vida.',5,3,'metal'],
    [40,'Di','Diamante','Brilla como diamante. Así de valioso e irrompible eres para mí.',5,4,'metal'],
    [41,'Ec','Eco','Superconductor. Así de perfecta es nuestra conexión sin barreras.',5,5,'metal'],
    [42,'Pe','Permanencia','Resistente al calor. Aguantamos cualquier tormenta sin fallar.',5,6,'metal'],
    [43,'De','Destino','El destino nos construyó. Símbolo de que estábamos escritos el uno para el otro.',5,7,'metal'],
    [44,'Et','Eterno','Raro y duro, como las promesas que no se rompen jamás.',5,8,'metal'],
    [45,'Re','Reflejo','Precioso y reflectante. Espejo de lo mejor de mí que veo en ti.',5,9,'metal'],
    [46,'Em','Empatía','Absorbe todo, como absorbo cada palabra y cada emoción tuya.',5,10,'metal'],
    [47,'Pl','Plenitud','Lunar y pura. Metal de las promesas que nos hacemos con el alma.',5,11,'metal'],
    [48,'Am','Amanecer','Brilla amarillo, como los amaneceres que quiero vivir a tu lado.',5,12,'metal'],
    [49,'In','Intuición','Suave y maleable. Cedo cuando entiendo lo que necesitas sin palabras.',5,13,'metal'],
    [50,'La','Latido','Conductor, como el latido que acelera cuando te tengo cerca.',5,14,'metaloide'],
    [51,'Pe','Pensamiento','Brilla en la oscuridad. El pensamiento de ti que no se apaga.',5,15,'nometal'],
    [52,'Me','Melodía','Intenso y memorable, como la melodía de tu voz que no olvido.',5,16,'nometal'],
    [53,'Si','Sí','Purifica, como tu sí que limpió todas mis dudas y cambió todo.',5,17,'nometal'],
    [54,'Pa','Paz','Inerte pero presente. La paz que nos cobija al final del día.',5,18,'noble'],
    [55,'Be','Bienestar','Suave y dorado, como el bienestar que siento entre tus brazos.',6,1,'metal'],
    [56,'Ba','Bálsamo','Reacciona con agua, como tu amor reacciona y cura mis heridas.',6,2,'metal'],
    [57,'Lu','Luz','El principio de la luz que trajiste a mi vida. Comienzo de todo lo bueno.',8,3,'lantanido'],
    [58,'Ce','Certeza','Lo que siento por ti. No hay duda, solo certeza de que eres para mí.',8,4,'lantanido'],
    [59,'Pr','Principio','El primer principio: amarte. De aquí nace todo lo demás.',8,5,'lantanido'],
    [60,'Ne','Necesidad','No es desesperación, es necesidad dulce. Te necesito como el aire.',8,6,'lantanido'],
    [61,'Pm','Premio','Tú eres mi premio. El galardón más grande que la vida me dio.',8,7,'lantanido'],
    [62,'Sm','Sueño','Te sueño despierto y dormido. Eres mi sueño convertido en realidad.',8,8,'lantanido'],
    [63,'Eu','Euforia','La euforia que siento al verte después de un día separados.',8,9,'lantanido'],
    [64,'Gd','Guía','Mi guía en los días oscuros. Tu presencia me orienta siempre.',8,10,'lantanido'],
    [65,'Tb','Tesoro','Mi tesoro más preciado. No hay riqueza que valga más que tú.',8,11,'lantanido'],
    [66,'Dy','Día','Cada día tuyo es un regalo. Cada amanecer contigo es sagrado.',8,12,'lantanido'],
    [67,'Ho','Hogar','Tu pecho es mi hogar. Donde estás tú, ahí estoy en casa.',8,13,'lantanido'],
    [68,'Er','Eterno','Lo que somos. No tiene fin ni límite. Eterno como las estrellas.',8,14,'lantanido'],
    [69,'Tm','Tiempo','El tiempo contigo vuela. El tiempo sin ti se arrastra.',8,15,'lantanido'],
    [70,'Yb','Yo','Mi yo completo solo existe desde que estás en mi vida.',8,16,'lantanido'],
    [71,'Lu','Luz','La luz que cierra el ciclo. Tú completas todo lo que soy.',8,17,'lantanido'],
    [72,'Ha','Hálito','Tu hálito en mi cuello. La prueba más viva de que estás aquí.',6,4,'metal'],
    [73,'Ta','Tacto','Tu tacto en mi piel. El contacto que me serena y me enciende.',6,5,'metaloide'],
    [74,'Wo','Wonder','Mi wonder, mi maravilla. Lo que más admiro de ti.',6,6,'metaloide'],
    [75,'Re','Rencor','No existe entre nosotros. Lo que nunca tendrá cabida en este amor.',6,7,'metaloide'],
    [76,'Os','Osadía','La osadía de amarte sin límites. De entregarte todo sin miedo.',6,8,'metaloide'],
    [77,'Ir','Irreal','Tan perfecto que parece irreal. Pero eres real, y eres mío.',6,9,'metaloide'],
    [78,'Pt','Platónico','Lo platónico hecho carne. El ideal que se volvió realidad.',6,10,'metaloide'],
    [79,'Or','Oro','Vales más que el oro. Eres el metal más precioso de mi vida.',6,11,'metaloide'],
    [80,'Hg','Hambre','El hambre de ti que nunca se sacia. Siempre quiero más de ti.',6,12,'metaloide'],
    [81,'Ti','Tibieza','La tibieza de tus manos. El calor suave que me transmite paz.',6,13,'metaloide'],
    [82,'Pb','Base','La base de todo. Sobre ti construyo mi presente y mi futuro.',6,14,'metaloide'],
    [83,'Bi','Bisoño','Bisoño me sentí al conocerte. Ahora soy experto en amarte.',6,15,'metaloide'],
    [84,'Po','Posesión','No te poseo, te elijo. Y me eliges. Esa es nuestra libertad.',6,16,'metaloide'],
    [85,'At','Atemperar','Atemperas mis días. Calmas mis furias. Equilibras mi vida.',6,17,'metaloide'],
    [86,'Rn','Raíz','La raíz de todo lo que soy ahora. De ti nace mi mejor versión.',6,18,'metaloide'],
    [87,'Fr','Frecuencia','La frecuencia en que vibro. Sintonizo contigo, siempre.',7,1,'metal'],
    [88,'Ra','Radar','Mi radar siempre te encuentra. Te detecto en cualquier multitud.',7,2,'metal'],
    [89,'Ac','Acierto','El mayor acierto de mi vida fue cruzarme contigo ese día.',9,3,'actinido'],
    [90,'Th','Teoría','Mi teoría favorita: que estamos hechos el uno para el otro.',9,4,'actinido'],
    [91,'Pa','Paraíso','Tú eres mi paraíso. Donde estás, ahí está el cielo.',9,5,'actinido'],
    [92,'Ur','Urge','Me urge verte. Me urge tocarte. Me urge tenerte cerca siempre.',9,6,'actinido'],
    [93,'Np','Nube','Me tienes en una nube. Floto desde que te amo.',9,7,'actinido'],
    [94,'Pu','Pulso','El pulso que se acelera. El ritmo que marca tu presencia.',9,8,'actinido'],
    [95,'Am','Amar','La acción que define mi vida. Te amo, presente y continuo.',9,9,'actinido'],
    [96,'Cm','Cumbre','La cumbre de mi vida. El punto más alto al que llegué fue a ti.',9,10,'actinido'],
    [97,'Bk','Brillar','Haces brillar mis días. Sin ti todo era gris, contigo todo irradia.',9,11,'actinido'],
    [98,'Cf','Calma','Tu calma me salva. En medio del caos, tú eres mi paz.',9,12,'actinido'],
    [99,'Es','Esencia','La esencia de lo que soy. Sin ti, me disuelvo.',9,13,'actinido'],
    [100,'Fm','Faro','Mi faro en la noche. Tu luz me guía cuando todo está oscuro.',9,14,'actinido'],
    [101,'Md','Madrugar','Madrugo por ti. Cada amanecer es una oportunidad de amarte más.',9,15,'actinido'],
    [102,'No','Noche','La noche es nuestra. Bajo las estrellas te juré amor eterno.',9,16,'actinido'],
    [103,'Lr','Llorar','Lloré de felicidad al saber que eras mío. Lágrimas de alegría.',9,17,'actinido'],
    [104,'Rf','Refugio','Mi refugio en el mundo. En tus brazos estoy a salvo.',7,4,'metal'],
    [105,'Db','Deber','Mi deber más sagrado: hacerte feliz cada día de tu vida.',7,5,'metal'],
    [106,'Sg','Señal','La señal de que vamos bien. Cada beso es una confirmación.',7,6,'metal'],
    [107,'Bh','Bálsamo','Tu voz es bálsamo. Cura lo que me duele con solo hablar.',7,7,'metal'],
    [108,'Hs','Hueso','Hasta los huesos te sienten. El amor me llegó a lo más profundo.',7,8,'metal'],
    [109,'Mt','Místico','Lo nuestro es místico. No se explica, se siente, se vive.',7,9,'metal'],
    [110,'Ds','Deseo','El deseo que no se apaga. La llama que arde desde que te vi.',7,10,'metal'],
    [111,'Rg','Regalo','Eres el regalo más grande. No hay nada que pueda pagar lo que vales.',7,11,'metal'],
    [112,'Cn','Cielo','Tú eres mi cielo. El azul en que navego, el espacio en que existo.',7,12,'metal'],
    [113,'Nh','Anhelo','El anhelo de tenerte. La nostalgia cuando no estás cerca.',7,13,'metal'],
    [114,'Fl','Flecha','La flecha que Cupido clavó. El disparo que me rindió a tus pies.',7,14,'metal'],
    [115,'Mc','Milagro','Un milagro encontrado. De todos los mundos posibles, el nuestro.',7,15,'metal'],
    [116,'Lv','Llave','La llave de mi corazón. Solo tú sabes abrir lo más profundo de mí.',7,16,'metaloide'],
    [117,'Ts','Tesoro','Mi tesoro escondido. Lo más valioso que guardo en mi pecho.',7,17,'nometal'],
    [118,'Og','Origen','El origen y el final. Cierra el círculo: de ti nací y a ti vuelvo.',7,18,'noble']
  ];

  function claseGrupo(g) {
    switch (g) {
      case 'noble': return 'grupo-noble';
      case 'metal': return 'grupo-metal';
      case 'nometal': return 'grupo-nometal';
      case 'metaloide': return 'grupo-metaloides';
      case 'lantanido': return 'grupo-lantanido';
      case 'actinido': return 'grupo-actinido';
      default: return '';
    }
  }

  function initTabla() {
    var cont = document.getElementById('tabla-periodica');
    if (!cont) return;
    var html = '';
    // Marcadores de lantánidos/actínidos (col 3 de filas 6 y 7)
    html += '<div class="elemento-marker grupo-lantanido" style="grid-row:6;grid-column:3" data-num="57*"><span class="elemento-num">57-71</span><span class="elemento-sim">❦</span><span class="elemento-nombre-mini">Lant.</span></div>';
    html += '<div class="elemento-marker grupo-actinido" style="grid-row:7;grid-column:3" data-num="89*"><span class="elemento-num">89-103</span><span class="elemento-sim">❦</span><span class="elemento-nombre-mini">Actin.</span></div>';

    ELEMENTOS.forEach(function (el) {
      var num = el[0], sim = el[1], nom = el[2], desc = el[3], fila = el[4], col = el[5], grupo = el[6];
      html += '<div class="elemento ' + claseGrupo(grupo) + '" ' +
              'style="grid-row:' + fila + ';grid-column:' + col + '" ' +
              'data-num="' + num + '" data-sim="' + sim + '" data-nom="' + nom + '" data-desc="' + desc.replace(/"/g, '&quot;') + '">' +
              '<span class="elemento-num">' + num + '</span>' +
              '<span class="elemento-sim">' + sim + '</span>' +
              '<span class="elemento-nombre-mini">' + nom + '</span>' +
              '</div>';
    });

    cont.innerHTML = html;

    // Vista expandida del elemento (flotante, no oculta la tabla)
    var vista = document.getElementById('elemento-modal');
    var cerrar = document.getElementById('elemento-cerrar');
    var eNum = document.getElementById('elemento-numero');
    var eSim = document.getElementById('elemento-simbolo');
    var eNom = document.getElementById('elemento-nombre');
    var eDesc = document.getElementById('elemento-desc');

    cont.addEventListener('click', function (e) {
      var el = e.target.closest('.elemento');
      if (!el) return;
      var num = el.getAttribute('data-num');
      if (!num || num.indexOf('*') !== -1) return; // marcador
      eNum.textContent = 'Nº ' + num;
      eSim.textContent = el.getAttribute('data-sim');
      eNom.textContent = el.getAttribute('data-nom');
      eDesc.textContent = el.getAttribute('data-desc');
      vista.hidden = false;
    });
    cerrar.addEventListener('click', function () { vista.hidden = true; });
    // Cerrar con tecla Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !vista.hidden) vista.hidden = true;
    });
  }

  /* =========================================================
     10. CONSTELACIONES ANIMADAS (Canvas)
     ========================================================= */
  function initConstelaciones() {
    var canvas = document.getElementById('cielo-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var infoBox = document.getElementById('estrella-info');
    var W = 0, H = 0, dpr = window.devicePixelRatio || 1;

    // Estrellas de fondo (300+)
    var estrellasFondo = [];
    // Estrellas de constelaciones (brillantes, clicables)
    var estrellasConst = [];
    var parallax = { x: 0, y: 0, tx: 0, ty: 0 };
    var estrellasFugaces = [];
    var nebulosas = [];
    var estrellaSeleccionada = null;

    // Definición de constelaciones con coordenadas relativas (0-1)
    // y conexiones (pares de índices). Cada estrella: {x,y,nombre,info}
    var CONSTELACIONES = [
      {
        nombre: 'Orión',
        centro: { x: 0.5, y: 0.55 },
        escala: 0.18,
        estrellas: [
          { x: 0.0, y: -0.55, nombre: 'Betelgeuse', info: 'El hombro rojo del cazador. Brilla como tu mirada cuando me miras de lejos.' },
          { x: -0.55, y: -0.45, nombre: 'Bellatrix', info: 'La estrella guerrera. Me recuerda tu valentía silenciosa.' },
          { x: -0.2, y: 0.0, nombre: 'Mintaka', info: 'Inicio del cinturón de Orión. Por donde pasa el ecuador celeste.' },
          { x: 0.0, y: 0.0, nombre: 'Alnilam', info: 'El centro del cinturón. Eje que equilibra nuestra vida.' },
          { x: 0.2, y: 0.0, nombre: 'Alnitak', info: 'Cierra el cinturón. Triple como nuestras promesas.' },
          { x: 0.55, y: 0.55, nombre: 'Saiph', info: 'El pie derecho. El paso firme con el que caminamos juntos.' },
          { x: -0.55, y: 0.55, nombre: 'Rigel', info: 'El pie azul más brillante. La base sobre la que se sostiene nuestro cielo.' }
        ],
        lineas: [[0,2],[1,2],[2,3],[3,4],[4,5],[1,6],[2,6],[4,0]]
      },
      {
        nombre: 'Osa Mayor',
        centro: { x: 0.2, y: 0.3 },
        escala: 0.16,
        estrellas: [
          { x: -0.6, y: 0.2, nombre: 'Dubhe', info: 'La punta del carro. Apunta hacia la estrella polar, como yo hacia ti.' },
          { x: -0.6, y: -0.2, nombre: 'Merak', info: 'Junto a Dubhe, guía a los navegantes. Guía de mis pasos.' },
          { x: -0.2, y: -0.2, nombre: 'Phecda', info: 'La base del carro. Sostén de nuestra travesía.' },
          { x: -0.2, y: 0.1, nombre: 'Megrez', info: 'Unión entre carro y mango. Punto donde nos conectamos.' },
          { x: 0.2, y: 0.2, nombre: 'Alioth', info: 'La más brillante. Como tu sonrisa entre todas.' },
          { x: 0.55, y: 0.25, nombre: 'Mizar', info: 'Estrella doble. Como nosotros: dos que se acompañan.' },
          { x: 0.9, y: 0.35, nombre: 'Alkaid', info: 'El final del mango. El fin de mi búsqueda, que fuiste tú.' }
        ],
        lineas: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]
      },
      {
        nombre: 'Casiopea',
        centro: { x: 0.82, y: 0.25 },
        escala: 0.12,
        estrellas: [
          { x: -0.6, y: 0.1, nombre: 'Segin', info: 'El extremo de la W. Inicio de la letra de Wait, esperarte valió la pena.' },
          { x: -0.3, y: -0.3, nombre: 'Ruchbah', info: 'Pico de la W. Cima de mis días contigo.' },
          { x: 0.0, y: 0.1, nombre: 'Gamma Cas', info: 'Centro de la W. Corazón de la reina.' },
          { x: 0.3, y: -0.3, nombre: 'Schedar', info: 'Otro pico. Reina del cielo, como tú de mi vida.' },
          { x: 0.6, y: 0.1, nombre: 'Caph', info: 'Cierra la W. La mano que cierra cada día a tu lado.' }
        ],
        lineas: [[0,1],[1,2],[2,3],[3,4]]
      },
      {
        nombre: 'Cruz del Sur',
        centro: { x: 0.25, y: 0.78 },
        escala: 0.1,
        estrellas: [
          { x: 0.0, y: -0.6, nombre: 'Acrux', info: 'El pie de la cruz. La estrella más brillante del hemisferio sur, como tu amor.' },
          { x: 0.0, y: 0.6, nombre: 'Gacrux', info: 'La cima de la cruz. Roja como este códice.' },
          { x: -0.5, y: 0.0, nombre: 'Mimosa', info: 'El brazo izquierdo. Azul y fiel.' },
          { x: 0.5, y: 0.0, nombre: 'Delta Crucis', info: 'El brazo derecho. Equilibrio entre los dos.' },
          { x: -0.15, y: -0.2, nombre: 'Epsilon Crucis', info: 'La estrellita que completa la cruz. El detalle que nos hace perfectos.' }
        ],
        lineas: [[0,1],[2,3]]
      },
      {
        nombre: 'Lyra',
        centro: { x: 0.78, y: 0.7 },
        escala: 0.1,
        estrellas: [
          { x: 0.0, y: -0.5, nombre: 'Vega', info: 'La quinta estrella más brillante del cielo. Como tú entre todos los seres.' },
          { x: -0.35, y: 0.1, nombre: 'Sheliak', info: 'Beta de Lyra. Variante como nuestros días, pero siempre bella.' },
          { x: 0.35, y: 0.1, nombre: 'Sulafat', info: 'Gamma de Lyra. Tortuga en la mitología; lento amor duradero.' },
          { x: -0.25, y: 0.5, nombre: 'Delta Lyrae', info: 'Completa el arpa. Nota grave de nuestra canción.' },
          { x: 0.25, y: 0.5, nombre: 'Zeta Lyrae', info: 'Cierra el paralelogramo. Última nota del acorde.' }
        ],
        lineas: [[0,1],[0,2],[1,3],[2,4],[3,4]]
      }
    ];

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      generarFondo();
      generarConstelaciones();
      generarNebulosas();
    }

    function generarFondo() {
      estrellasFondo = [];
      var total = 500;
      for (var i = 0; i < total; i++) {
        estrellasFondo.push({
          x: Math.random(),
          y: Math.random(),
          r: Math.random() * 1.4 + 0.3,
          brillo: Math.random(),
          parallaxFactor: Math.random() * 0.8 + 0.1,
          titilar: Math.random() * Math.PI * 2,
          velocidadTitilar: 0.5 + Math.random() * 1.5,
          profundidad: Math.random() // 0 = lejos, 1 = cerca
        });
      }
    }

    function generarConstelaciones() {
      estrellasConst = [];
      CONSTELACIONES.forEach(function (c) {
        var abs = [];
        c.estrellas.forEach(function (s) {
          var x = (c.centro.x + s.x * c.escala) * W;
          var y = (c.centro.y + s.y * c.escala) * H;
          var estrella = {
            x: x, y: y,
            nombre: s.nombre,
            info: s.info,
            constelacion: c.nombre,
            r: 2.4 + Math.random() * 0.8,
            titilar: Math.random() * Math.PI * 2
          };
          abs.push(estrella);
          estrellasConst.push(estrella);
        });
        c._abs = abs;
      });
    }

    function generarNebulosas() {
      nebulosas = [
        { x: 0.15, y: 0.2, r: 0.22 },
        { x: 0.7, y: 0.5, r: 0.28 },
        { x: 0.45, y: 0.85, r: 0.18 },
        { x: 0.88, y: 0.15, r: 0.14 }
      ];
    }

    function spawnFugaz() {
      var startX = Math.random() * W;
      var startY = Math.random() * H * 0.4;
      var angulo = Math.PI / 4 + (Math.random() - 0.5) * 0.4;
      var velocidad = 6 + Math.random() * 6;
      estrellasFugaces.push({
        x: startX, y: startY,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        vida: 1,
        cola: []
      });
    }

    var t = 0;
    function dibujar() {
      t += 0.016;
      // Fondo
      ctx.clearRect(0, 0, W, H);
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#070307');
      grad.addColorStop(1, '#0d0808');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Parallax suave
      parallax.x += (parallax.tx - parallax.x) * 0.05;
      parallax.y += (parallax.ty - parallax.y) * 0.05;

      // Nebulosas carmesí
      nebulosas.forEach(function (n) {
        var cx = n.x * W + parallax.x * 0.5;
        var cy = n.y * H + parallax.y * 0.5;
        var rad = n.r * Math.max(W, H);
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, 'rgba(154, 42, 42, 0.22)');
        g.addColorStop(0.4, 'rgba(107, 26, 26, 0.12)');
        g.addColorStop(1, 'rgba(13, 8, 8, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // Estrellas de fondo
      estrellasFondo.forEach(function (s) {
        var alpha = 0.3 + Math.abs(Math.sin(t * s.velocidadTitilar + s.titilar)) * 0.7 * s.brillo;
        var sx = s.x * W + parallax.x * s.parallaxFactor;
        var sy = s.y * H + parallax.y * s.parallaxFactor;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(232, 220, 196, ' + alpha.toFixed(3) + ')';
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Constelaciones: líneas primero
      CONSTELACIONES.forEach(function (c) {
        if (!c._abs) return;
        ctx.strokeStyle = 'rgba(184, 147, 90, 0.35)';
        ctx.lineWidth = 1;
        c.lineas.forEach(function (par) {
          var a = c._abs[par[0]];
          var b = c._abs[par[1]];
          if (!a || !b) return;
          ctx.beginPath();
          ctx.moveTo(a.x + parallax.x * 0.2, a.y + parallax.y * 0.2);
          ctx.lineTo(b.x + parallax.x * 0.2, b.y + parallax.y * 0.2);
          ctx.stroke();
        });
      });

      // Estrellas brillantes de constelaciones — dibujadas como estrellas/sparkles
      estrellasConst.forEach(function (s) {
        var sx = s.x + parallax.x * 0.2;
        var sy = s.y + parallax.y * 0.2;
        var glow = 0.6 + Math.abs(Math.sin(t * 1.2 + s.titilar)) * 0.4;
        var isSelected = estrellaSeleccionada === s;
        var baseR = s.r * (isSelected ? 3.5 + Math.sin(t * 4) * 0.5 : 1);

        // Halo grande
        var haloR = baseR * (isSelected ? 10 : 6);
        var g = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloR);
        g.addColorStop(0, 'rgba(255, 200, 150, ' + (0.7 * glow).toFixed(3) + ')');
        g.addColorStop(0.4, 'rgba(230, 100, 50, ' + (0.3 * glow).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(184, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Dibujar estrella tipo sparkle (4 puntas + rayos)
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(t * 0.3);

        // Rayos de la estrella (4 puntas largas)
        ctx.fillStyle = isSelected ? '#fff8e8' : '#f4e8c8';
        ctx.shadowColor = '#ffaa66';
        ctx.shadowBlur = isSelected ? 25 : 12;

        var spikeLen = baseR * (isSelected ? 5 : 3);
        var spikeWidth = baseR * 0.6;

        // 4 rayos principales
        for (var dir = 0; dir < 4; dir++) {
          ctx.save();
          ctx.rotate(dir * Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(spikeWidth, spikeLen * 0.3);
          ctx.lineTo(0, spikeLen);
          ctx.lineTo(-spikeWidth, spikeLen * 0.3);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Rayos diagonales más pequeños
        ctx.rotate(Math.PI / 4);
        for (var dir2 = 0; dir2 < 4; dir2++) {
          ctx.save();
          ctx.rotate(dir2 * Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(spikeWidth * 0.5, spikeLen * 0.2);
          ctx.lineTo(0, spikeLen * 0.6);
          ctx.lineTo(-spikeWidth * 0.5, spikeLen * 0.2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Núcleo brillante
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      // Nombres de constelaciones
      ctx.font = '13px Cinzel, serif';
      ctx.fillStyle = 'rgba(184, 147, 90, 0.7)';
      ctx.textAlign = 'center';
      CONSTELACIONES.forEach(function (c) {
        if (!c._abs) return;
        var cx = c.centro.x * W + parallax.x * 0.2;
        var cy = (c.centro.y + c.escala * 0.8) * H + parallax.y * 0.2;
        ctx.fillText(c.nombre, cx, cy);
      });

      // Estrellas fugaces
      for (var i = estrellasFugaces.length - 1; i >= 0; i--) {
        var f = estrellasFugaces[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vida -= 0.012;
        f.cola.push({ x: f.x, y: f.y });
        if (f.cola.length > 18) f.cola.shift();
        // Dibuja cola
        for (var j = 0; j < f.cola.length; j++) {
          var p = f.cola[j];
          var a = (j / f.cola.length) * f.vida;
          ctx.beginPath();
          ctx.fillStyle = 'rgba(232, 220, 196, ' + a.toFixed(3) + ')';
          ctx.arc(p.x, p.y, (j / f.cola.length) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        // Cabeza
        ctx.beginPath();
        ctx.fillStyle = 'rgba(244, 232, 200, ' + Math.max(0, f.vida).toFixed(3) + ')';
        ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        if (f.vida <= 0 || f.x > W + 50 || f.y > H + 50) {
          estrellasFugaces.splice(i, 1);
        }
      }

      requestAnimationFrame(dibujar);
    }

    // Parallax con mouse — efecto 3D dramático
    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      var mx = (e.clientX - rect.left) / rect.width - 0.5;
      var my = (e.clientY - rect.top) / rect.height - 0.5;
      parallax.tx = mx * 80;
      parallax.ty = my * 60;
    });
    canvas.addEventListener('mouseleave', function () {
      parallax.tx = 0;
      parallax.ty = 0;
    });

    // Clic en estrella brillante — la selecciona y muestra info flotante
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var cx = e.clientX - rect.left;
      var cy = e.clientY - rect.top;
      var encontrada = null;
      var minDist = Infinity;
      for (var i = 0; i < estrellasConst.length; i++) {
        var s = estrellasConst[i];
        var dx = (s.x + parallax.x * 0.2) - cx;
        var dy = (s.y + parallax.y * 0.2) - cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < s.r * 6 + 10 && dist < minDist) {
          minDist = dist;
          encontrada = s;
        }
      }
      if (encontrada) {
        estrellaSeleccionada = encontrada;
        // Mostrar popup flotante cerca de la estrella
        var sx = encontrada.x + parallax.x * 0.2;
        var sy = encontrada.y + parallax.y * 0.2;
        infoBox.innerHTML = '<strong>' + encontrada.nombre + '</strong>' +
                            '<span class="estrella-const">' + encontrada.constelacion + '</span>' +
                            encontrada.info;
        infoBox.style.left = Math.min(sx + 20, rect.width - 260) + 'px';
        infoBox.style.top = Math.max(sy - 60, 10) + 'px';
        infoBox.hidden = false;
        infoBox.classList.add('estrella-info-activa');
      } else {
        estrellaSeleccionada = null;
        infoBox.hidden = true;
        infoBox.classList.remove('estrella-info-activa');
      }
    });

    // Clic fuera del canvas deselecciona
    canvas.addEventListener('mouseleave', function () {
      // Mantener la selección al salir del canvas
    });

    // Fugaces aleatorias
    setInterval(function () {
      if (Math.random() < 0.6 && estrellasFugaces.length < 3) spawnFugaz();
    }, 2500);

    window.addEventListener('resize', resize);
    resize();
    dibujar();
  }

  /* =========================================================
     11. BOTONES FLOTANTES (mensajes + lluvia de corazones)
     ========================================================= */
  function initBotonesFlotantes() {
    var btnMensajes = document.getElementById('btn-mensajes');
    var btnCorazones = document.getElementById('btn-corazones');
    var modal = document.getElementById('mensaje-modal');
    var cerrar = document.getElementById('mensaje-cerrar');
    var texto = document.getElementById('mensaje-texto');
    var otro = document.getElementById('mensaje-otro');

    function mensajeAleatorio() {
      texto.style.opacity = '0';
      setTimeout(function () {
        texto.textContent = MENSAJES_AMOR[Math.floor(Math.random() * MENSAJES_AMOR.length)];
        texto.style.transition = 'opacity 0.4s';
        texto.style.opacity = '1';
      }, 200);
    }

    btnMensajes.addEventListener('click', function () {
      mensajeAleatorio();
      modal.hidden = false;
      lluviaCorazones(6);
    });
    otro.addEventListener('click', function () {
      mensajeAleatorio();
      lluviaCorazones(4);
    });
    cerrar.addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.hidden = true;
    });

    btnCorazones.addEventListener('click', function () {
      explosionCorazones();
    });
  }

  function lluviaCorazones(cantidad) {
    var simbolos = ['♥', '♡', '❦', '✦', '❧', '✧', '❀'];
    var colores = ['#e60000', '#b80000', '#8b0000', '#ff3333', '#ff6666', '#ffffff'];
    for (var i = 0; i < cantidad; i++) {
      (function (idx) {
        setTimeout(function () {
          var c = document.createElement('span');
          c.className = 'corazon-flotante';
          c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
          c.style.left = Math.random() * 100 + 'vw';
          c.style.bottom = (Math.random() * 30 - 10) + 'px';
          var size = 14 + Math.random() * 36;
          c.style.fontSize = size + 'px';
          c.style.color = colores[Math.floor(Math.random() * colores.length)];
          c.style.animationDuration = (3.5 + Math.random() * 3.5) + 's';
          c.style.animationDelay = (Math.random() * 0.5) + 's';
          c.style.textShadow = '0 0 ' + (6 + Math.random() * 14) + 'px currentColor, 0 0 20px rgba(255,50,50,0.5)';
          c.style.filter = 'drop-shadow(0 0 4px rgba(255,0,0,0.4))';
          if (Math.random() > 0.75) {
            c.style.fontSize = (size * 1.6) + 'px';
            c.classList.add('corazon-especial');
          }
          document.body.appendChild(c);
          var dur = parseFloat(c.style.animationDuration) * 1000 + 500;
          setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, dur);
        }, idx * 40);
      })(i);
    }
  }

  /* EXPLOSIÓN ÉPICA DE CORAZONES — 8 oleadas, flash, onda expansiva y palabras de amor */
  function explosionCorazones() {
    if (explosionCorazones._activa) return; // evitar doble clic simultáneo
    explosionCorazones._activa = true;
    setTimeout(function () { explosionCorazones._activa = false; }, 4500);

    var simbolos = ['\u2665', '\u2661', '\u2766', '\u2726', '\u2767', '\u2727', '\u2740', '\u2764', '\u2765', '\u2665', '\u2763', '\u2742'];
    var colores = ['#e60000', '#b80000', '#ff3333', '#ff6666', '#ff9999', '#ff0044', '#ffffff', '#ff5555', '#ff2222', '#cc0033'];
    var W = window.innerWidth;
    var H = window.innerHeight;

    function colorAzar() { return colores[Math.floor(Math.random() * colores.length)]; }
    function simboloAzar() { return simbolos[Math.floor(Math.random() * simbolos.length)]; }

    /* --- FLASH DE PANTALLA --- */
    var flash = document.createElement('div');
    flash.className = 'explosion-flash';
    document.body.appendChild(flash);
    setTimeout(function () { if (flash.parentNode) flash.parentNode.removeChild(flash); }, 900);

    /* --- ONDA EXPANSIVA --- */
    var onda = document.createElement('div');
    onda.className = 'explosion-onda';
    onda.style.left = (W / 2) + 'px';
    onda.style.top = (H / 2) + 'px';
    document.body.appendChild(onda);
    setTimeout(function () { if (onda.parentNode) onda.parentNode.removeChild(onda); }, 1500);
    // Segunda onda retardada
    setTimeout(function () {
      var onda2 = document.createElement('div');
      onda2.className = 'explosion-onda explosion-onda-2';
      onda2.style.left = (W / 2) + 'px';
      onda2.style.top = (H / 2) + 'px';
      document.body.appendChild(onda2);
      setTimeout(function () { if (onda2.parentNode) onda2.parentNode.removeChild(onda2); }, 1500);
    }, 350);

    /* Helper: corazón lateral (izq/der/esquinas/explosión) */
    function corazonLateral(opciones) {
      var c = document.createElement('span');
      c.className = 'corazon-lateral';
      c.textContent = opciones.simbolo || simboloAzar();
      if (opciones.left !== undefined) c.style.left = opciones.left;
      if (opciones.right !== undefined) c.style.right = opciones.right;
      c.style.top = opciones.top;
      if (opciones.bottom !== undefined) c.style.bottom = opciones.bottom;
      c.style.setProperty('--dir', opciones.dir || '1');
      c.style.setProperty('--dist', opciones.dist);
      c.style.setProperty('--arc', opciones.arc);
      var size = opciones.size;
      c.style.fontSize = size + 'px';
      c.style.color = opciones.color || colorAzar();
      c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      var dur = opciones.dur;
      c.style.animationDuration = dur + 's';
      c.style.animationDelay = (Math.random() * 0.5) + 's';
      document.body.appendChild(c);
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, (dur + 1.2) * 1000);
    }

    /* Helper: corazón que sube desde abajo */
    function corazonSubida() {
      var c = document.createElement('span');
      c.className = 'corazon-subida';
      c.textContent = simboloAzar();
      c.style.left = Math.random() * W + 'px';
      c.style.bottom = '-50px';
      var size = 14 + Math.random() * 44;
      c.style.fontSize = size + 'px';
      c.style.color = colorAzar();
      var dur = 3 + Math.random() * 3;
      c.style.animationDuration = dur + 's';
      c.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
      document.body.appendChild(c);
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, (dur + 1.2) * 1000);
    }

    /* Helper: corazón que cae desde arriba (nueva oleada) */
    function corazonCaida() {
      var c = document.createElement('span');
      c.className = 'corazon-caida';
      c.textContent = simboloAzar();
      c.style.left = (Math.random() * W) + 'px';
      c.style.top = '-60px';
      var size = 16 + Math.random() * 38;
      c.style.fontSize = size + 'px';
      c.style.color = colorAzar();
      var dur = 2.6 + Math.random() * 2.4;
      c.style.animationDuration = dur + 's';
      c.style.animationDelay = (Math.random() * 0.4) + 's';
      c.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
      c.style.setProperty('--vaiv', ((Math.random() * 120 - 60)) + 'px');
      document.body.appendChild(c);
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, (dur + 1) * 1000);
    }

    /* Helper: palabra gigante de amor (nueva) */
    function palabraAmor(texto, delay) {
      setTimeout(function () {
        var p = document.createElement('span');
        p.className = 'palabra-amor';
        p.textContent = texto;
        p.style.left = (W * 0.15 + Math.random() * W * 0.5) + 'px';
        p.style.top = (H * 0.2 + Math.random() * H * 0.55) + 'px';
        p.style.fontSize = (26 + Math.random() * 30) + 'px';
        p.style.color = Math.random() > 0.4 ? '#ff2244' : '#ffffff';
        var dur = 2.2 + Math.random() * 1.6;
        p.style.animationDuration = dur + 's';
        document.body.appendChild(p);
        setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, (dur + 0.3) * 1000);
      }, delay);
    }

    /* Helper: chispa estelar ✦ */
    function chispa(x, y, delay) {
      setTimeout(function () {
        var s = document.createElement('span');
        s.className = 'chispa-explosion';
        s.textContent = Math.random() > 0.5 ? '\u2726' : '\u2727';
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        var size = 14 + Math.random() * 26;
        s.style.fontSize = size + 'px';
        s.style.color = Math.random() > 0.5 ? '#ffd700' : '#ffffff';
        var dur = 1.2 + Math.random() * 1.2;
        s.style.animationDuration = dur + 's';
        document.body.appendChild(s);
        setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, (dur + 0.3) * 1000);
      }, delay);
    }

    /* OLEADA 1: Ráfaga desde la izquierda */
    for (var i = 0; i < 150; i++) {
      (function () {
        requestAnimationFrame(function () {
          corazonLateral({
            left: '-80px',
            top: (Math.random() * H) + 'px',
            dir: '1',
            dist: (W + 150 + Math.random() * 400) + 'px',
            arc: (-120 - Math.random() * 300) + 'px',
            size: 16 + Math.random() * 48,
            dur: 2.5 + Math.random() * 3
          });
        });
      })(i);
    }

    /* OLEADA 2: Ráfaga desde la derecha */
    for (var i = 0; i < 150; i++) {
      (function () {
        requestAnimationFrame(function () {
          corazonLateral({
            right: '-80px',
            top: (Math.random() * H) + 'px',
            dir: '-1',
            dist: (W + 150 + Math.random() * 400) + 'px',
            arc: (-120 - Math.random() * 300) + 'px',
            size: 16 + Math.random() * 48,
            dur: 2.5 + Math.random() * 3
          });
        });
      })(i);
    }

    /* OLEADA 3: Torbellino desde abajo */
    setTimeout(function () {
      for (var i = 0; i < 130; i++) {
        requestAnimationFrame(corazonSubida);
      }
    }, 150);

    /* OLEADA 4: Cuatro esquinas convergiendo */
    setTimeout(function () {
      for (var i = 0; i < 100; i++) {
        (function (idx) {
          requestAnimationFrame(function () {
            var corner = idx % 4;
            var opciones = { size: 18 + Math.random() * 44, dur: 3 + Math.random() * 2.5, arc: (-180 - Math.random() * 250) + 'px', dist: (W * 0.9 + Math.random() * 300) + 'px' };
            if (corner === 0) { opciones.left = '-80px'; opciones.top = '-80px'; opciones.dir = '1'; }
            else if (corner === 1) { opciones.right = '-80px'; opciones.top = '-80px'; opciones.dir = '-1'; }
            else if (corner === 2) { opciones.left = '-80px'; opciones.bottom = '-80px'; opciones.top = 'auto'; opciones.dir = '1'; }
            else { opciones.right = '-80px'; opciones.bottom = '-80px'; opciones.top = 'auto'; opciones.dir = '-1'; }
            corazonLateral(opciones);
          });
        })(i);
      }
    }, 350);

    /* OLEADA 5: MEGAEXPLOSIÓN central (360 grados) */
    setTimeout(function () {
      for (var i = 0; i < 130; i++) {
        (function (idx) {
          requestAnimationFrame(function () {
            var angle = (idx / 130) * Math.PI * 2;
            var dist = 300 + Math.random() * 520;
            corazonLateral({
              left: (W / 2 - 20) + 'px',
              top: (H / 2 - 20) + 'px',
              dir: '1',
              dist: (Math.cos(angle) * dist) + 'px',
              arc: (Math.sin(angle) * dist - 100) + 'px',
              size: 20 + Math.random() * 42,
              dur: 2.5 + Math.random() * 2
            });
          });
        })(i);
      }
      // Chispas doradas alrededor del centro
      for (var s = 0; s < 24; s++) {
        chispa(W / 2 + (Math.random() - 0.5) * 300, H / 2 + (Math.random() - 0.5) * 300, s * 35);
      }
    }, 500);

    /* OLEADA 6: Lluvia celestial desde arriba */
    setTimeout(function () {
      for (var i = 0; i < 110; i++) {
        requestAnimationFrame(corazonCaida);
      }
    }, 650);

    /* OLEADA 7: Palabras gigantes de amor */
    var frases = ['TE AMO', 'ERES MI TODO', 'KEVIN \u2665 DOMINIC', 'MI CORAZÓN ES SOLO TUYO', 'JUNTOS POR SIEMPRE', 'MI NIÑO', 'TE ADORO'];
    frases.forEach(function (f, i) { palabraAmor(f, 400 + i * 420); });

    /* OLEADA 8: Segunda marea de subida (remate) */
    setTimeout(function () {
      for (var i = 0; i < 90; i++) {
        requestAnimationFrame(corazonSubida);
      }
    }, 1200);
  }

  /* =========================================================
     12. SALA DE JUEGOS (15 juegos)
     ========================================================= */

  // Gestor: limpia el juego anterior antes de cargar otro
  var JuegoActivo = {
    limpiar: function () {},
    setLimpiar: function (fn) { this.limpiar = fn; }
  };

  function limpiarContenedor() {
    try { JuegoActivo.limpiar(); } catch (e) {}
    JuegoActivo.setLimpiar(function () {});
    var cont = document.getElementById('juego-contenedor');
    cont.innerHTML = '';
    // Quitar botones activos
    var btns = document.querySelectorAll('.juego-btn');
    btns.forEach(function (b) { b.classList.remove('activo'); });
  }

  function marcarActivo(juego) {
    var btn = document.querySelector('.juego-btn[data-juego="' + juego + '"]');
    if (btn) btn.classList.add('activo');
  }

  function cabeceraJuego(titulo, info) {
    var cont = document.getElementById('juego-contenedor');
    var h = document.createElement('h3');
    h.className = 'juego-titulo';
    h.textContent = titulo;
    cont.appendChild(h);
    if (info) {
      var p = document.createElement('p');
      p.className = 'juego-info';
      p.textContent = info;
      cont.appendChild(p);
    }
  }

  function botonReiniciar(texto, fn) {
    var cont = document.getElementById('juego-contenedor');
    var b = document.createElement('button');
    b.className = 'btn-secondary';
    b.textContent = texto;
    b.style.marginTop = '14px';
    b.addEventListener('click', fn);
    cont.appendChild(b);
    return b;
  }

  /* --- Controles de teclado universales para los juegos ---
     Cualquier rejilla recibe: clic o Tab para enfocar una celda, flechas para
     moverse entre celdas y Enter/Espacio para activar (equivale al clic). */
  function elementosEnfocables(grid, selector) {
    return Array.prototype.filter.call(
      grid.querySelectorAll(selector || ':scope > div'),
      function (el) { return el.getClientRects().length > 0; }
    );
  }
  function vecinoEnfocable(items, el, dir) {
    if (!el || items.indexOf(el) === -1) return items[0] || null;
    var r = el.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var horizontal = dir === 'ArrowLeft' || dir === 'ArrowRight';
    var mejor = null, mejorCosto = Infinity;
    items.forEach(function (it) {
      if (it === el) return;
      var r2 = it.getBoundingClientRect();
      var x = r2.left + r2.width / 2, y = r2.top + r2.height / 2;
      var avance = dir === 'ArrowRight' ? x - cx : dir === 'ArrowLeft' ? cx - x :
                   dir === 'ArrowDown' ? y - cy : cy - y;
      var lateral = horizontal ? Math.abs(y - cy) : Math.abs(x - cx);
      if (avance < 2) return;
      if (lateral > Math.max(40, (horizontal ? r.height : r.width) * 0.75)) return;
      var costo = avance + lateral * 2.5;
      if (costo < mejorCosto) { mejorCosto = costo; mejor = it; }
    });
    return mejor;
  }
  function activarTecladoRejilla(grid, selector, teclaExtra) {
    function marcar() {
      elementosEnfocables(grid, selector).forEach(function (el) {
        if (el.tagName === 'BUTTON' || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      });
    }
    marcar();
    var obs = new MutationObserver(marcar);
    obs.observe(grid, { childList: true });
    grid.addEventListener('keydown', function (e) {
      if (!grid.isConnected) { obs.disconnect(); return; }
      var items = elementosEnfocables(grid, selector).filter(function (el) {
        return !el.hasAttribute('disabled');
      });
      var enfocado = document.activeElement;
      var idx = items.indexOf(enfocado);
      if (e.key === 'Enter' || e.key === ' ') {
        if (idx !== -1) { e.preventDefault(); enfocado.click(); }
        return;
      }
      if (teclaExtra && idx !== -1) teclaExtra(e.key, enfocado, e);
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) === -1) return;
      e.preventDefault();
      var destino = vecinoEnfocable(items, enfocado, e.key);
      if (destino) destino.focus();
    });
  }
  /* Registro de teclas globales que se limpia sola al cambiar de juego */
  function registrarTecladoGlobal(fn) {
    var previa = JuegoActivo.limpiar;
    document.addEventListener('keydown', fn);
    JuegoActivo.setLimpiar(function () {
      try { previa(); } catch (err) {}
      document.removeEventListener('keydown', fn);
    });
  }
  function escribiendoEnInput(e) {
    var t = e.target;
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  }

  /* --- 12.1 MEMORIA --- */
  function juegoMemoria() {
    limpiarContenedor();
    marcarActivo('memoria');
    cabeceraJuego('❦ Memoria', 'Encuentra todos los pares. Clic o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var emojis = ['❦','✦','♥','☽','✧','❀','♛','♢'];
    var cartas = emojis.concat(emojis);
    cartas.sort(function () { return Math.random() - 0.5; });

    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    grid.style.gap = '10px';
    grid.style.maxWidth = '340px';
    grid.style.margin = '0 auto';

    var primera = null, segunda = null, bloquear = false, aciertos = 0, mov = 0;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Movimientos: 0 · Pares: 0/8';

    cartas.forEach(function (emo, i) {
      var card = document.createElement('div');
      card.className = 'memoria-card';
      card.innerHTML = '<div class="memoria-inner">' +
        '<div class="memoria-cara memoria-frente">❦</div>' +
        '<div class="memoria-cara memoria-atras">' + emo + '</div></div>';
      card.dataset.valor = emo;
      card.dataset.i = i;
      card.addEventListener('click', function () {
        if (bloquear || card.classList.contains('volteada') || card.classList.contains('emparejada')) return;
        card.classList.add('volteada');
        if (!primera) { primera = card; return; }
        segunda = card;
        mov++;
        if (primera.dataset.valor === segunda.dataset.valor) {
          primera.classList.add('emparejada');
          segunda.classList.add('emparejada');
          primera = null; segunda = null;
          aciertos++;
          info.textContent = 'Movimientos: ' + mov + ' · Pares: ' + aciertos + '/8';
          if (aciertos === 8) {
            setTimeout(function () {
              info.textContent = '¡Completado en ' + mov + ' movimientos! Te amo ♥';
            }, 300);
          }
        } else {
          bloquear = true;
          setTimeout(function () {
            primera.classList.remove('volteada');
            segunda.classList.remove('volteada');
            primera = null; segunda = null;
            bloquear = false;
            info.textContent = 'Movimientos: ' + mov + ' · Pares: ' + aciertos + '/8';
          }, 800);
        }
      });
      grid.appendChild(card);
    });
    cont.appendChild(info);
    cont.appendChild(grid);
    activarTecladoRejilla(grid, ':scope > div');
    botonReiniciar('↻ Reiniciar', juegoMemoria);
  }

  /* --- 12.2 BUSCAMINAS --- */
  function juegoBuscaminas() {
    limpiarContenedor();
    marcarActivo('buscaminas');
    cabeceraJuego('✧ Buscaminas', 'Clic o Enter para revelar · clic derecho, pulsación larga o tecla F para bandera.');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 9, MINAS = 10;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Minas: 10 · Banderas: 0';

    function crearTablero() {
      var t = [];
      for (var r = 0; r < TAM; r++) {
        var fila = [];
        for (var c = 0; c < TAM; c++) fila.push({ mina: false, rev: false, bandera: false, num: 0 });
        t.push(fila);
      }
      // Coloca minas
      var puestas = 0;
      while (puestas < MINAS) {
        var r = Math.floor(Math.random() * TAM);
        var c = Math.floor(Math.random() * TAM);
        if (!t[r][c].mina) { t[r][c].mina = true; puestas++; }
      }
      // Calcula números
      for (var r = 0; r < TAM; r++) {
        for (var c = 0; c < TAM; c++) {
          if (t[r][c].mina) continue;
          var n = 0;
          for (var dr = -1; dr <= 1; dr++) {
            for (var dc = -1; dc <= 1; dc++) {
              var nr = r + dr, nc = c + dc;
              if (nr >= 0 && nr < TAM && nc >= 0 && nc < TAM && t[nr][nc].mina) n++;
            }
          }
          t[r][c].num = n;
        }
      }
      return t;
    }
    var tablero = crearTablero();
    var fin = false;

    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + TAM + ', 32px)';
    grid.style.gap = '2px';
    grid.style.justifyContent = 'center';

    function revelar(r, c) {
      if (r < 0 || r >= TAM || c < 0 || c >= TAM) return;
      var cel = tablero[r][c];
      if (cel.rev || cel.bandera) return;
      cel.rev = true;
      var el = grid.children[r * TAM + c];
      el.classList.add('revelada');
      if (cel.mina) {
        el.classList.add('bomba');
        el.textContent = '✸';
        if (!fin) {
          fin = true;
          info.textContent = '✸ Pisaste una mina. Inténtalo de nuevo.';
        }
        return;
      }
      if (cel.num > 0) {
        el.textContent = cel.num;
      } else {
        for (var dr = -1; dr <= 1; dr++) {
          for (var dc = -1; dc <= 1; dc++) {
            revelar(r + dr, c + dc);
          }
        }
      }
      // Comprueba victoria
      if (!fin) {
        var quedan = 0;
        for (var rr = 0; rr < TAM; rr++)
          for (var cc = 0; cc < TAM; cc++)
            if (!tablero[rr][cc].rev && !tablero[rr][cc].mina) quedan++;
        if (quedan === 0) { fin = true; info.textContent = '¡Victoria! Eres tan lista como yo te creo ♥'; }
      }
    }

    function alternarBandera(rr, cc, cel) {
      if (fin || tablero[rr][cc].rev) return;
      tablero[rr][cc].bandera = !tablero[rr][cc].bandera;
      cel.classList.toggle('bandera');
      cel.textContent = tablero[rr][cc].bandera ? '⚑' : '';
      var bf = 0;
      for (var i = 0; i < TAM; i++) for (var j = 0; j < TAM; j++) if (tablero[i][j].bandera) bf++;
      info.textContent = 'Minas: ' + MINAS + ' · Banderas: ' + bf;
    }

    for (var r = 0; r < TAM; r++) {
      for (var c = 0; c < TAM; c++) {
        (function (rr, cc) {
          var cel = document.createElement('div');
          cel.className = 'celda buscaminas-celda';
          cel.dataset.r = rr;
          cel.dataset.c = cc;
          cel.addEventListener('click', function () { if (!fin) revelar(rr, cc); });
          cel.addEventListener('contextmenu', function (e) {
            e.preventDefault();
            alternarBandera(rr, cc, cel);
          });
          // Soporte pulsación larga en móvil
          var pressTimer = null;
          cel.addEventListener('touchstart', function () {
            pressTimer = setTimeout(function () {
              alternarBandera(rr, cc, cel);
              pressTimer = null;
            }, 500);
          });
          cel.addEventListener('touchend', function () {
            if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
          });
          grid.appendChild(cel);
        })(r, c);
      }
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    // Teclado: flechas mueven el foco, Enter revela, F pone bandera
    activarTecladoRejilla(grid, ':scope > div', function (tecla, el, ev) {
      if (tecla === 'f' || tecla === 'F') {
        ev.preventDefault();
        alternarBandera(parseInt(el.dataset.r, 10), parseInt(el.dataset.c, 10), el);
      }
    });
    botonReiniciar('↻ Reiniciar', juegoBuscaminas);
  }

  /* --- 12.3 LABERINTO --- */
  function juegoLaberinto() {
    limpiarContenedor();
    marcarActivo('laberinto');
    cabeceraJuego('❖ Laberinto', 'Usa las flechas del teclado para llegar a la salida (★).');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 12;
    var celda = 26;
    var canvas = document.createElement('canvas');
    canvas.id = 'laberinto-canvas';
    canvas.width = TAM * celda;
    canvas.height = TAM * celda;
    var ctx = canvas.getContext('2d');

    // Genera laberinto con DFS
    var grid = [];
    for (var y = 0; y < TAM; y++) {
      grid[y] = [];
      for (var x = 0; x < TAM; x++) grid[y][x] = { pared: true, visit: false };
    }
    function carve(x, y) {
      grid[y][x].pared = false;
      grid[y][x].visit = true;
      var dirs = [[0,-2],[0,2],[-2,0],[2,0]].sort(function () { return Math.random() - 0.5; });
      for (var i = 0; i < dirs.length; i++) {
        var nx = x + dirs[i][0], ny = y + dirs[i][1];
        if (nx > 0 && nx < TAM && ny > 0 && ny < TAM && !grid[ny][nx].visit) {
          grid[y + dirs[i][1] / 2][x + dirs[i][0] / 2].pared = false;
          carve(nx, ny);
        }
      }
    }
    carve(1, 1);
    var jugador = { x: 1, y: 1 };
    var salida = { x: TAM - 2, y: TAM - 2 };
    grid[salida.y][salida.x].pared = false;
    var ganado = false;

    function dibujar() {
      ctx.fillStyle = '#050204';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (var y = 0; y < TAM; y++) {
        for (var x = 0; x < TAM; x++) {
          if (grid[y][x].pared) {
            ctx.fillStyle = '#3a2020';
            ctx.fillRect(x * celda, y * celda, celda, celda);
          }
        }
      }
      // Salida
      ctx.fillStyle = '#b8935a';
      ctx.font = '20px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', salida.x * celda + celda / 2, salida.y * celda + celda / 2);
      // Jugador
      ctx.fillStyle = '#9a2a2a';
      ctx.beginPath();
      ctx.arc(jugador.x * celda + celda / 2, jugador.y * celda + celda / 2, celda / 2 - 3, 0, Math.PI * 2);
      ctx.fill();
    }

    function mover(dx, dy) {
      if (ganado) return;
      var nx = jugador.x + dx, ny = jugador.y + dy;
      if (nx >= 0 && nx < TAM && ny >= 0 && ny < TAM && !grid[ny][nx].pared) {
        jugador.x = nx; jugador.y = ny;
        dibujar();
        if (jugador.x === salida.x && jugador.y === salida.y) {
          ganado = true;
          var info = cont.querySelector('.juego-info');
          if (info) info.textContent = '¡Llegaste a la salida! Te amo ♥';
        }
      }
    }

    function onKeyDown(e) {
      switch (e.key) {
        case 'ArrowUp': case 'w': mover(0, -1); e.preventDefault(); break;
        case 'ArrowDown': case 's': mover(0, 1); e.preventDefault(); break;
        case 'ArrowLeft': case 'a': mover(-1, 0); e.preventDefault(); break;
        case 'ArrowRight': case 'd': mover(1, 0); e.preventDefault(); break;
      }
    }
    document.addEventListener('keydown', onKeyDown);

    // Controles táctiles
    var controles = document.createElement('div');
    controles.style.marginTop = '14px';
    var btns = [
      { t: '↑', dx: 0, dy: -1 }, { t: '←', dx: -1, dy: 0 },
      { t: '↓', dx: 0, dy: 1 }, { t: '→', dx: 1, dy: 0 }
    ];
    btns.forEach(function (b) {
      var btn = document.createElement('button');
      btn.textContent = b.t;
      btn.className = 'btn-secondary';
      btn.style.margin = '4px';
      btn.addEventListener('click', function () { mover(b.dx, b.dy); });
      controles.appendChild(btn);
    });

    cont.appendChild(canvas);
    cont.appendChild(controles);
    dibujar();
    JuegoActivo.setLimpiar(function () { document.removeEventListener('keydown', onKeyDown); });
    botonReiniciar('↻ Reiniciar', juegoLaberinto);
  }

  /* --- 12.4 TRES EN RAYA --- */
  function juegoTresEnRaya() {
    limpiarContenedor();
    marcarActivo('tresenraya');
    cabeceraJuego('⭕ Tres en Raya', 'Tú juegas con X (carmesí). La CPU juega con O (blanco).');
    var cont = document.getElementById('juego-contenedor');
    var tab = [null, null, null, null, null, null, null, null, null];
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Tu turno (X)';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(3, 90px)';
    grid.style.gap = '6px';
    grid.style.justifyContent = 'center';

    function ganador(b, sim) {
      var lineas = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      for (var i = 0; i < lineas.length; i++) {
        var l = lineas[i];
        if (b[l[0]] === sim && b[l[1]] === sim && b[l[2]] === sim) return true;
      }
      return false;
    }
    function lleno(b) { return b.every(function (c) { return c !== null; }); }

    function cpuJuega() {
      // CPU simple: gana si puede, bloquea si debe, sino centro/esquinas
      var vacios = tab.map(function (v, i) { return v === null ? i : -1; }).filter(function (i) { return i >= 0; });
      if (!vacios.length) return;
      // ¿Puede ganar?
      for (var i = 0; i < vacios.length; i++) {
        var copia = tab.slice();
        copia[vacios[i]] = 'O';
        if (ganador(copia, 'O')) { tab[vacios[i]] = 'O'; render(); return; }
      }
      // ¿Debe bloquear?
      for (var j = 0; j < vacios.length; j++) {
        var copia2 = tab.slice();
        copia2[vacios[j]] = 'X';
        if (ganador(copia2, 'X')) { tab[vacios[j]] = 'O'; render(); return; }
      }
      // Centro
      if (tab[4] === null) { tab[4] = 'O'; render(); return; }
      // Esquinas
      var esquinas = vacios.filter(function (i) { return i === 0 || i === 2 || i === 6 || i === 8; });
      if (esquinas.length) { tab[esquinas[0]] = 'O'; render(); return; }
      tab[vacios[0]] = 'O'; render();
    }

    function render() {
      grid.innerHTML = '';
      for (var i = 0; i < 9; i++) {
        (function (idx) {
          var cel = document.createElement('div');
          cel.className = 'celda tresenraya-celda';
          if (tab[idx] === 'X') cel.classList.add('x');
          if (tab[idx] === 'O') cel.classList.add('o');
          cel.textContent = tab[idx] || '';
          cel.addEventListener('click', function () {
            if (tab[idx] !== null) return;
            if (ganador(tab, 'X') || ganador(tab, 'O') || lleno(tab)) return;
            tab[idx] = 'X';
            render();
            if (ganador(tab, 'X')) { info.textContent = '¡Ganaste! Te quiero ♥'; return; }
            if (lleno(tab)) { info.textContent = 'Empate. Nadie pierde cuando nos amamos.'; return; }
            info.textContent = 'Turno CPU (O)';
            setTimeout(function () {
              cpuJuega();
              if (ganador(tab, 'O')) { info.textContent = 'Te gané esta vez. La próxima me dejas ganar, ¿vale?'; return; }
              if (lleno(tab)) { info.textContent = 'Empate. Nadie pierde cuando nos amamos.'; return; }
              info.textContent = 'Tu turno (X)';
            }, 350);
          });
          grid.appendChild(cel);
        })(i);
      }
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    activarTecladoRejilla(grid, ':scope > div');
    botonReiniciar('↻ Reiniciar', juegoTresEnRaya);
  }

  /* --- 12.5 QUIZ DE AMOR --- */
  function juegoQuiz() {
    limpiarContenedor();
    marcarActivo('quiz');
    cabeceraJuego('♥ Quiz de Amor', 'Demuestra cuánto nos conoces. Clic o teclas 1, 2, 3…');
    var cont = document.getElementById('juego-contenedor');
    var idx = 0, puntos = 0;
    var info = document.createElement('p');
    info.className = 'juego-info';

    function render() {
      cont.querySelectorAll('.quiz-pregunta, .quiz-opcion').forEach(function (e) { e.remove(); });
      if (idx >= QUIZ_PREGUNTAS.length) {
        info.textContent = 'Puntuación: ' + puntos + '/' + QUIZ_PREGUNTAS.length + '. ' +
          (puntos === QUIZ_PREGUNTAS.length ? '¡Perfecto! Me conoces mejor que yo.' :
           puntos >= QUIZ_PREGUNTAS.length / 2 ? 'Bien, pero podemos mejorar conociéndonos.' :
           'Aún hay mucho que descubrir de nosotros.');
        botonReiniciar('↻ Reiniciar', juegoQuiz);
        return;
      }
      var p = QUIZ_PREGUNTAS[idx];
      info.textContent = 'Pregunta ' + (idx + 1) + ' de ' + QUIZ_PREGUNTAS.length + ' · Puntos: ' + puntos;
      var qp = document.createElement('p');
      qp.className = 'quiz-pregunta';
      qp.textContent = p.q;
      cont.insertBefore(qp, cont.querySelector('.btn-secondary'));
      p.ops.forEach(function (op, i) {
        var b = document.createElement('button');
        b.className = 'quiz-opcion';
        b.textContent = op;
        b.addEventListener('click', function () {
          var botones = cont.querySelectorAll('.quiz-opcion');
          botones.forEach(function (bb, j) {
            bb.disabled = true;
            if (j === p.r) bb.classList.add('correcta');
            if (j === i && i !== p.r) bb.classList.add('incorrecta');
          });
          if (i === p.r) puntos++;
          setTimeout(function () { idx++; render(); }, 1000);
        });
        cont.insertBefore(b, cont.querySelector('.btn-secondary'));
      });
    }
    cont.appendChild(info);
    render();
    // Teclado: responde con 1, 2, 3…
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1) return;
      var botones = cont.querySelectorAll('.quiz-opcion');
      var b = botones[n - 1];
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
  }

  /* --- 12.6 AHORCADO --- */
  function juegoAhorcado() {
    limpiarContenedor();
    marcarActivo('ahorcado');
    cabeceraJuego('❦ Ahorcado', 'Adivina la palabra: clic en las letras o usa tu teclado (A-Z, Ñ).');
    var cont = document.getElementById('juego-contenedor');
    var palabra = AHORCADO_PALABRAS[Math.floor(Math.random() * AHORCADO_PALABRAS.length)];
    var descubiertas = [];
    var vidas = 6;

    var palabraEl = document.createElement('div');
    palabraEl.className = 'ahorcado-palabra';
    var vidasEl = document.createElement('div');
    vidasEl.className = 'ahorcado-vidas';
    var letras = document.createElement('div');
    letras.className = 'letras-grid';

    function renderPalabra() {
      var txt = '';
      for (var i = 0; i < palabra.length; i++) {
        txt += (descubiertas.indexOf(palabra[i]) !== -1 ? palabra[i] : '_') + ' ';
      }
      palabraEl.textContent = txt.trim();
      vidasEl.textContent = 'Vidas: ' + '♥'.repeat(vidas) + '♡'.repeat(6 - vidas);
    }
    function comprobar() {
      var ganado = true;
      for (var i = 0; i < palabra.length; i++) if (descubiertas.indexOf(palabra[i]) === -1) ganado = false;
      if (ganado) {
        letras.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        vidasEl.textContent = '¡Ganaste! La palabra era ' + palabra + '. ♥';
        botonReiniciar('↻ Otra palabra', juegoAhorcado);
      } else if (vidas <= 0) {
        letras.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        palabraEl.textContent = palabra.split('').join(' ');
        vidasEl.textContent = 'Perdiste. La palabra era ' + palabra + '. Aún te amo. ♥';
        botonReiniciar('↻ Otra palabra', juegoAhorcado);
      }
    }
    var alfabeto = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    alfabeto.split('').forEach(function (l) {
      var b = document.createElement('button');
      b.className = 'letra-btn';
      b.textContent = l;
      b.addEventListener('click', function () {
        if (b.disabled) return;
        b.disabled = true;
        b.classList.add('usada');
        if (palabra.indexOf(l) !== -1) {
          b.classList.add('acierto');
          descubiertas.push(l);
          renderPalabra();
          comprobar();
        } else {
          b.classList.add('fallo');
          vidas--;
          renderPalabra();
          comprobar();
        }
      });
      letras.appendChild(b);
    });
    cont.appendChild(vidasEl);
    cont.appendChild(palabraEl);
    cont.appendChild(letras);
    renderPalabra();
    // Teclado físico: cada letra pulsa su botón
    registrarTecladoGlobal(function (e) {
      if (escribiendoEnInput(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;
      var l = e.key.toUpperCase();
      var pos = alfabeto.indexOf(l);
      if (pos === -1) return;
      var b = letras.querySelectorAll('button')[pos];
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
  }

  /* --- 12.7 DADO DE LA VERDAD --- */
  function juegoDado() {
    limpiarContenedor();
    marcarActivo('dado');
    cabeceraJuego('✦ Dado de la Verdad', 'Lanza el dado y responde con honestidad.');
    var cont = document.getElementById('juego-contenedor');
    var dado = document.createElement('div');
    dado.textContent = '⚄';
    dado.style.fontSize = '5rem';
    dado.style.margin = '10px auto';
    dado.style.cursor = 'pointer';
    dado.style.transition = 'transform 0.6s';
    var resultado = document.createElement('p');
    resultado.className = 'juego-info';
    resultado.style.minHeight = '40px';
    var pregunta = document.createElement('p');
    pregunta.style.fontStyle = 'italic';
    pregunta.style.color = '#e8dcc4';
    pregunta.style.fontSize = '1.2rem';
    pregunta.style.minHeight = '50px';
    pregunta.style.marginTop = '10px';

    var girando = false;
    dado.addEventListener('click', function () {
      if (girando) return;
      girando = true;
      resultado.textContent = 'Girando…';
      pregunta.textContent = '';
      dado.style.transform = 'rotate(' + (360 * 3) + 'deg)';
      setTimeout(function () {
        var n = Math.floor(Math.random() * 6) + 1;
        resultado.textContent = 'Sacaste un ' + n;
        var preg = DADO_VERDAD[Math.floor(Math.random() * DADO_VERDAD.length)];
        pregunta.textContent = '"' + preg + '"';
        girando = false;
        dado.style.transform = 'rotate(0deg)';
      }, 600);
    });
    cont.appendChild(dado);
    cont.appendChild(resultado);
    cont.appendChild(pregunta);
    // Teclado: Espacio o Enter lanzan el dado (si el foco no está en otro botón)
    registrarTecladoGlobal(function (e) {
      if (escribiendoEnInput(e)) return;
      var t = e.target;
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); dado.click(); }
    });
  }

  /* --- 12.8 PIEDRA PAPEL TIJERA --- */
  function juegoPPT() {
    limpiarContenedor();
    marcarActivo('ppt');
    cabeceraJuego('✊ Piedra Papel Tijera', 'Elige tu jugada: clic o teclas 1, 2, 3.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Tú 0 - 0 CPU';
    var resultado = document.createElement('p');
    resultado.style.fontStyle = 'italic';
    resultado.style.minHeight = '30px';
    resultado.style.margin = '10px 0';
    var tu = 0, cpu = 0;
    var opciones = [
      { t: '✊ Piedra', v: 'piedra' },
      { t: '✋ Papel', v: 'papel' },
      { t: '✂ Tijera', v: 'tijera' }
    ];
    var fila = document.createElement('div');
    fila.style.display = 'flex';
    fila.style.gap = '10px';
    fila.style.justifyContent = 'center';
    opciones.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'btn-secondary';
      b.textContent = o.t;
      b.addEventListener('click', function () {
        var cpuV = opciones[Math.floor(Math.random() * 3)].v;
        var msg = '';
        if (o.v === cpuV) msg = 'Empate. Ambos elegimos ' + o.v + '.';
        else if (
          (o.v === 'piedra' && cpuV === 'tijera') ||
          (o.v === 'papel' && cpuV === 'piedra') ||
          (o.v === 'tijera' && cpuV === 'papel')
        ) { tu++; msg = '¡Ganaste! ' + o.v + ' vence a ' + cpuV + '.'; }
        else { cpu++; msg = 'Perdiste. ' + cpuV + ' vence a ' + o.v + '.'; }
        resultado.textContent = msg + ' (CPU: ' + cpuV + ')';
        info.textContent = 'Tú ' + tu + ' - ' + cpu + ' CPU';
      });
      fila.appendChild(b);
    });
    cont.appendChild(info);
    cont.appendChild(fila);
    cont.appendChild(resultado);
    // Teclado: 1 = Piedra, 2 = Papel, 3 = Tijera
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1 || n > 3) return;
      var b = fila.children[n - 1];
      if (b) { e.preventDefault(); b.click(); }
    });
    botonReiniciar('↻ Reiniciar', juegoPPT);
  }

  /* --- 12.9 RULETA DE RETOS --- */
  function juegoRuleta() {
    limpiarContenido();
    marcarActivo('ruleta');
    cabeceraJuego('✺ Ruleta de Retos', 'Gira la ruleta y acepta tu reto.');
    var cont = document.getElementById('juego-contenedor');
    var canvas = document.createElement('canvas');
    canvas.width = 280; canvas.height = 280;
    var ctx = canvas.getContext('2d');
    var n = RULETA_RETOS.length;
    var angulo = 0, girando = false;
    var resultado = document.createElement('p');
    resultado.style.fontStyle = 'italic';
    resultado.style.fontSize = '1.15rem';
    resultado.style.minHeight = '40px';
    resultado.style.marginTop = '14px';

    function dibujar(a) {
      ctx.clearRect(0, 0, 280, 280);
      var centro = 140, radio = 130;
      for (var i = 0; i < n; i++) {
        var ini = a + i * 2 * Math.PI / n;
        var fin = ini + 2 * Math.PI / n;
        ctx.beginPath();
        ctx.moveTo(centro, centro);
        ctx.arc(centro, centro, radio, ini, fin);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? '#6b1a1a' : '#9a2a2a';
        ctx.fill();
        ctx.strokeStyle = '#b8935a';
        ctx.stroke();
        // Texto
        ctx.save();
        ctx.translate(centro, centro);
        ctx.rotate(ini + Math.PI / n);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#e8dcc4';
        ctx.font = '11px Cinzel, serif';
        ctx.fillText('Reto ' + (i + 1), radio - 8, 4);
        ctx.restore();
      }
      // Flecha
      ctx.fillStyle = '#b8935a';
      ctx.beginPath();
      ctx.moveTo(140, 6);
      ctx.lineTo(132, 0);
      ctx.lineTo(148, 0);
      ctx.closePath();
      ctx.fill();
    }
    dibujar(angulo);
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('click', function () {
      if (girando) return;
      girando = true;
      resultado.textContent = 'Girando…';
      var vueltas = 4 + Math.random() * 2;
      var destino = angulo + vueltas * Math.PI * 2 + Math.random() * Math.PI * 2;
      var inicio = angulo;
      var t0 = null;
      var dur = 3000;
      function paso(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        angulo = inicio + (destino - inicio) * eased;
        dibujar(angulo);
        if (p < 1) requestAnimationFrame(paso);
        else {
          girando = false;
          // Calcular reto: la flecha apunta arriba (-PI/2). Qué sector cae ahí.
          var norm = (angulo % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          var apuntado = ((-Math.PI / 2 - norm) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          var idx = Math.floor(apuntado / (2 * Math.PI / n));
          idx = (idx + n) % n;
          resultado.textContent = 'Reto: ' + RULETA_RETOS[idx];
        }
      }
      requestAnimationFrame(paso);
    });
    cont.appendChild(canvas);
    cont.appendChild(resultado);
    // Teclado: Espacio o Enter giran la ruleta (si el foco no está en otro botón)
    registrarTecladoGlobal(function (e) {
      if (escribiendoEnInput(e)) return;
      var t = e.target;
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); canvas.click(); }
    });
    botonReiniciar('↻ Reiniciar', juegoRuleta);
  }

  /* --- 12.10 CONECTA 4 --- */
  function juegoConecta4() {
    limpiarContenido();
    marcarActivo('conecta4');
    cabeceraJuego('◉ Conecta 4', 'Tú: carmesí (r). CPU: blanco (a). Clic en una columna o teclas 1-7.');
    var cont = document.getElementById('juego-contenedor');
    var COLS = 7, FILAS = 6;
    var tab = [];
    for (var r = 0; r < FILAS; r++) { tab[r] = []; for (var c = 0; c < COLS; c++) tab[r][c] = 0; }
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Tu turno (carmesí)';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + COLS + ', 60px)';
    grid.style.gap = '4px';
    grid.style.justifyContent = 'center';

    function render() {
      grid.innerHTML = '';
      for (var rr = 0; rr < FILAS; rr++) {
        for (var cc = 0; cc < COLS; cc++) {
          (function (col) {
            var cel = document.createElement('div');
            cel.className = 'celda conecta-col';
            if (tab[rr][col] === 1) cel.classList.add('r');
            if (tab[rr][col] === 2) cel.classList.add('a');
            cel.addEventListener('click', function () { soltarJugador(col); });
            grid.appendChild(cel);
          })(cc);
        }
      }
    }
    function soltar(col, jug) {
      for (var r = FILAS - 1; r >= 0; r--) {
        if (tab[r][col] === 0) {
          tab[r][col] = jug;
          return { r: r, c: col };
        }
      }
      return null;
    }
    function ganador(jug) {
      // horizontal, vertical, diagonales
      for (var r = 0; r < FILAS; r++) {
        for (var c = 0; c < COLS; c++) {
          if (tab[r][c] !== jug) continue;
          if (c + 3 < COLS && tab[r][c+1] === jug && tab[r][c+2] === jug && tab[r][c+3] === jug) return true;
          if (r + 3 < FILAS && tab[r+1][c] === jug && tab[r+2][c] === jug && tab[r+3][c] === jug) return true;
          if (r + 3 < FILAS && c + 3 < COLS && tab[r+1][c+1] === jug && tab[r+2][c+2] === jug && tab[r+3][c+3] === jug) return true;
          if (r + 3 < FILAS && c - 3 >= 0 && tab[r+1][c-1] === jug && tab[r+2][c-2] === jug && tab[r+3][c-3] === jug) return true;
        }
      }
      return false;
    }
    function lleno() {
      for (var c = 0; c < COLS; c++) if (tab[0][c] === 0) return false;
      return true;
    }
    function cpu() {
      // CPU simple: intenta ganar, luego bloquear, luego centro, luego aleatorio
      var colsValidas = [];
      for (var c = 0; c < COLS; c++) if (tab[0][c] === 0) colsValidas.push(c);
      if (!colsValidas.length) return;
      for (var i = 0; i < colsValidas.length; i++) {
        var m = soltar(colsValidas[i], 2);
        if (ganador(2)) { render(); finJuego(2); return; }
        tab[m.r][m.c] = 0;
      }
      for (var j = 0; j < colsValidas.length; j++) {
        var m2 = soltar(colsValidas[j], 1);
        if (ganador(1)) { tab[m2.r][m2.c] = 0; var m3 = soltar(colsValidas[j], 2); render(); finTurno(); return; }
        tab[m2.r][m2.c] = 0;
      }
      // centro cercano
      var orden = [3,2,4,1,5,0,6];
      for (var k = 0; k < orden.length; k++) {
        if (colsValidas.indexOf(orden[k]) !== -1) {
          soltar(orden[k], 2); render(); finTurno(); return;
        }
      }
    }
    var bloquear = false;
    function finJuego(jug) {
      bloquear = true;
      info.textContent = jug === 1 ? '¡Ganaste! Eres mi campeón. ♥' : 'Te gané. ¡A la revancha!';
      botonReiniciar('↻ Reiniciar', juegoConecta4);
    }
    function finTurno() {
      if (ganador(2)) { finJuego(2); return; }
      if (lleno()) { bloquear = true; info.textContent = 'Empate. Nadie pierde cuando nos amamos.'; botonReiniciar('↻ Reiniciar', juegoConecta4); return; }
      info.textContent = 'Tu turno (carmesí)';
      bloquear = false;
    }
    function soltarJugador(col) {
      if (bloquear) return;
      var m = soltar(col, 1);
      if (!m) return;
      render();
      if (ganador(1)) { finJuego(1); return; }
      if (lleno()) { bloquear = true; info.textContent = 'Empate.'; botonReiniciar('↻ Reiniciar', juegoConecta4); return; }
      info.textContent = 'Turno CPU (blanco)';
      bloquear = true;
      setTimeout(function () { cpu(); }, 400);
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    // Teclado: teclas 1-7 sueltan la ficha en esa columna
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1 || n > 7) return;
      e.preventDefault();
      soltarJugador(n - 1);
    });
  }

  /* --- 12.11 SIMÓN DICE --- */
  function juegoSimon() {
    limpiarContenido();
    marcarActivo('simon');
    cabeceraJuego('♪ Simón Dice', 'Memoriza la secuencia y repítela: clic, Tab+Enter o teclas 1-4.');
    var cont = document.getElementById('juego-contenedor');
    var secuencia = [];
    var input = [];
    var nivel = 0;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Pulsa Iniciar para empezar.';
    var colores = ['verde', 'rojo', 'amarillo', 'azul'];
    var btns = {};
    var fila = document.createElement('div');
    fila.style.display = 'grid';
    fila.style.gridTemplateColumns = 'repeat(2, 1fr)';
    fila.style.gap = '10px';
    fila.style.maxWidth = '260px';
    fila.style.margin = '0 auto';
    colores.forEach(function (c) {
      var b = document.createElement('div');
      b.className = 'simon-boton simon-' + c;
      b.addEventListener('click', function () { manejarInput(c); });
      btns[c] = b;
      fila.appendChild(b);
    });
    var aceptaInput = false;
    function iluminar(c) {
      btns[c].classList.add('activo');
      setTimeout(function () { btns[c].classList.remove('activo'); }, 400);
    }
    function reproducir() {
      aceptaInput = false;
      info.textContent = 'Observa… (Nivel ' + nivel + ')';
      var i = 0;
      function paso() {
        if (i >= secuencia.length) {
          aceptaInput = true;
          input = [];
          info.textContent = 'Tu turno. Repite la secuencia.';
          return;
        }
        iluminar(secuencia[i]);
        i++;
        setTimeout(paso, 650);
      }
      paso();
    }
    function manejarInput(c) {
      if (!aceptaInput) return;
      iluminar(c);
      input.push(c);
      var idx = input.length - 1;
      if (input[idx] !== secuencia[idx]) {
        aceptaInput = false;
        info.textContent = 'Secuencia incorrecta. Llegaste al nivel ' + nivel + '. Te amo igual. ♥';
        botonReiniciar('↻ Reiniciar', juegoSimon);
        return;
      }
      if (input.length === secuencia.length) {
        aceptaInput = false;
        nivel++;
        info.textContent = '¡Correcto! Subiendo al nivel ' + nivel + '.';
        setTimeout(function () {
          secuencia.push(colores[Math.floor(Math.random() * 4)]);
          reproducir();
        }, 900);
      }
    }
    function iniciar() {
      secuencia = [];
      input = [];
      nivel = 1;
      secuencia.push(colores[Math.floor(Math.random() * 4)]);
      reproducir();
    }
    cont.appendChild(info);
    cont.appendChild(fila);
    activarTecladoRejilla(fila, ':scope > div');
    // Teclado: 1-4 repiten los colores
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1 || n > 4) return;
      e.preventDefault();
      manejarInput(colores[n - 1]);
    });
    var btn = document.createElement('button');
    btn.className = 'btn-secondary';
    btn.style.marginTop = '14px';
    btn.textContent = '▶ Iniciar';
    btn.addEventListener('click', iniciar);
    cont.appendChild(btn);
  }

  /* --- 12.12 ADIVINA EL NÚMERO --- */
  function juegoAdivina() {
    limpiarContenido();
    marcarActivo('adivina');
    cabeceraJuego('❃ Adivina el Número', 'Pienso en un número del 1 al 100. ¿Cuál es?');
    var cont = document.getElementById('juego-contenedor');
    var secreto = Math.floor(Math.random() * 100) + 1;
    var intentos = 0;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Introduce tu número y pulsa Probar.';
    var input = document.createElement('input');
    input.type = 'number';
    input.min = 1; input.max = 100;
    input.style.padding = '8px 12px';
    input.style.background = 'rgba(0,0,0,0.4)';
    input.style.border = '1px solid #5a3535';
    input.style.borderRadius = '4px';
    input.style.color = '#e8dcc4';
    input.style.fontSize = '1.1rem';
    input.style.textAlign = 'center';
    input.style.width = '120px';
    var historial = document.createElement('p');
    historial.style.fontStyle = 'italic';
    historial.style.minHeight = '30px';
    historial.style.marginTop = '10px';
    var btn = document.createElement('button');
    btn.className = 'btn-secondary';
    btn.style.marginLeft = '8px';
    btn.textContent = 'Probar';
    function probar() {
      var v = parseInt(input.value, 10);
      if (isNaN(v) || v < 1 || v > 100) { historial.textContent = 'Dime un número válido entre 1 y 100.'; return; }
      intentos++;
      if (v === secreto) {
        historial.textContent = '¡Acertaste en ' + intentos + ' intentos! Te conozco como a nadie. ♥';
        info.textContent = '';
        botonReiniciar('↻ Reiniciar', juegoAdivina);
        btn.disabled = true;
        input.disabled = true;
      } else if (v < secreto) {
        historial.textContent = 'Mi número es MAYOR que ' + v + '. Llevas ' + intentos + ' intentos.';
      } else {
        historial.textContent = 'Mi número es MENOR que ' + v + '. Llevas ' + intentos + ' intentos.';
      }
      input.value = '';
      input.focus();
    }
    btn.addEventListener('click', probar);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') probar(); });
    var fila = document.createElement('div');
    fila.style.display = 'flex';
    fila.style.justifyContent = 'center';
    fila.style.alignItems = 'center';
    fila.appendChild(input);
    fila.appendChild(btn);
    cont.appendChild(info);
    cont.appendChild(fila);
    cont.appendChild(historial);
  }

  /* --- 12.13 SERPIENTE --- */
  function juegoSnake() {
    limpiarContenido();
    marcarActivo('snake');
    cabeceraJuego('〰 Serpiente', 'Flechas o botones para mover. Come las ✦ y crece. La cuadrícula te guía para no perderte.');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 18, celda = 20;
    var canvas = document.createElement('canvas');
    canvas.id = 'snake-canvas';
    canvas.width = TAM * celda;
    canvas.height = TAM * celda;
    var ctx = canvas.getContext('2d');
    var serpiente = [{ x: 8, y: 9 }];
    var dir = { x: 1, y: 0 };
    var colaDir = dir;
    var comida = { x: 4, y: 9 };
    var puntos = 0;
    var muerto = false;
    var iniciado = false;
    var interval = null;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';

    function nuevaComida() {
      var ok = false;
      while (!ok) {
        comida.x = Math.floor(Math.random() * TAM);
        comida.y = Math.floor(Math.random() * TAM);
        ok = !serpiente.some(function (s) { return s.x === comida.x && s.y === comida.y; });
      }
    }
    function dibujar() {
      ctx.fillStyle = '#050204';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Damero sutil: alterna celdas para seguir el camino de la serpiente
      ctx.fillStyle = 'rgba(139, 0, 0, 0.08)';
      for (var dr = 0; dr < TAM; dr++) {
        for (var dc = 0; dc < TAM; dc++) {
          if ((dr + dc) % 2 === 0) ctx.fillRect(dc * celda, dr * celda, celda, celda);
        }
      }
      // Cuadrícula visible: separa cada celda del tablero
      ctx.strokeStyle = 'rgba(184, 0, 0, 0.26)';
      ctx.lineWidth = 1;
      for (var g = 1; g < TAM; g++) {
        ctx.beginPath();
        ctx.moveTo(g * celda + 0.5, 0);
        ctx.lineTo(g * celda + 0.5, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, g * celda + 0.5);
        ctx.lineTo(canvas.width, g * celda + 0.5);
        ctx.stroke();
      }
      // Marco interior
      ctx.strokeStyle = 'rgba(230, 0, 0, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
      // Comida (con aura)
      ctx.save();
      ctx.shadowColor = '#e60000';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#e60000';
      ctx.font = '16px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✦', comida.x * celda + celda / 2, comida.y * celda + celda / 2);
      ctx.restore();
      // Serpiente
      serpiente.forEach(function (s, i) {
        var esCabeza = i === 0;
        ctx.save();
        if (esCabeza) { ctx.shadowColor = '#ff3333'; ctx.shadowBlur = 12; }
        ctx.fillStyle = esCabeza ? '#ff3333' : (i % 2 === 0 ? '#b80000' : '#a30000');
        ctx.fillRect(s.x * celda + 1.5, s.y * celda + 1.5, celda - 3, celda - 3);
        ctx.restore();
        // Ojo en la cabeza, mirando hacia donde avanza
        if (esCabeza) {
          ctx.fillStyle = '#ffffff';
          var ox = dir.x * 4, oy = dir.y * 4;
          ctx.fillRect(s.x * celda + celda / 2 - 2 + ox, s.y * celda + celda / 2 - 2 + oy, 4, 4);
        }
      });
    }
    function paso() {
      if (muerto || !iniciado) return;
      dir = colaDir;
      var cabeza = { x: serpiente[0].x + dir.x, y: serpiente[0].y + dir.y };
      if (cabeza.x < 0 || cabeza.x >= TAM || cabeza.y < 0 || cabeza.y >= TAM ||
          serpiente.some(function (s) { return s.x === cabeza.x && s.y === cabeza.y; })) {
        muerto = true;
        info.textContent = 'Game over. Puntos: ' + puntos + '. Te amo igual. ♥';
        clearInterval(interval);
        botonReiniciar('↻ Reiniciar', juegoSnake);
        return;
      }
      serpiente.unshift(cabeza);
      if (cabeza.x === comida.x && cabeza.y === comida.y) {
        puntos++;
        info.textContent = 'Puntos: ' + puntos;
        nuevaComida();
      } else {
        serpiente.pop();
      }
      dibujar();
    }
    function onKeyDown(e) {
      switch (e.key) {
        case 'ArrowUp': if (dir.y !== 1) colaDir = { x: 0, y: -1 }; e.preventDefault(); break;
        case 'ArrowDown': if (dir.y !== -1) colaDir = { x: 0, y: 1 }; e.preventDefault(); break;
        case 'ArrowLeft': if (dir.x !== 1) colaDir = { x: -1, y: 0 }; e.preventDefault(); break;
        case 'ArrowRight': if (dir.x !== -1) colaDir = { x: 1, y: 0 }; e.preventDefault(); break;
      }
    }
    document.addEventListener('keydown', onKeyDown);
    // Controles táctiles
    var controles = document.createElement('div');
    controles.style.marginTop = '10px';
    var btns = [
      { t: '↑', d: { x: 0, y: -1 } }, { t: '←', d: { x: -1, y: 0 } },
      { t: '↓', d: { x: 0, y: 1 } }, { t: '→', d: { x: 1, y: 0 } }
    ];
    btns.forEach(function (b) {
      var btn = document.createElement('button');
      btn.textContent = b.t;
      btn.className = 'btn-secondary';
      btn.style.margin = '4px';
      btn.addEventListener('click', function () {
        if (dir.x !== -b.d.x || dir.y !== -b.d.y) colaDir = b.d;
      });
      controles.appendChild(btn);
    });
    // Botón de iniciar
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '12px';
    btnIniciar.addEventListener('click', function () {
      if (!iniciado && !muerto) {
        iniciado = true;
        info.textContent = 'Puntos: 0';
        interval = setInterval(paso, 150);
        btnIniciar.style.display = 'none';
      }
    });
    cont.appendChild(canvas);
    cont.appendChild(controles);
    cont.appendChild(btnIniciar);
    nuevaComida();
    dibujar();
    JuegoActivo.setLimpiar(function () {
      clearInterval(interval);
      document.removeEventListener('keydown', onKeyDown);
    });
  }

  /* --- 12.14 2048 --- */
  function juego2048() {
    limpiarContenido();
    marcarActivo('2048');
    cabeceraJuego('▣ 2048', 'Une números iguales para llegar a 2048. Ej: 2+2=4, 4+4=8, 8+8=16...');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 4;
    var tab = [];
    for (var r = 0; r < TAM; r++) { tab[r] = []; for (var c = 0; c < TAM; c++) tab[r][c] = 0; }
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Casilla mayor: 0 · Objetivo: 2048';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + TAM + ', 80px)';
    grid.style.gap = '8px';
    grid.style.justifyContent = 'center';
    grid.style.padding = '10px';
    grid.style.background = 'rgba(10,3,3,0.6)';
    grid.style.border = '1px solid var(--color-borde)';
    grid.style.borderRadius = '10px';

    function nuevoCuadrado() {
      var vacios = [];
      for (var r = 0; r < TAM; r++) for (var c = 0; c < TAM; c++) if (tab[r][c] === 0) vacios.push([r, c]);
      if (!vacios.length) return false;
      var p = vacios[Math.floor(Math.random() * vacios.length)];
      tab[p[0]][p[1]] = Math.random() < 0.9 ? 2 : 4;
      return true;
    }
    function render() {
      grid.innerHTML = '';
      var puntos = 0;
      for (var r = 0; r < TAM; r++) {
        for (var c = 0; c < TAM; c++) {
          var cel = document.createElement('div');
          var v = tab[r][c];
          cel.className = 'celda-2048' + (v ? ' t2048-' + v : '');
          cel.textContent = v || '';
          cel.style.animation = v ? 'fadeInUp 0.2s ease' : '';
          grid.appendChild(cel);
          puntos = Math.max(puntos, v);
        }
      }
      info.textContent = 'Casilla mayor: ' + puntos + ' · Objetivo: 2048';
    }
    function mover(dir) {
      var movido = false;
      var suma = 0;
      function procesarFila(fila) {
        var nums = fila.filter(function (v) { return v !== 0; });
        for (var i = 0; i < nums.length - 1; i++) {
          if (nums[i] === nums[i + 1]) { nums[i] *= 2; suma += nums[i]; nums[i + 1] = 0; }
        }
        nums = nums.filter(function (v) { return v !== 0; });
        while (nums.length < TAM) nums.push(0);
        return nums;
      }
      if (dir === 'izq') {
        for (var r = 0; r < TAM; r++) {
          var nueva = procesarFila(tab[r].slice());
          if (nueva.join() !== tab[r].join()) movido = true;
          tab[r] = nueva;
        }
      } else if (dir === 'der') {
        for (var r2 = 0; r2 < TAM; r2++) {
          var inv = tab[r2].slice().reverse();
          var nueva2 = procesarFila(inv).reverse();
          if (nueva2.join() !== tab[r2].join()) movido = true;
          tab[r2] = nueva2;
        }
      } else if (dir === 'arr') {
        for (var c = 0; c < TAM; c++) {
          var col = [];
          for (var r3 = 0; r3 < TAM; r3++) col.push(tab[r3][c]);
          var nueva3 = procesarFila(col);
          for (var r4 = 0; r4 < TAM; r4++) if (tab[r4][c] !== nueva3[r4]) movido = true;
          for (var r5 = 0; r5 < TAM; r5++) tab[r5][c] = nueva3[r5];
        }
      } else if (dir === 'aba') {
        for (var c2 = 0; c2 < TAM; c2++) {
          var col2 = [];
          for (var r6 = TAM - 1; r6 >= 0; r6--) col2.push(tab[r6][c2]);
          var nueva4 = procesarFila(col2);
          for (var r7 = TAM - 1, k = 0; r7 >= 0; r7--, k++) {
            if (tab[r7][c2] !== nueva4[k]) movido = true;
            tab[r7][c2] = nueva4[k];
          }
        }
      }
      if (movido) {
        nuevoCuadrado();
        render();
        var gana = false;
        for (var i = 0; i < TAM; i++) for (var j = 0; j < TAM; j++) if (tab[i][j] === 2048) gana = true;
        if (gana) {
          info.textContent = '¡Llegaste a 2048! Eres tan brillante como este número. ♥';
        }
        var puedeMover = false;
        for (var i2 = 0; i2 < TAM; i2++) {
          for (var j2 = 0; j2 < TAM; j2++) {
            if (tab[i2][j2] === 0) puedeMover = true;
            if (i2 + 1 < TAM && tab[i2][j2] === tab[i2 + 1][j2]) puedeMover = true;
            if (j2 + 1 < TAM && tab[i2][j2] === tab[i2][j2 + 1]) puedeMover = true;
          }
        }
        if (!puedeMover) {
          info.textContent = 'Sin movimientos. Te amo aunque pierdas. ♥';
          botonReiniciar('↻ Reiniciar', juego2048);
        }
      }
    }
    function onKeyDown(e) {
      switch (e.key) {
        case 'ArrowLeft': mover('izq'); e.preventDefault(); break;
        case 'ArrowRight': mover('der'); e.preventDefault(); break;
        case 'ArrowUp': mover('arr'); e.preventDefault(); break;
        case 'ArrowDown': mover('aba'); e.preventDefault(); break;
      }
    }
    document.addEventListener('keydown', onKeyDown);
    var sx = 0, sy = 0;
    grid.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; });
    grid.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > Math.abs(dy)) { if (Math.abs(dx) > 20) mover(dx > 0 ? 'der' : 'izq'); }
      else { if (Math.abs(dy) > 20) mover(dy > 0 ? 'aba' : 'arr'); }
    });
    // Instrucciones
    var instr = document.createElement('p');
    instr.className = 'juego-info';
    instr.style.fontSize = '0.85rem';
    instr.style.opacity = '0.7';
    instr.style.marginTop = '15px';
    instr.innerHTML = 'Cómo jugar: Usa las flechas ↑ ↓ ← → para mover todas las casillas. Cuando dos casillas con el mismo número se tocan, se fusionan en una sola con la suma.';
    cont.appendChild(info);
    cont.appendChild(grid);
    var controles = document.createElement('div');
    controles.style.marginTop = '10px';
    [['↑','arr'],['←','izq'],['↓','aba'],['→','der']].forEach(function (b) {
      var btn = document.createElement('button');
      btn.textContent = b[0];
      btn.className = 'btn-secondary';
      btn.style.margin = '4px';
      btn.addEventListener('click', function () { mover(b[1]); });
      controles.appendChild(btn);
    });
    cont.appendChild(controles);
    cont.appendChild(instr);
    nuevoCuadrado(); nuevoCuadrado();
    render();
    JuegoActivo.setLimpiar(function () { document.removeEventListener('keydown', onKeyDown); });
  }

  /* --- 12.15 REVERSI --- */
  function juegoReversi() {
    limpiarContenido();
    marcarActivo('reversi');
    cabeceraJuego('⚪ Reversi', 'Tú: blancas (n). CPU: negras (b). Rodea para voltear.');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 8;
    // 1 = negro (CPU), 2 = blanco (tú), 0 = vacío
    var tab = [];
    for (var r = 0; r < TAM; r++) { tab[r] = []; for (var c = 0; c < TAM; c++) tab[r][c] = 0; }
    tab[3][3] = 2; tab[4][4] = 2; tab[3][4] = 1; tab[4][3] = 1;
    var info = document.createElement('p');
    info.className = 'juego-info';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + TAM + ', 50px)';
    grid.style.gap = '3px';
    grid.style.justifyContent = 'center';

    var dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    function validar(tab, r, c, jug) {
      if (tab[r][c] !== 0) return [];
      var otro = jug === 1 ? 2 : 1;
      var voltear = [];
      dirs.forEach(function (d) {
        var nr = r + d[0], nc = c + d[1];
        var lista = [];
        while (nr >= 0 && nr < TAM && nc >= 0 && nc < TAM && tab[nr][nc] === otro) {
          lista.push([nr, nc]); nr += d[0]; nc += d[1];
        }
        if (lista.length && nr >= 0 && nr < TAM && nc >= 0 && nc < TAM && tab[nr][nc] === jug) {
          voltear = voltear.concat(lista);
        }
      });
      return voltear;
    }
    function aplicar(tab, r, c, jug, voltear) {
      tab[r][c] = jug;
      voltear.forEach(function (p) { tab[p[0]][p[1]] = jug; });
    }
    function contar() {
      var n = 0, b = 0;
      for (var r = 0; r < TAM; r++) for (var c = 0; c < TAM; c++) {
        if (tab[r][c] === 1) n++; else if (tab[r][c] === 2) b++;
      }
      return { n: n, b: b };
    }
    function render() {
      grid.innerHTML = '';
      var c = contar();
      info.textContent = 'Tú (blancas): ' + c.b + ' · CPU (negras): ' + c.n;
      for (var r = 0; r < TAM; r++) {
        for (var cc = 0; cc < TAM; cc++) {
          (function (rr, col) {
            var cel = document.createElement('div');
            cel.className = 'celda reversi-celda';
            if (tab[rr][col] === 0) cel.classList.add('vacia');
            if (tab[rr][col] === 1) cel.classList.add('b');
            if (tab[rr][col] === 2) cel.classList.add('n');
            cel.addEventListener('click', function () { jugarJugador(rr, col); });
            grid.appendChild(cel);
          })(r, cc);
        }
      }
    }
    var bloquear = false;
    function jugarJugador(r, c) {
      if (bloquear) return;
      var v = validar(tab, r, c, 2);
      if (!v.length) return;
      aplicar(tab, r, c, 2, v);
      render();
      setTimeout(function () { cpuJuega(); }, 400);
      bloquear = true;
    }
    function cpuJuega() {
      var mejor = null, mejorN = -1;
      for (var r = 0; r < TAM; r++) {
        for (var c = 0; c < TAM; c++) {
          var v = validar(tab, r, c, 1);
          if (v.length > mejorN) { mejorN = v.length; mejor = { r: r, c: c, v: v }; }
        }
      }
      if (mejor) {
        aplicar(tab, mejor.r, mejor.c, 1, mejor.v);
      }
      render();
      // ¿Quedan movimientos al jugador?
      var hay = false;
      for (var r2 = 0; r2 < TAM; r2++) for (var c2 = 0; c2 < TAM; c2++) if (validar(tab, r2, c2, 2).length) hay = true;
      if (!hay) {
        var cn = contar();
        info.textContent = 'Fin. Blancas: ' + cn.b + ' · Negras: ' + cn.n + '. ' +
          (cn.b > cn.n ? '¡Ganaste! ♥' : cn.b < cn.n ? 'Te gané. A la revancha.' : 'Empate.');
        botonReiniciar('↻ Reiniciar', juegoReversi);
        return;
      }
      bloquear = false;
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
  }

  /* --- 12.15 MEMORIA DE PAREJAS --- */
  function juegoParejas() {
    limpiarContenido();
    marcarActivo('parejas');
    cabeceraJuego('❥ Memoria de Parejas', 'Encuentra las parejas de corazones. Clic, o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var simbolos = ['♥', '♡', '❦', '✦', '❧', '✧', '❀', '❤'];
    var cartas = simbolos.concat(simbolos);
    // Mezclar
    for (var i = cartas.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = cartas[i]; cartas[i] = cartas[j]; cartas[j] = tmp;
    }
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Parejas encontradas: 0/8';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(4, 70px)';
    grid.style.gap = '8px';
    grid.style.justifyContent = 'center';
    var encontradas = 0;
    var primera = null;
    var bloquear = false;

    function render() {
      grid.innerHTML = '';
      cartas.forEach(function (c, idx) {
        var cel = document.createElement('div');
        cel.className = 'celda memoria-celda pareja-card';
        cel.style.width = '70px';
        cel.style.height = '70px';
        cel.style.fontSize = '2rem';
        cel.style.display = 'flex';
        cel.style.alignItems = 'center';
        cel.style.justifyContent = 'center';
        cel.style.cursor = 'pointer';
        cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
        cel.style.border = '1px solid #4a0000';
        cel.style.borderRadius = '8px';
        cel.style.transition = 'all 0.3s';
        cel.dataset.idx = idx;
        cel.dataset.sym = c;
        cel.textContent = '?';
        cel.addEventListener('click', function () { voltear(idx); });
        grid.appendChild(cel);
      });
    }
    function voltear(idx) {
      if (bloquear) return;
      var cel = grid.children[idx];
      if (cel.textContent !== '?') return;
      cel.textContent = cel.dataset.sym;
      cel.style.background = 'var(--color-carmesin)';
      cel.style.color = '#fff';
      if (!primera) {
        primera = idx;
      } else {
        if (grid.children[primera].dataset.sym === cel.dataset.sym) {
          encontradas++;
          info.textContent = 'Parejas encontradas: ' + encontradas + '/8';
          grid.children[primera].style.opacity = '0.5';
          cel.style.opacity = '0.5';
          primera = null;
          if (encontradas === 8) {
            info.textContent = '¡Ganaste! Encontraste todas las parejas. ♥';
            botonReiniciar('↻ Reiniciar', juegoParejas);
          }
        } else {
          bloquear = true;
          var p = primera;
          setTimeout(function () {
            grid.children[p].textContent = '?';
            grid.children[p].style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
            grid.children[p].style.color = '';
            cel.textContent = '?';
            cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
            cel.style.color = '';
            primera = null;
            bloquear = false;
          }, 800);
        }
      }
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    activarTecladoRejilla(grid, ':scope > div');
  }

  /* --- 12.16 REFLEJOS --- */
  function juegoReflejos() {
    limpiarContenido();
    marcarActivo('reflejos');
    cabeceraJuego('✺ Reflejos', 'Toca los corazones lo más rápido que puedas en 20 segundos. Clic, o Espacio/Enter atrapa el más cercano.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var area = document.createElement('div');
    area.style.width = '100%';
    area.style.maxWidth = '500px';
    area.style.height = '350px';
    area.style.margin = '20px auto';
    area.style.position = 'relative';
    area.style.background = 'rgba(10,3,3,0.6)';
    area.style.border = '1px solid var(--color-borde)';
    area.style.borderRadius = '10px';
    area.style.overflow = 'hidden';
    var puntos = 0;
    var tiempo = 20;
    var iniciado = false;
    var interval = null;
    var spawnInterval = null;

    function spawn() {
      var corazon = document.createElement('div');
      corazon.textContent = ['♥', '♡', '❤'][Math.floor(Math.random() * 3)];
      corazon.style.position = 'absolute';
      corazon.style.fontSize = (20 + Math.random() * 30) + 'px';
      corazon.style.color = ['#e60000', '#ff3333', '#b80000'][Math.floor(Math.random() * 3)];
      corazon.style.left = Math.random() * 85 + '%';
      corazon.style.top = Math.random() * 85 + '%';
      corazon.style.cursor = 'pointer';
      corazon.style.textShadow = '0 0 10px currentColor';
      corazon.style.transition = 'transform 0.1s';
      corazon.addEventListener('click', function () {
        if (corazon.parentNode) {
          puntos++;
          info.textContent = 'Puntos: ' + puntos + ' · Tiempo: ' + tiempo + 's';
          corazon.style.transform = 'scale(2)';
          corazon.style.opacity = '0';
          setTimeout(function () { if (corazon.parentNode) corazon.parentNode.removeChild(corazon); }, 100);
        }
      });
      area.appendChild(corazon);
      setTimeout(function () { if (corazon.parentNode) corazon.parentNode.removeChild(corazon); }, 2000);
    }

    function iniciar() {
      if (iniciado) return;
      iniciado = true;
      puntos = 0;
      tiempo = 20;
      info.textContent = 'Puntos: 0 · Tiempo: 20s';
      btnIniciar.style.display = 'none';
      interval = setInterval(function () {
        tiempo--;
        info.textContent = 'Puntos: ' + puntos + ' · Tiempo: ' + tiempo + 's';
        if (tiempo <= 0) {
          clearInterval(interval);
          clearInterval(spawnInterval);
          info.textContent = '¡Fin! Puntos: ' + puntos + '. ¡Buenos reflejos! ♥';
          botonReiniciar('↻ Reiniciar', juegoReflejos);
        }
      }, 1000);
      spawnInterval = setInterval(spawn, 600);
      spawn();
    }

    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '12px';
    btnIniciar.addEventListener('click', iniciar);

    cont.appendChild(info);
    cont.appendChild(area);
    cont.appendChild(btnIniciar);
    // Teclado: Espacio o Enter atrapan el corazón más cercano al centro
    registrarTecladoGlobal(function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      if (escribiendoEnInput(e)) return;
      var t = e.target;
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      if (!iniciado) return;
      var cora = area.querySelectorAll('div');
      if (!cora.length) return;
      e.preventDefault();
      var mejor = null, mejorD = Infinity;
      cora.forEach(function (c) {
        var r = c.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - window.innerWidth / 2);
        if (d < mejorD) { mejorD = d; mejor = c; }
      });
      if (mejor) mejor.click();
    });
    JuegoActivo.setLimpiar(function () {
      clearInterval(interval);
      clearInterval(spawnInterval);
    });
  }

  /* --- 12.17 MATEMÁTICA DEL AMOR --- */
  function juegoMatematicas() {
    limpiarContenido();
    marcarActivo('matematicas');
    cabeceraJuego('✚ Matemática del Amor', 'Resuelve las operaciones lo más rápido que puedas.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var pregunta = document.createElement('div');
    pregunta.style.fontSize = '2.5rem';
    pregunta.style.fontFamily = 'var(--fuente-titulo)';
    pregunta.style.color = 'var(--color-carmesin-suave)';
    pregunta.style.textAlign = 'center';
    pregunta.style.margin = '30px 0';
    pregunta.style.textShadow = '0 0 15px rgba(184,0,0,0.4)';
    var inputResp = document.createElement('input');
    inputResp.type = 'number';
    inputResp.style.width = '120px';
    inputResp.style.padding = '10px';
    inputResp.style.fontSize = '1.5rem';
    inputResp.style.textAlign = 'center';
    inputResp.style.background = 'rgba(0,0,0,0.4)';
    inputResp.style.border = '1px solid var(--color-borde)';
    inputResp.style.borderRadius = '8px';
    inputResp.style.color = '#fff';
    inputResp.style.display = 'block';
    inputResp.style.margin = '0 auto';
    inputResp.disabled = true;
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '15px';
    var puntos = 0;
    var tiempo = 30;
    var iniciado = false;
    var interval = null;
    var respActual = 0;

    function nuevaPregunta() {
      var a = Math.floor(Math.random() * 20) + 1;
      var b = Math.floor(Math.random() * 20) + 1;
      var op = ['+', '-', '×'][Math.floor(Math.random() * 3)];
      if (op === '+') respActual = a + b;
      else if (op === '-') { if (b > a) { var t = a; a = b; b = t; } respActual = a - b; }
      else { a = Math.floor(Math.random() * 12) + 1; b = Math.floor(Math.random() * 12) + 1; respActual = a * b; }
      pregunta.textContent = a + ' ' + op + ' ' + b + ' = ?';
      inputResp.value = '';
      inputResp.focus();
    }

    function iniciar() {
      if (iniciado) return;
      iniciado = true;
      puntos = 0;
      tiempo = 30;
      btnIniciar.style.display = 'none';
      inputResp.disabled = false;
      nuevaPregunta();
      interval = setInterval(function () {
        tiempo--;
        info.textContent = 'Puntos: ' + puntos + ' · Tiempo: ' + tiempo + 's';
        if (tiempo <= 0) {
          clearInterval(interval);
          inputResp.disabled = true;
          info.textContent = '¡Fin! Puntos: ' + puntos + '. Eres brillante. ♥';
          botonReiniciar('↻ Reiniciar', juegoMatematicas);
        }
      }, 1000);
    }

    function responder() {
      if (!iniciado || inputResp.disabled) return;
      if (parseInt(inputResp.value) === respActual) {
        puntos++;
        info.textContent = 'Puntos: ' + puntos + ' · Tiempo: ' + tiempo + 's';
        nuevaPregunta();
      } else {
        inputResp.value = '';
        inputResp.style.borderColor = '#ff3333';
        setTimeout(function () { inputResp.style.borderColor = ''; }, 300);
      }
    }
    inputResp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && iniciado) responder();
    });
    var btnResponder = document.createElement('button');
    btnResponder.textContent = '✓ Responder';
    btnResponder.className = 'btn-secondary';
    btnResponder.style.marginTop = '10px';
    btnResponder.addEventListener('click', responder);
    btnIniciar.addEventListener('click', iniciar);
    cont.appendChild(info);
    cont.appendChild(pregunta);
    cont.appendChild(inputResp);
    cont.appendChild(btnResponder);
    cont.appendChild(btnIniciar);
    JuegoActivo.setLimpiar(function () { clearInterval(interval); });
  }

  /* --- 12.18 ADIVINA LA PALABRA --- */
  /* --- 12.19 TONO DISTINTO (encuentra el cuadro diferente) --- */
  function juegoColores() {
    limpiarContenido();
    marcarActivo('colores');
    cabeceraJuego('◈ Tono Distinto', 'Seis cuadros comparten el mismo tono… pero uno es diferente. Clic o teclas 1-6. Cada nivel el matiz se vuelve más sutil.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var grid = document.createElement('div');
    grid.className = 'tono-grid';
    var cuadros = [];
    var diferente = 0;
    var nivel = 0;
    var vidas = 3;
    var bloquear = true;
    var terminado = false;
    var temporizador = null;
    var restante = 0;

    for (var i = 0; i < 6; i++) {
      (function (idx) {
        var cuadro = document.createElement('div');
        cuadro.className = 'tono-cuadro';
        var marca = document.createElement('span');
        marca.className = 'tono-marca';
        cuadro.appendChild(marca);
        cuadro.addEventListener('click', function () { elegir(idx); });
        cuadros.push(cuadro);
        grid.appendChild(cuadro);
      })(i);
    }

    function pintar() {
      // Familia del carmesí para mantener la estética gótica
      var h = 335 + Math.floor(Math.random() * 30);
      if (h >= 360) h -= 360;
      var s = 62 + Math.floor(Math.random() * 26);
      var l = 32 + Math.floor(Math.random() * 20);
      // Cuánto se separa el tono distinto: fácil al inicio, casi idéntico al avanzar
      var deltaH = Math.max(3, 32 - (nivel - 1) * 2.6);
      var deltaL = Math.max(2.5, 18 - (nivel - 1) * 1.4);
      var base = 'hsl(' + h + ', ' + s + '%, ' + l + '%)';
      var modo = Math.random();
      var distinto;
      if (modo < 0.5) {
        distinto = 'hsl(' + ((h + (Math.random() < 0.5 ? deltaH : -deltaH) + 360) % 360) + ', ' + s + '%, ' + l + '%)';
      } else if (modo < 0.85) {
        var nl = Math.max(8, Math.min(88, l + (Math.random() < 0.5 ? deltaL : -deltaL)));
        distinto = 'hsl(' + h + ', ' + s + '%, ' + nl.toFixed(1) + '%)';
      } else {
        var ns = Math.max(8, Math.min(96, s + (Math.random() < 0.5 ? 26 : -26)));
        distinto = 'hsl(' + h + ', ' + ns.toFixed(0) + '%, ' + l + '%)';
      }
      diferente = Math.floor(Math.random() * 6);
      cuadros.forEach(function (c, i) {
        c.style.background = i === diferente ? distinto : base;
        c.classList.remove('elegida-ok', 'elegida-mal');
        c.firstChild.textContent = '';
      });
    }

    function detenerTiempo() {
      if (temporizador) { clearInterval(temporizador); temporizador = null; }
    }

    function actualizarInfo(extra) {
      info.textContent = 'Nivel ' + nivel + ' · Vidas: ' + '♥'.repeat(vidas) + '♡'.repeat(3 - vidas) +
        ' · Tiempo: ' + restante + 's' + (extra ? ' · ' + extra : '');
    }

    function montarNivel() {
      bloquear = false;
      pintar();
      restante = Math.max(4, Math.round(12 - (nivel - 1) * 0.7));
      actualizarInfo('elige el tono distinto');
      detenerTiempo();
      temporizador = setInterval(function () {
        restante--;
        if (restante <= 0) {
          detenerTiempo();
          bloquear = true;
          vidas--;
          if (vidas <= 0) {
            fin('El tiempo se agotó y sin vidas. Llegaste al nivel ' + nivel + '. Te amo igual. ♥');
            return;
          }
          revelarDiferente('¡Se acabó el tiempo!');
        } else {
          actualizarInfo('elige el tono distinto');
        }
      }, 1000);
    }

    function revelarDiferente(mensaje) {
      cuadros[diferente].classList.add('elegida-ok');
      cuadros[diferente].firstChild.textContent = '✦';
      info.textContent = mensaje + ' Era el cuadro ✦ · Vidas: ' + '♥'.repeat(vidas) + '♡'.repeat(3 - vidas);
      setTimeout(function () {
        if (terminado) return;
        nivel++;
        montarNivel();
      }, 1200);
    }

    function elegir(idx) {
      if (bloquear || terminado) return;
      detenerTiempo();
      if (idx === diferente) {
        bloquear = true;
        var c = cuadros[idx];
        c.classList.add('elegida-ok');
        c.firstChild.textContent = '✦';
        actualizarInfo('¡Ese era!');
        setTimeout(function () {
          if (terminado) return;
          nivel++;
          montarNivel();
        }, 900);
      } else {
        bloquear = true;
        var mal = cuadros[idx];
        mal.classList.add('elegida-mal');
        mal.firstChild.textContent = '✖';
        vidas--;
        setTimeout(function () {
          if (terminado) return;
          if (vidas <= 0) {
            fin('Te quedaste sin vidas. Llegaste al nivel ' + nivel + '. Te amo igual. ♥');
          } else {
            revelarDiferente('Casi…');
          }
        }, 700);
      }
    }

    function fin(mensaje) {
      terminado = true;
      bloquear = true;
      detenerTiempo();
      info.textContent = mensaje;
      botonReiniciar('↻ Reiniciar', juegoColores);
    }

    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '12px';
    btnIniciar.addEventListener('click', function () {
      if (nivel === 0 && !terminado) {
        btnIniciar.style.display = 'none';
        nivel = 1;
        vidas = 3;
        montarNivel();
      }
    });
    cont.appendChild(info);
    cont.appendChild(grid);
    cont.appendChild(btnIniciar);
    // Teclado directo: 1-6 eligen el cuadro
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1 || n > 6) return;
      e.preventDefault();
      elegir(n - 1);
    });
    // Además: flechas para mover el foco y Enter para elegir
    activarTecladoRejilla(grid, ':scope > div');
    JuegoActivo.setLimpiar(detenerTiempo);
  }

  /* --- 12.20 GATO Y RATÓN --- */
  function juegoGato() {
    limpiarContenido();
    marcarActivo('gato');
    cabeceraJuego('❂ Gato y Ratón', 'Tú eres el gato (✦). Atrapa al ratón (◈) antes de que escape. Clic o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var TAM = 8;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + TAM + ', 45px)';
    grid.style.gap = '3px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '20px 0';
    var gato = { x: 0, y: 0 };
    var raton = { x: TAM - 1, y: TAM - 1 };
    var movimientos = 0;
    var maxMov = 30;
    var iniciado = false;
    var celdas = [];

    function render() {
      grid.innerHTML = '';
      celdas = [];
      for (var r = 0; r < TAM; r++) {
        for (var c = 0; c < TAM; c++) {
          var cel = document.createElement('div');
          cel.style.width = '45px';
          cel.style.height = '45px';
          cel.style.background = 'rgba(20,8,8,0.8)';
          cel.style.border = '1px solid rgba(74,0,0,0.5)';
          cel.style.borderRadius = '4px';
          cel.style.display = 'flex';
          cel.style.alignItems = 'center';
          cel.style.justifyContent = 'center';
          cel.style.fontSize = '1.3rem';
          cel.style.cursor = 'pointer';
          if (r === gato.y && c === gato.x) {
            cel.textContent = '✦';
            cel.style.color = '#e60000';
            cel.style.background = 'rgba(139,0,0,0.4)';
            cel.style.textShadow = '0 0 10px #e60000';
          } else if (r === raton.y && c === raton.x) {
            cel.textContent = '◈';
            cel.style.color = '#ffffff';
            cel.style.background = 'rgba(60,60,60,0.5)';
            cel.style.textShadow = '0 0 8px #fff';
          }
          (function (rr, cc) {
            cel.addEventListener('click', function () {
              if (!iniciado) return;
              // Mover gato si es adyacente
              var dx = Math.abs(cc - gato.x);
                  var dy = Math.abs(rr - gato.y);
                  if ((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) {
                    gato.x = cc; gato.y = rr;
                    movimientos++;
                    if (gato.x === raton.x && gato.y === raton.y) {
                      info.textContent = '¡Atrapaste al ratón en ' + movimientos + ' movimientos! ♥';
                      iniciado = false;
                      botonReiniciar('↻ Reiniciar', juegoGato);
                    } else {
                      moverRaton();
                      if (movimientos >= maxMov) {
                        info.textContent = 'Se escapó. Te amo igual. ♥';
                        iniciado = false;
                        botonReiniciar('↻ Reiniciar', juegoGato);
                      } else {
                        info.textContent = 'Movimientos: ' + movimientos + '/' + maxMov;
                      }
                    }
                    render();
                  }
            });
          })(r, c);
          celdas.push(cel);
          grid.appendChild(cel);
        }
      }
    }
    function moverRaton() {
      var dirs = [[0,1],[0,-1],[1,0],[-1,0]];
      var mejores = [];
      var mejorDist = -1;
      dirs.forEach(function (d) {
        var nx = raton.x + d[0];
        var ny = raton.y + d[1];
        if (nx >= 0 && nx < TAM && ny >= 0 && ny < TAM && !(nx === gato.x && ny === gato.y)) {
          var dist = Math.abs(nx - gato.x) + Math.abs(ny - gato.y);
          if (dist > mejorDist) {
            mejorDist = dist;
            mejores = [{ x: nx, y: ny }];
          } else if (dist === mejorDist) {
            mejores.push({ x: nx, y: ny });
          }
        }
      });
      if (mejores.length) {
        var m = mejores[Math.floor(Math.random() * mejores.length)];
        raton.x = m.x; raton.y = m.y;
      }
    }
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '12px';
    btnIniciar.addEventListener('click', function () {
      gato = { x: 0, y: 0 };
      raton = { x: TAM - 1, y: TAM - 1 };
      movimientos = 0;
      iniciado = true;
      btnIniciar.style.display = 'none';
      info.textContent = 'Movimientos: 0/' + maxMov;
      render();
    });
    cont.appendChild(info);
    cont.appendChild(grid);
    cont.appendChild(btnIniciar);
    render();
    activarTecladoRejilla(grid, ':scope > div');
  }

  /* --- 12.21 ORDENA LOS NÚMEROS --- */
  function juegoNumeros() {
    limpiarContenido();
    marcarActivo('numeros');
    cabeceraJuego('✧ Ordena los Números', 'Ordena de menor a mayor tocándolos en orden. Clic o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Toca los números de 1 en adelante';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(5, 70px)';
    grid.style.gap = '8px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '20px 0';
    var total = 15;
    var nums = [];
    for (var i = 1; i <= total; i++) nums.push(i);
    // Mezclar
    for (var j = nums.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = nums[j]; nums[j] = nums[k]; nums[k] = tmp;
    }
    var siguiente = 1;
    var acertados = 0;

    function render() {
      grid.innerHTML = '';
      nums.forEach(function (n, idx) {
        var cel = document.createElement('div');
        cel.textContent = n;
        cel.style.width = '70px';
        cel.style.height = '70px';
        cel.style.display = 'flex';
        cel.style.alignItems = 'center';
        cel.style.justifyContent = 'center';
        cel.style.fontSize = '1.5rem';
        cel.style.fontFamily = 'var(--fuente-titulo)';
        cel.style.fontWeight = '900';
        cel.style.cursor = 'pointer';
        cel.style.borderRadius = '8px';
        cel.style.transition = 'all 0.3s';
        var pos = nums.indexOf(n);
        if (n < siguiente) {
          cel.style.background = 'rgba(139,0,0,0.3)';
          cel.style.color = 'rgba(255,255,255,0.3)';
          cel.style.border = '1px solid rgba(74,0,0,0.3)';
        } else {
          cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
          cel.style.color = 'var(--color-carmesin-suave)';
          cel.style.border = '1px solid #4a0000';
          cel.addEventListener('click', function () {
            if (n === siguiente) {
              cel.style.background = 'var(--color-carmesin)';
              cel.style.color = '#fff';
              cel.style.transform = 'scale(1.2)';
              cel.style.boxShadow = '0 0 15px rgba(230,0,0,0.6)';
              siguiente++;
              acertados++;
              info.textContent = 'Siguiente: ' + siguiente;
              if (acertados === total) {
                info.textContent = '¡Ganaste! Ordenaste todos los números. ♥';
                botonReiniciar('↻ Reiniciar', juegoNumeros);
              }
            } else {
              cel.style.borderColor = '#ff3333';
              cel.style.transform = 'scale(0.9)';
              setTimeout(function () {
                cel.style.borderColor = '#4a0000';
                cel.style.transform = '';
              }, 300);
            }
          });
        }
        grid.appendChild(cel);
      });
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    activarTecladoRejilla(grid, ':scope > div');
  }

  /* --- 12.22 MEMORIA 3D --- */
  function juegoMemoria3D() {
    limpiarContenido();
    marcarActivo('memoria3d');
    cabeceraJuego('✦ Memoria 3D', 'Memoriza la posición de los corazones. Luego aparecen ocultos. Clic o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(4, 80px)';
    grid.style.gap = '8px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '20px 0';
    var TAM = 16;
    var corazones = [];
    var nivel = 1;
    var visibles = true;
    var acertados = 0;

    function generarNivel() {
      var numCorazones = Math.min(3 + nivel, 10);
      var posiciones = [];
      while (posiciones.length < numCorazones) {
        var p = Math.floor(Math.random() * TAM);
        if (posiciones.indexOf(p) === -1) posiciones.push(p);
      }
      corazones = posiciones;
      acertados = 0;
    }

    function render() {
      grid.innerHTML = '';
      for (var i = 0; i < TAM; i++) {
        var cel = document.createElement('div');
        cel.style.width = '80px';
        cel.style.height = '80px';
        cel.style.display = 'flex';
        cel.style.alignItems = 'center';
        cel.style.justifyContent = 'center';
        cel.style.fontSize = '2rem';
        cel.style.borderRadius = '8px';
        cel.style.transition = 'all 0.3s';
        cel.style.cursor = visibles ? 'default' : 'pointer';
        var tieneCorazon = corazones.indexOf(i) !== -1;
        var yaAcertado = cel.dataset && cel.dataset.acertado === '1';
        if (visibles) {
          if (tieneCorazon) {
            cel.textContent = '♥';
            cel.style.color = '#e60000';
            cel.style.background = 'rgba(139,0,0,0.4)';
            cel.style.border = '1px solid var(--color-carmesin-suave)';
            cel.style.textShadow = '0 0 10px #e60000';
            cel.style.boxShadow = '0 0 15px rgba(230,0,0,0.4)';
          } else {
            cel.textContent = '';
            cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
            cel.style.border = '1px solid #4a0000';
          }
        } else {
          if (cel.dataset && cel.dataset.acertado === '1') {
            cel.textContent = '♥';
            cel.style.color = '#e60000';
            cel.style.background = 'rgba(139,0,0,0.4)';
            cel.style.border = '1px solid var(--color-carmesin-suave)';
            cel.style.textShadow = '0 0 10px #e60000';
          } else {
            cel.textContent = '?';
            cel.style.color = 'rgba(255,255,255,0.3)';
            cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
            cel.style.border = '1px solid #4a0000';
            (function (idx, celda) {
              celda.addEventListener('click', function () {
                if (celda.dataset.acertado === '1') return;
                if (corazones.indexOf(idx) !== -1) {
                  celda.dataset.acertado = '1';
                  celda.textContent = '♥';
                  celda.style.color = '#e60000';
                  celda.style.background = 'rgba(139,0,0,0.4)';
                  celda.style.border = '1px solid var(--color-carmesin-glow)';
                  celda.style.textShadow = '0 0 10px #e60000';
                  celda.style.transform = 'scale(1.1)';
                  acertados++;
                  if (acertados === corazones.length) {
                    info.textContent = '¡Nivel ' + nivel + ' completo! ♥';
                    nivel++;
                    setTimeout(function () { nuevoNivel(); }, 1000);
                  }
                } else {
                  celda.style.borderColor = '#ff3333';
                  celda.style.transform = 'scale(0.9)';
                  setTimeout(function () {
                    celda.style.borderColor = '#4a0000';
                    celda.style.transform = '';
                  }, 300);
                }
              });
            })(i, cel);
          }
        }
        grid.appendChild(cel);
      }
    }
    function nuevoNivel() {
      generarNivel();
      visibles = true;
      info.textContent = 'Nivel ' + nivel + ' · Memoriza...';
      render();
      setTimeout(function () {
        visibles = false;
        info.textContent = 'Nivel ' + nivel + ' · Toca los corazones';
        render();
      }, 2000 + nivel * 500);
    }
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '12px';
    btnIniciar.addEventListener('click', function () {
      btnIniciar.style.display = 'none';
      nuevoNivel();
    });
    cont.appendChild(info);
    cont.appendChild(grid);
    cont.appendChild(btnIniciar);
    activarTecladoRejilla(grid, ':scope > div');
  }

  /* --- 12.23 TORRES DEL AMOR (Hanoi) --- */
  function juegoHanoi() {
    limpiarContenido();
    marcarActivo('hanoi');
    cabeceraJuego('❈ Torres del Amor', 'Mueve los corazones de la torre izquierda a la derecha. Los grandes no van sobre pequeños. Clic o teclas 1-3.');
    var cont = document.getElementById('juego-contenedor');
    var DISCOS = 4;
    var torres = [[], [], []];
    for (var i = DISCOS; i >= 1; i--) torres[0].push(i);
    var seleccion = null;
    var movimientos = 0;
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Movimientos: 0 · Mínimo: ' + (Math.pow(2, DISCOS) - 1);
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    grid.style.gap = '20px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '25px 0';
    grid.style.maxWidth = '600px';
    grid.style.marginLeft = 'auto';
    grid.style.marginRight = 'auto';

    function render() {
      grid.innerHTML = '';
      for (var t = 0; t < 3; t++) {
        var col = document.createElement('div');
        col.style.display = 'flex';
        col.style.flexDirection = 'column';
        col.style.alignItems = 'center';
        col.style.justifyContent = 'flex-end';
        col.style.minHeight = '180px';
        col.style.borderBottom = '3px solid var(--color-carmesin-suave)';
        col.style.paddingBottom = '4px';
        col.style.cursor = 'pointer';
        col.style.transition = 'all 0.3s';
        (function (idx, columna) {
          columna.addEventListener('click', function () { clickTorre(idx); });
        })(t, col);
        // Discos
        torres[t].forEach(function (d) {
          var disco = document.createElement('div');
          var ancho = 40 + (d - 1) * 18;
          disco.style.width = ancho + 'px';
          disco.style.height = '18px';
          disco.style.marginBottom = '4px';
          disco.style.background = 'linear-gradient(90deg, #e60000, #8b0000)';
          disco.style.borderRadius = '10px';
          disco.style.boxShadow = '0 0 8px rgba(230,0,0,0.4)';
          disco.style.display = 'flex';
          disco.style.alignItems = 'center';
          disco.style.justifyContent = 'center';
          disco.style.fontSize = '0.8rem';
          disco.style.color = '#fff';
          disco.textContent = '♥';
          col.appendChild(disco);
        });
        // Etiqueta
        var label = document.createElement('p');
        label.textContent = t === 0 ? 'Origen' : t === 1 ? 'Auxiliar' : 'Destino';
        label.style.marginTop = '10px';
        label.style.fontFamily = 'var(--fuente-subtitulo)';
        label.style.color = 'var(--color-carmesin-suave)';
        label.style.fontSize = '0.85rem';
        label.style.borderBottom = 'none';
        label.style.width = '100%';
        label.style.textAlign = 'center';
        col.appendChild(label);
        if (seleccion === t) {
          col.style.background = 'rgba(139,0,0,0.15)';
          col.style.borderRadius = '8px';
          col.style.border = '1px dashed var(--color-carmesin-suave)';
        }
        grid.appendChild(col);
      }
    }
    function clickTorre(idx) {
      if (seleccion === null) {
        if (torres[idx].length) seleccion = idx;
      } else if (seleccion === idx) {
        seleccion = null;
      } else {
        var disco = torres[seleccion][torres[seleccion].length - 1];
        var destino = torres[idx];
        if (!destino.length || destino[destino.length - 1] > disco) {
          torres[idx].push(disco);
          torres[seleccion].pop();
          movimientos++;
          seleccion = null;
          // Victoria
          if (torres[2].length === DISCOS) {
            info.textContent = '¡Ganaste en ' + movimientos + ' movimientos! Mínimo: ' + (Math.pow(2, DISCOS) - 1) + '. ♥';
            botonReiniciar('↻ Reiniciar', juegoHanoi);
          }
        }
      }
      info.textContent = 'Movimientos: ' + movimientos + ' · Mínimo: ' + (Math.pow(2, DISCOS) - 1);
      render();
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    // Teclado: 1-3 seleccionan/mueven torres; flechas + Enter también
    activarTecladoRejilla(grid, ':scope > div');
    registrarTecladoGlobal(function (e) {
      var n = parseInt(e.key, 10);
      if (isNaN(n) || n < 1 || n > 3) return;
      e.preventDefault();
      clickTorre(n - 1);
    });
  }

  /* --- 12.24 BURBUJAS DEL AMOR --- */
  function juegoBurbujas() {
    limpiarContenido();
    marcarActivo('burbujas');
    cabeceraJuego('❃ Burbujas del Amor', 'Toca las burbujas de corazón antes de que lleguen arriba. Evita las grises ✖. Clic, o Espacio/Enter revienta la más cercana.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Puntos: 0 · Vidas: 3 · Racha: 0';
    var area = document.createElement('div');
    area.style.width = '100%';
    area.style.maxWidth = '500px';
    area.style.height = '400px';
    area.style.maxHeight = '60vh';
    area.style.margin = '15px auto';
    area.style.position = 'relative';
    area.style.background = 'linear-gradient(180deg, rgba(10,3,3,0.9), rgba(24,6,6,0.95))';
    area.style.border = '1px solid var(--color-borde)';
    area.style.borderRadius = '12px';
    area.style.overflow = 'hidden';
    area.style.boxShadow = 'inset 0 0 40px rgba(139,0,0,0.15), 0 8px 24px rgba(0,0,0,0.5)';
    var puntos = 0;
    var vidas = 3;
    var racha = 0;
    var mejorRacha = 0;
    var activo = false;
    var interval = null;
    var frameId = null;
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';

    function actualizarInfo() {
      info.textContent = 'Puntos: ' + puntos + ' · Vidas: ' + vidas + ' · Racha: ' + racha;
    }

    function crearBurbuja() {
      if (!activo) return;
      var esBuena = Math.random() > 0.25;
      var burbuja = document.createElement('div');
      burbuja.textContent = esBuena ? ['♥', '♡', '❦', '❥'][Math.floor(Math.random() * 4)] : '✖';
      burbuja.style.position = 'absolute';
      var tamano = 28 + Math.random() * 22;
      burbuja.style.width = tamano + 'px';
      burbuja.style.height = tamano + 'px';
      burbuja.style.display = 'flex';
      burbuja.style.alignItems = 'center';
      burbuja.style.justifyContent = 'center';
      burbuja.style.fontSize = (tamano * 0.62) + 'px';
      burbuja.style.color = esBuena ? ['#e60000', '#ff3333', '#ff6666', '#ffffff'][Math.floor(Math.random() * 4)] : '#777777';
      burbuja.style.left = (Math.random() * 86 + 2) + '%';
      burbuja.style.bottom = '-50px';
      burbuja.style.cursor = 'pointer';
      burbuja.style.borderRadius = '50%';
      burbuja.style.background = esBuena
        ? 'radial-gradient(circle at 30% 30%, rgba(255,80,80,0.35), rgba(139,0,0,0.18) 60%, rgba(0,0,0,0.25))'
        : 'radial-gradient(circle at 30% 30%, rgba(120,120,120,0.3), rgba(40,40,40,0.25) 60%, rgba(0,0,0,0.3))';
      burbuja.style.border = '1px solid ' + (esBuena ? 'rgba(255,100,100,0.5)' : 'rgba(120,120,120,0.4)');
      burbuja.style.textShadow = esBuena ? '0 0 12px currentColor' : 'none';
      burbuja.style.boxShadow = esBuena ? '0 0 14px rgba(230,0,0,0.35), inset 0 0 8px rgba(255,60,60,0.2)' : 'inset 0 0 6px rgba(150,150,150,0.2)';
      burbuja.style.transition = 'transform 0.18s ease-out, opacity 0.18s ease-out';
      burbuja.style.willChange = 'bottom, left';
      burbuja.dataset.tipo = esBuena ? 'buena' : 'mala';
      burbuja.dataset.vy = (0.9 + Math.random() * 1.6).toFixed(2);
      burbuja.dataset.fase = (Math.random() * Math.PI * 2).toFixed(2);
      burbuja.dataset.amplitud = (6 + Math.random() * 10).toFixed(1);
      burbuja.addEventListener('click', function () {
        if (!activo) return;
        if (burbuja.dataset.tipo === 'buena') {
          puntos++;
          racha++;
          if (racha > mejorRacha) mejorRacha = racha;
          // Destello al reventar
          var destello = document.createElement('span');
          destello.textContent = '✦';
          destello.style.position = 'absolute';
          destello.style.pointerEvents = 'none';
          destello.style.color = '#ff6666';
          destello.style.fontSize = (parseFloat(burbuja.style.width) * 0.9) + 'px';
          destello.style.left = burbuja.style.left;
          destello.style.bottom = burbuja.style.bottom;
          destello.style.textShadow = '0 0 14px #e60000';
          destello.style.animation = 'burbujaReventar 0.45s ease-out forwards';
          area.appendChild(destello);
          setTimeout(function () { if (destello.parentNode) destello.parentNode.removeChild(destello); }, 460);
        } else {
          puntos = Math.max(0, puntos - 1);
          racha = 0;
        }
        actualizarInfo();
        burbuja.style.transform = 'scale(1.7)';
        burbuja.style.opacity = '0';
        setTimeout(function () { if (burbuja.parentNode) burbuja.parentNode.removeChild(burbuja); }, 170);
      });
      area.appendChild(burbuja);
    }

    function animarBurbujas() {
      var t = Date.now() / 600;
      var alto = area.clientHeight;
      var burbujas = area.children;
      for (var i = burbujas.length - 1; i >= 0; i--) {
        var b = burbujas[i];
        var y = parseFloat(b.style.bottom) + parseFloat(b.dataset.vy);
        b.style.bottom = y + 'px';
        // Balanceo suave lateral
        var fase = parseFloat(b.dataset.fase);
        var amp = parseFloat(b.dataset.amplitud);
        if (parseFloat(b.dataset.vy) > 0) {
          b.style.marginLeft = (Math.sin(t + fase) * amp * 0.4) + 'px';
        }
        if (y > alto + 20) {
          if (b.dataset.tipo === 'buena') {
            vidas--;
            racha = 0;
            actualizarInfo();
            if (vidas <= 0) {
              fin();
              return;
            }
          }
          if (b.parentNode) b.parentNode.removeChild(b);
        }
      }
      frameId = requestAnimationFrame(animarBurbujas);
    }

    function fin() {
      activo = false;
      clearInterval(interval);
      cancelAnimationFrame(frameId);
      info.textContent = '¡Fin! Puntos: ' + puntos + ' · Mejor racha: ' + mejorRacha + '. ¡Buen reflejo de amor! ♥';
      var restantes = area.querySelectorAll('div');
      restantes.forEach(function (b) { if (b.parentNode) b.parentNode.removeChild(b); });
      botonReiniciar('↻ Reiniciar', juegoBurbujas);
    }

    btnIniciar.addEventListener('click', function () {
      activo = true;
      puntos = 0; vidas = 3; racha = 0; mejorRacha = 0;
      actualizarInfo();
      btnIniciar.style.display = 'none';
      interval = setInterval(crearBurbuja, 260);
      frameId = requestAnimationFrame(animarBurbujas);
      JuegoActivo.setLimpiar(function () {
        activo = false;
        clearInterval(interval);
        cancelAnimationFrame(frameId);
      });
    });
    cont.appendChild(info);
    cont.appendChild(area);
    cont.appendChild(btnIniciar);
    // Teclado: Espacio o Enter revientan la burbuja más cercana al centro
    registrarTecladoGlobal(function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      if (escribiendoEnInput(e)) return;
      var t = e.target;
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      if (!activo) return;
      var bs = area.querySelectorAll('div');
      if (!bs.length) return;
      e.preventDefault();
      var mejor = null, mejorD = Infinity;
      bs.forEach(function (b) {
        var r = b.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - area.getBoundingClientRect().left - area.clientWidth / 2);
        if (d < mejorD) { mejorD = d; mejor = b; }
      });
      if (mejor) mejor.click();
    });
  }

  /* --- 12.25 RITMO DEL CORAZÓN --- */
  function juegoRitmo() {
    limpiarContenido();
    marcarActivo('ritmo');
    cabeceraJuego('♪ Ritmo del Corazón', 'Toca cuando el corazón esté sobre la línea: ESPACIO en teclado o clic en el lienzo.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Puntos: 0 · Perfecto: 0';
    var canvas = document.createElement('canvas');
    canvas.width = 500;
    canvas.height = 300;
    canvas.style.background = 'rgba(5,2,4,0.9)';
    canvas.style.border = '1px solid var(--color-borde)';
    canvas.style.borderRadius = '10px';
    canvas.style.margin = '15px auto';
    canvas.style.display = 'block';
    canvas.style.maxWidth = '100%';
    var ctx = canvas.getContext('2d');
    var corazones = [];
    var puntos = 0;
    var perfectos = 0;
    var fallos = 0;
    var activo = false;
    var interval = null;
    var animId = null;
    var LINEA = canvas.width - 80;

    function spawn() {
      corazones.push({ x: 0, y: 50 + Math.random() * (canvas.height - 100), velocidad: 3 + Math.random() * 1.5, tocado: false });
    }
    function dibujar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Línea objetivo
      ctx.strokeStyle = '#e60000';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(LINEA, 0);
      ctx.lineTo(LINEA, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);
      // Zona perfecta
      ctx.fillStyle = 'rgba(230,0,0,0.1)';
      ctx.fillRect(LINEA - 15, 0, 30, canvas.height);
      // Corazones
      corazones.forEach(function (c) {
        ctx.font = '24px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        var dist = Math.abs(c.x - LINEA);
        if (dist < 15) ctx.shadowColor = '#e60000';
        else if (dist < 40) ctx.shadowColor = '#ff6666';
        else ctx.shadowColor = 'transparent';
        ctx.shadowBlur = dist < 15 ? 20 : (dist < 40 ? 10 : 0);
        ctx.fillStyle = '#e60000';
        ctx.fillText('♥', c.x, c.y);
        ctx.shadowBlur = 0;
      });
      // Puntaje
      ctx.font = '14px serif';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.textAlign = 'left';
      ctx.fillText('Puntos: ' + puntos + ' · Perfecto: ' + perfectos + ' · Fallos: ' + fallos, 10, 20);
    }
    function animar() {
      if (!activo) return;
      for (var i = corazones.length - 1; i >= 0; i--) {
        var c = corazones[i];
        c.x += c.velocidad;
        if (c.x > canvas.width + 30) {
          if (!c.tocado) fallos++;
          corazones.splice(i, 1);
        }
      }
      dibujar();
      animId = requestAnimationFrame(animar);
    }
    function tocar() {
      if (!activo) return;
      var mejor = null;
      var mejorDist = 999;
      corazones.forEach(function (c) {
        if (c.tocado) return;
        var dist = Math.abs(c.x - LINEA);
        if (dist < mejorDist) { mejorDist = dist; mejor = c; }
      });
      if (mejor && mejorDist < 60) {
        mejor.tocado = true;
        if (mejorDist < 15) { perfectos++; puntos += 3; }
        else if (mejorDist < 40) { puntos += 2; }
        else { puntos += 1; }
        info.textContent = 'Puntos: ' + puntos + ' · Perfecto: ' + perfectos;
        corazones.splice(corazones.indexOf(mejor), 1);
      }
    }
    function onKeyDown(e) {
      if (e.code === 'Space') { e.preventDefault(); tocar(); }
    }
    // Clic / toque en el lienzo también cuenta
    canvas.addEventListener('pointerdown', function (e) { e.preventDefault(); tocar(); });
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';
    btnIniciar.addEventListener('click', function () {
      activo = true;
      puntos = 0; perfectos = 0; fallos = 0;
      corazones = [];
      info.textContent = 'Puntos: 0 · Perfecto: 0';
      btnIniciar.style.display = 'none';
      document.addEventListener('keydown', onKeyDown);
      interval = setInterval(spawn, 900);
      animId = requestAnimationFrame(animar);
      JuegoActivo.setLimpiar(function () {
        clearInterval(interval);
        cancelAnimationFrame(animId);
        document.removeEventListener('keydown', onKeyDown);
      });
    });
    cont.appendChild(info);
    cont.appendChild(canvas);
    cont.appendChild(btnIniciar);
  }

  /* --- 12.26 TORRE DE CARTAS --- */
  function juegoTorre() {
    limpiarContenido();
    marcarActivo('torre');
    cabeceraJuego('✧ Torre de Cartas', 'Detén la carta en el momento justo sobre la torre. Presiona ESPACIO.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Altura: 0 · Presiona ESPACIO o toca "Soltar"';
    var canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 350;
    canvas.style.background = 'rgba(5,2,4,0.9)';
    canvas.style.border = '1px solid var(--color-borde)';
    canvas.style.borderRadius = '10px';
    canvas.style.margin = '15px auto';
    canvas.style.display = 'block';
    canvas.style.maxWidth = '100%';
    var ctx = canvas.getContext('2d');
    var altura = 0;
    var posX = 0;
    var direccion = 1;
    var velocidad = 4;
    var anchoCarta = 80;
    var activo = false;
    var animId = null;
    var C = canvas.width / 2;

    function dibujar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Torre
      for (var i = 0; i < altura; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#8b0000' : '#b80000';
        var w = anchoCarta - i * 4;
        ctx.fillRect(C - w / 2, canvas.height - 30 - (i + 1) * 22, w, 20);
        ctx.strokeStyle = '#e60000';
        ctx.strokeRect(C - w / 2, canvas.height - 30 - (i + 1) * 22, w, 20);
      }
      // Carta oscilante
      if (activo) {
        ctx.fillStyle = '#ffffff';
        var y = canvas.height - 30 - (altura + 1) * 22;
        ctx.fillRect(posX, y, anchoCarta, 20);
        ctx.strokeStyle = '#e60000';
        ctx.strokeRect(posX, y, anchoCarta, 20);
      }
      ctx.font = '14px serif';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.textAlign = 'left';
      ctx.fillText('Altura: ' + altura, 10, 20);
    }
    function animar() {
      if (!activo) return;
      posX += velocidad * direccion;
      if (posX <= 0 || posX + anchoCarta >= canvas.width) direccion *= -1;
      dibujar();
      animId = requestAnimationFrame(animar);
    }
    function soltar() {
      if (!activo) return;
      // Verificar si está sobre la torre
      var centroCarta = posX + anchoCarta / 2;
      var centroTorre = C;
      var tolerancia = anchoCarta / 2 - altura * 1.5;
      if (Math.abs(centroCarta - centroTorre) <= Math.max(20, tolerancia)) {
        altura++;
        velocidad += 0.5;
        info.textContent = 'Altura: ' + altura + ' · ¡Perfecto!';
        if (altura % 5 === 0) {
          info.textContent = '¡' + altura + ' cartas! Eres increíble. ♥';
        }
      } else {
        activo = false;
        cancelAnimationFrame(animId);
        info.textContent = 'Torre de ' + altura + ' cartas. ¡Buen intento! ♥';
        botonReiniciar('↻ Reiniciar', juegoTorre);
        return;
      }
    }
    function onKeyDown(e) {
      if (e.code === 'Space') { e.preventDefault(); soltar(); }
    }
    var btnSoltar = document.createElement('button');
    btnSoltar.textContent = 'Soltar';
    btnSoltar.className = 'btn-primary';
    btnSoltar.style.marginTop = '10px';
    btnSoltar.style.marginRight = '8px';
    btnSoltar.addEventListener('click', soltar);
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-secondary';
    btnIniciar.style.marginTop = '10px';
    btnIniciar.addEventListener('click', function () {
      activo = true;
      altura = 0;
      velocidad = 4;
      posX = 0;
      direccion = 1;
      btnIniciar.style.display = 'none';
      info.textContent = 'Altura: 0 · Detén la carta sobre la torre';
      document.addEventListener('keydown', onKeyDown);
      animId = requestAnimationFrame(animar);
      JuegoActivo.setLimpiar(function () {
        cancelAnimationFrame(animId);
        document.removeEventListener('keydown', onKeyDown);
      });
    });
    cont.appendChild(info);
    cont.appendChild(canvas);
    var div = document.createElement('div');
    div.appendChild(btnIniciar);
    div.appendChild(btnSoltar);
    cont.appendChild(div);
    dibujar();
  }

  /* --- 12.27 PUZZLE DESLIZANTE --- */
  function juegoPuzzle() {
    limpiarContenido();
    marcarActivo('puzzle');
    cabeceraJuego('▣ Puzzle Deslizante', 'Ordena los números del 1 al 8 moviendo las piezas al espacio vacío. Clic en una pieza o flechas del teclado.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Movimientos: 0';
    var TAM = 3;
    var board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    // Mezclar con movimientos válidos para que siempre tenga solución
    for (var i = 0; i < 100; i++) {
      var vacio = board.indexOf(0);
      var opciones = [];
      var fila = Math.floor(vacio / TAM);
      var col = vacio % TAM;
      if (fila > 0) opciones.push(vacio - TAM);
      if (fila < TAM - 1) opciones.push(vacio + TAM);
      if (col > 0) opciones.push(vacio - 1);
      if (col < TAM - 1) opciones.push(vacio + 1);
      var swap = opciones[Math.floor(Math.random() * opciones.length)];
      board[vacio] = board[swap];
      board[swap] = 0;
    }
    var movimientos = 0;
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + TAM + ', 80px)';
    grid.style.gap = '6px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '20px 0';

    function render() {
      grid.innerHTML = '';
      board.forEach(function (v, idx) {
        var cel = document.createElement('div');
        cel.style.width = '80px';
        cel.style.height = '80px';
        cel.style.display = 'flex';
        cel.style.alignItems = 'center';
        cel.style.justifyContent = 'center';
        cel.style.fontSize = '1.8rem';
        cel.style.fontFamily = 'var(--fuente-titulo)';
        cel.style.fontWeight = '900';
        cel.style.borderRadius = '8px';
        cel.style.cursor = v ? 'pointer' : 'default';
        cel.style.transition = 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)';
        if (v === 0) {
          cel.style.background = 'rgba(10,3,3,0.5)';
          cel.style.border = '1px dashed rgba(74,0,0,0.4)';
        } else {
          cel.style.background = 'linear-gradient(145deg, #8b0000, #5a0000)';
          cel.style.color = '#fff';
          cel.style.border = '1px solid var(--color-carmesin-glow)';
          cel.style.boxShadow = '0 2px 8px rgba(139,0,0,0.4)';
          cel.textContent = v;
        }
        (function (pos) {
          cel.addEventListener('click', function () { click(pos); });
        })(idx);
        grid.appendChild(cel);
      });
    }
    function click(pos) {
      var vacio = board.indexOf(0);
      var filaV = Math.floor(vacio / TAM), colV = vacio % TAM;
      var filaP = Math.floor(pos / TAM), colP = pos % TAM;
      // Solo adyacentes
      if (Math.abs(filaV - filaP) + Math.abs(colV - colP) !== 1) return;
      board[vacio] = board[pos];
      board[pos] = 0;
      movimientos++;
      info.textContent = 'Movimientos: ' + movimientos;
      render();
      // ¿Resuelto?
      var resuelto = true;
      for (var i = 0; i < 8; i++) if (board[i] !== i + 1) { resuelto = false; break; }
      if (resuelto) {
        info.textContent = '¡Resuelto en ' + movimientos + ' movimientos! ♥';
        botonReiniciar('↻ Reiniciar', juegoPuzzle);
      }
    }
    cont.appendChild(info);
    cont.appendChild(grid);
    render();
    // Teclado: flechas deslizan la pieza vecina hacia el hueco; Tab+Enter también funciona
    activarTecladoRejilla(grid, ':scope > div');
    registrarTecladoGlobal(function (e) {
      var vacio = board.indexOf(0);
      var filaV = Math.floor(vacio / TAM), colV = vacio % TAM;
      var objetivo = -1;
      if (e.key === 'ArrowUp' && filaV < TAM - 1) objetivo = vacio + TAM;
      else if (e.key === 'ArrowDown' && filaV > 0) objetivo = vacio - TAM;
      else if (e.key === 'ArrowLeft' && colV < TAM - 1) objetivo = vacio + 1;
      else if (e.key === 'ArrowRight' && colV > 0) objetivo = vacio - 1;
      if (objetivo === -1) return;
      e.preventDefault();
      click(objetivo);
    });
  }

  /* --- 12.28 ROMPE EL CANDADO --- */
  function juegoCandado() {
    limpiarContenido();
    marcarActivo('candado');
    cabeceraJuego('❖ Rompe el Candado', 'Descifra el código de 3 dígitos. ↑ significa "más alto", ↓ "más bajo". Escribe y pulsa Enter o Probar.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Intentos: 10';
    var codigo = [
      Math.floor(Math.random() * 10),
      Math.floor(Math.random() * 10),
      Math.floor(Math.random() * 10)
    ];
    var intentos = 10;
    var intentosList = document.createElement('div');
    intentosList.style.maxWidth = '400px';
    intentosList.style.margin = '15px auto';
    var form = document.createElement('div');
    form.style.display = 'flex';
    form.style.gap = '10px';
    form.style.justifyContent = 'center';
    form.style.margin = '15px 0';
    var inputs = [];
    for (var i = 0; i < 3; i++) {
      var inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '0'; inp.max = '9';
      inp.value = '0';
      inp.style.width = '60px';
      inp.style.height = '60px';
      inp.style.fontSize = '2rem';
      inp.style.textAlign = 'center';
      inp.style.background = 'rgba(0,0,0,0.5)';
      inp.style.border = '2px solid var(--color-borde)';
      inp.style.borderRadius = '8px';
      inp.style.color = '#fff';
      inp.style.fontFamily = 'var(--fuente-titulo)';
      inputs.push(inp);
      form.appendChild(inp);
    }
    var btnProbar = document.createElement('button');
    btnProbar.textContent = 'Probar';
    btnProbar.className = 'btn-primary';
    btnProbar.style.marginTop = '10px';

    function probar() {
      var intento = inputs.map(function (inp) { return parseInt(inp.value) || 0; });
      if (intentos <= 0) return;
      intentos--;
      // Verificar
      var exactos = 0;
      for (var i = 0; i < 3; i++) if (intento[i] === codigo[i]) exactos++;
      var fila = document.createElement('div');
      fila.style.display = 'flex';
      fila.style.justifyContent = 'center';
      fila.style.gap = '10px';
      fila.style.padding = '6px';
      fila.style.background = 'rgba(20,8,8,0.6)';
      fila.style.borderRadius = '6px';
      fila.style.marginBottom = '5px';
      fila.style.border = '1px solid rgba(74,0,0,0.5)';
      intento.forEach(function (n, idx) {
        var span = document.createElement('span');
        span.style.fontSize = '1.3rem';
        span.style.fontFamily = 'var(--fuente-titulo)';
        span.style.fontWeight = '900';
        span.style.width = '40px';
        span.style.textAlign = 'center';
        if (n === codigo[idx]) {
          span.textContent = n;
          span.style.color = '#4ade80';
          span.style.textShadow = '0 0 8px rgba(74,222,128,0.6)';
        } else if (n < codigo[idx]) {
          span.textContent = n + '↑';
          span.style.color = '#e60000';
        } else {
          span.textContent = n + '↓';
          span.style.color = '#666';
        }
        fila.appendChild(span);
      });
      intentosList.insertBefore(fila, intentosList.firstChild);
      info.textContent = 'Intentos: ' + intentos;
      if (exactos === 3) {
        info.textContent = '¡Rompiste el candado! El código era ' + codigo.join('') + '. ♥';
        botonReiniciar('↻ Reiniciar', juegoCandado);
      } else if (intentos <= 0) {
        info.textContent = 'Se acabaron los intentos. El código era ' + codigo.join('') + '. Te amo igual. ♥';
        botonReiniciar('↻ Reiniciar', juegoCandado);
      }
    }
    btnProbar.addEventListener('click', probar);
    // Enter prueba el código desde cualquier casilla; ← → saltan entre casillas
    inputs.forEach(function (inp, i) {
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); probar(); }
        else if (e.key === 'ArrowRight' && inputs[i + 1]) inputs[i + 1].focus();
        else if (e.key === 'ArrowLeft' && inputs[i - 1]) inputs[i - 1].focus();
      });
    });
    cont.appendChild(info);
    cont.appendChild(form);
    cont.appendChild(btnProbar);
    cont.appendChild(intentosList);
  }

  /* --- 12.29 ATRAPA LAS FLECHAS --- */
  function juegoFlechas() {
    limpiarContenido();
    marcarActivo('flechas');
    cabeceraJuego('➤ Atrapa las Flechas', 'Presiona la flecha correcta cuando entre al círculo: teclado (↑ ↓ ← →) o los botones en pantalla.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Puntos: 0 · Fallos: 0 · Combo: 0';
    var canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    canvas.style.background = 'rgba(5,2,4,0.9)';
    canvas.style.border = '1px solid var(--color-borde)';
    canvas.style.borderRadius = '10px';
    canvas.style.margin = '15px auto';
    canvas.style.display = 'block';
    canvas.style.maxWidth = '100%';
    var ctx = canvas.getContext('2d');
    var flechas = [];
    var puntos = 0;
    var fallos = 0;
    var combo = 0;
    var activo = false;
    var interval = null;
    var animId = null;
    var flechaSymbols = { up: '↑', down: '↓', left: '←', right: '→' };
    var CIRCULO_X = canvas.width - 80;
    var CIRCULO_R = 30;

    function spawn() {
      var tipos = ['up', 'down', 'left', 'right'];
      var tipo = tipos[Math.floor(Math.random() * 4)];
      var y = 40 + Math.random() * (canvas.height - 80);
      flechas.push({ x: -20, y: y, tipo: tipo, velocidad: 3 + Math.random() * 1.5, tocada: false });
    }
    function dibujar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Círculo objetivo
      ctx.strokeStyle = 'rgba(184,0,0,0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(CIRCULO_X, canvas.height / 2, CIRCULO_R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(139,0,0,0.15)';
      ctx.fill();
      // Flechas
      flechas.forEach(function (f) {
        var dist = Math.abs(f.x - CIRCULO_X);
        ctx.font = '26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dist < CIRCULO_R ? '#e60000' : '#888';
        ctx.shadowBlur = dist < CIRCULO_R ? 15 : 0;
        ctx.shadowColor = '#e60000';
        ctx.fillText(flechaSymbols[f.tipo], f.x, f.y);
        ctx.shadowBlur = 0;
      });
      ctx.font = '14px serif';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.textAlign = 'left';
      ctx.fillText('Puntos: ' + puntos + ' · Fallos: ' + fallos + ' · Combo: ' + combo, 10, 20);
    }
    function animar() {
      if (!activo) return;
      for (var i = flechas.length - 1; i >= 0; i--) {
        var f = flechas[i];
        f.x += f.velocidad;
        if (f.x > canvas.width + 20) {
          if (!f.tocada) { fallos++; combo = 0; }
          flechas.splice(i, 1);
        }
      }
      dibujar();
      animId = requestAnimationFrame(animar);
    }
    function intentar(tipo) {
      if (!activo) return;
      // Buscar flecha más cercana del mismo tipo dentro del círculo
      var mejor = null;
      var mejorDist = CIRCULO_R + 10;
      flechas.forEach(function (f) {
        if (f.tocada || f.tipo !== tipo) return;
        var dist = Math.abs(f.x - CIRCULO_X);
        if (dist < mejorDist) { mejorDist = dist; mejor = f; }
      });
      if (mejor) {
        mejor.tocada = true;
        puntos += 2;
        combo++;
        flechas.splice(flechas.indexOf(mejor), 1);
      } else {
        fallos++;
        combo = 0;
      }
      info.textContent = 'Puntos: ' + puntos + ' · Fallos: ' + fallos + ' · Combo: ' + combo;
    }
    function onKeyDown(e) {
      if (!activo) return;
      var mapa = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      var tipo = mapa[e.key];
      if (!tipo) return;
      e.preventDefault();
      intentar(tipo);
    }
    // Botones en pantalla para jugar con clic / toque
    var btnsFlechas = document.createElement('div');
    btnsFlechas.style.marginTop = '10px';
    btnsFlechas.style.display = 'flex';
    btnsFlechas.style.justifyContent = 'center';
    btnsFlechas.style.gap = '8px';
    [['↑', 'up'], ['←', 'left'], ['↓', 'down'], ['→', 'right']].forEach(function (b) {
      var btn = document.createElement('button');
      btn.textContent = b[0];
      btn.className = 'btn-secondary';
      btn.style.margin = '0';
      btn.style.minWidth = '56px';
      btn.style.fontSize = '1.4rem';
      btn.addEventListener('click', function () { intentar(b[1]); });
      btnsFlechas.appendChild(btn);
    });
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';
    btnIniciar.addEventListener('click', function () {
      activo = true;
      puntos = 0; fallos = 0; combo = 0;
      flechas = [];
      info.textContent = 'Puntos: 0 · Fallos: 0 · Combo: 0';
      btnIniciar.style.display = 'none';
      document.addEventListener('keydown', onKeyDown);
      interval = setInterval(spawn, 800);
      animId = requestAnimationFrame(animar);
      JuegoActivo.setLimpiar(function () {
        clearInterval(interval);
        cancelAnimationFrame(animId);
        document.removeEventListener('keydown', onKeyDown);
      });
    });
    cont.appendChild(info);
    cont.appendChild(canvas);
    cont.appendChild(btnsFlechas);
    cont.appendChild(btnIniciar);
  }

  /* --- 12.30 CARRUSEL DE SUMAS --- */
  function juegoSumas() {
    limpiarContenido();
    marcarActivo('sumas');
    cabeceraJuego('✚ Carrusel de Sumas', 'Encuentra las parejas que suman el número objetivo. Clic o Tab + flechas + Enter.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Objetivo: 10 · Puntos: 0';
    var objetivo = 10;
    var puntos = 0;
    var nums = [];
    var seleccionadas = [];
    var grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(6, 60px)';
    grid.style.gap = '8px';
    grid.style.justifyContent = 'center';
    grid.style.margin = '20px 0';

    function generar() {
      objetivo = 8 + Math.floor(Math.random() * 10);
      nums = [];
      for (var i = 0; i < 12; i++) {
        nums.push(Math.floor(Math.random() * objetivo));
      }
      // Asegurar al menos una pareja válida
      var complemento = Math.floor(Math.random() * objetivo);
      nums[0] = complemento;
      nums[1] = objetivo - complemento;
      // Mezclar
      for (var j = nums.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = nums[j]; nums[j] = nums[k]; nums[k] = tmp;
      }
      seleccionadas = [];
      info.textContent = 'Objetivo: ' + objetivo + ' · Puntos: ' + puntos;
    }
    function render() {
      grid.innerHTML = '';
      nums.forEach(function (n, idx) {
        var cel = document.createElement('div');
        cel.textContent = n;
        cel.style.width = '60px';
        cel.style.height = '60px';
        cel.style.display = 'flex';
        cel.style.alignItems = 'center';
        cel.style.justifyContent = 'center';
        cel.style.fontSize = '1.4rem';
        cel.style.fontFamily = 'var(--fuente-titulo)';
        cel.style.fontWeight = '900';
        cel.style.borderRadius = '10px';
        cel.style.cursor = 'pointer';
        cel.style.transition = 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)';
        if (seleccionadas.indexOf(idx) !== -1) {
          cel.style.background = 'linear-gradient(145deg, #e60000, #8b0000)';
          cel.style.color = '#fff';
          cel.style.border = '2px solid var(--color-carmesin-glow)';
          cel.style.transform = 'scale(1.1)';
        } else {
          cel.style.background = 'linear-gradient(145deg, #2a1818, #160d0d)';
          cel.style.color = 'var(--color-carmesin-suave)';
          cel.style.border = '1px solid #4a0000';
        }
        (function (pos, num) {
          cel.addEventListener('click', function () {
            if (seleccionadas.indexOf(pos) !== -1) return;
            seleccionadas.push(pos);
            if (seleccionadas.length === 2) {
              var a = nums[seleccionadas[0]];
              var b = nums[seleccionadas[1]];
              if (a + b === objetivo) {
                puntos++;
                info.textContent = 'Objetivo: ' + objetivo + ' · Puntos: ' + puntos;
                generar();
                render();
              } else {
                info.textContent = 'No suman ' + objetivo + '. Intenta otra vez.';
                setTimeout(function () {
                  seleccionadas = [];
                  render();
                }, 800);
              }
            } else {
              render();
            }
          });
        })(idx, n);
        grid.appendChild(cel);
      });
    }
    generar();
    render();
    cont.appendChild(info);
    cont.appendChild(grid);
    activarTecladoRejilla(grid, ':scope > div');
  }

  /* --- 12.31 MEMORIA FLASH --- */
  function juegoMemoriaflash() {
    limpiarContenido();
    marcarActivo('memoriaflash');
    cabeceraJuego('❦ Memoria Flash', 'Un número aparecerá brevemente. ¿Lo recuerdas? Escríbelo y pulsa Enter.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Presiona "Iniciar" para empezar';
    var pantalla = document.createElement('div');
    pantalla.style.width = '200px';
    pantalla.style.height = '200px';
    pantalla.style.margin = '20px auto';
    pantalla.style.display = 'flex';
    pantalla.style.alignItems = 'center';
    pantalla.style.justifyContent = 'center';
    pantalla.style.fontSize = '4rem';
    pantalla.style.fontFamily = 'var(--fuente-titulo)';
    pantalla.style.fontWeight = '900';
    pantalla.style.color = 'var(--color-carmesin-glow)';
    pantalla.style.background = 'rgba(10,3,3,0.8)';
    pantalla.style.border = '2px solid var(--color-borde)';
    pantalla.style.borderRadius = '14px';
    pantalla.style.textShadow = '0 0 20px rgba(230,0,0,0.5)';
    pantalla.textContent = '?';
    var input = document.createElement('input');
    input.type = 'number';
    input.style.width = '150px';
    input.style.padding = '10px';
    input.style.fontSize = '1.5rem';
    input.style.textAlign = 'center';
    input.style.background = 'rgba(0,0,0,0.4)';
    input.style.border = '1px solid var(--color-borde)';
    input.style.borderRadius = '8px';
    input.style.color = '#fff';
    input.style.display = 'block';
    input.style.margin = '10px auto';
    input.disabled = true;
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';
    var nivel = 1;
    var puntos = 0;
    var digitos = 2;

    function jugar() {
      var num = '';
      for (var i = 0; i < digitos; i++) {
        num += Math.floor(Math.random() * 10);
      }
      pantalla.textContent = num;
      info.textContent = 'Nivel ' + nivel + ' · Memoriza...';
      setTimeout(function () {
        pantalla.textContent = '?';
        input.disabled = false;
        input.value = '';
        input.focus();
        info.textContent = 'Nivel ' + nivel + ' · ¿Qué número era?';
      }, 1000 + digitos * 300);
      input.onkeydown = function (e) {
        if (e.key === 'Enter') {
          if (parseInt(input.value) === parseInt(num)) {
            puntos++;
            nivel++;
            digitos = 2 + Math.floor(nivel / 2);
            info.textContent = '¡Correcto! Puntos: ' + puntos;
            input.disabled = true;
            setTimeout(jugar, 800);
          } else {
            info.textContent = 'Era ' + num + '. Puntos: ' + puntos + '. Te amo igual. ♥';
            input.disabled = true;
            botonReiniciar('↻ Reiniciar', juegoMemoriaflash);
          }
        }
      };
    }
    btnIniciar.addEventListener('click', function () {
      nivel = 1;
      puntos = 0;
      digitos = 2;
      btnIniciar.style.display = 'none';
      jugar();
    });
    cont.appendChild(info);
    cont.appendChild(pantalla);
    cont.appendChild(input);
    cont.appendChild(btnIniciar);
  }

  /* --- 12.32 EQUILIBRIO DEL AMOR --- */
  function juegoEquilibrio() {
    limpiarContenido();
    marcarActivo('equilibrio');
    cabeceraJuego('✜ Equilibrio del Amor', 'Mantén pulsadas las teclas ← → (o los botones) para contrarrestar el viento del destino, que sopla cada vez más fuerte. Sobrevive los 45 segundos.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Equilibrio: 100% · Tiempo: 45s';
    var canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 250;
    canvas.style.background = 'rgba(5,2,4,0.9)';
    canvas.style.border = '1px solid var(--color-borde)';
    canvas.style.borderRadius = '10px';
    canvas.style.margin = '15px auto';
    canvas.style.display = 'block';
    canvas.style.maxWidth = '100%';
    var ctx = canvas.getContext('2d');
    var balance = 0; // -100 a 100
    var tiempo = 45;
    var puntos = 0;
    var activo = false;
    var animId = null;
    var interval = null;
    var cx = canvas.width / 2;
    var cy = canvas.height / 2 - 20;
    var BRAZO = 130;
    // Viento del destino: fuerza persistente que crece y cambia de dirección
    var vientoDir = 1;
    var vientoFuerza = 0.5;
    var vientoTimer = 0;
    var rafagas = 0;

    function dibujar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Base
      ctx.fillStyle = '#333';
      ctx.fillRect(cx - 15, cy + 60, 30, 40);
      // Balanza (rota según balance)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(balance * Math.PI / 180);
      ctx.fillStyle = '#8b0000';
      ctx.fillRect(-BRAZO, -5, BRAZO * 2, 10);
      ctx.strokeStyle = '#e60000';
      ctx.strokeRect(-BRAZO, -5, BRAZO * 2, 10);
      // Platos
      ctx.fillStyle = '#e60000';
      ctx.beginPath(); ctx.arc(-BRAZO, 0, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(BRAZO, 0, 20, 0, Math.PI * 2); ctx.fill();
      // Corazones
      ctx.font = '18px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText('♥', -BRAZO, 0);
      ctx.fillText('♥', BRAZO, 0);
      ctx.restore();
      // Info
      ctx.font = '14px serif';
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.textAlign = 'center';
      var eq = Math.round(100 - Math.min(100, Math.abs(balance)));
      ctx.fillText('Equilibrio: ' + eq + '% · Tiempo: ' + tiempo + 's', cx, 25);
      // Indicador del viento: hacia dónde empuja y con cuánta fuerza
      var flechasViento = '';
      var n = Math.max(1, Math.min(5, Math.round(vientoFuerza / 0.3)));
      for (var i = 0; i < n; i++) flechasViento += vientoDir < 0 ? '←' : '→';
      ctx.fillStyle = 'rgba(230,0,0,0.9)';
      ctx.font = '15px serif';
      ctx.fillText('viento ' + flechasViento, cx, 45);
      // Barra de equilibrio
      var barW = 200;
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(cx - barW / 2, canvas.height - 30, barW, 10);
      // Marca central
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillRect(cx - 1, canvas.height - 32, 2, 14);
      var barPos = cx + (balance / 100) * barW / 2;
      ctx.fillStyle = Math.abs(balance) < 20 ? '#4ade80' : (Math.abs(balance) < 50 ? '#fbbf24' : '#e60000');
      ctx.fillRect(barPos - 5, canvas.height - 32, 10, 14);
    }
    function animar() {
      if (!activo) return;
      // El viento del destino: empuja siempre hacia un lado, cambia de dirección
      // y gana fuerza con el tiempo. No se puede ganar sin contrarrestarlo.
      vientoTimer += 1 / 60;
      if (vientoTimer >= 2.4 + Math.random() * 1.6) {
        vientoTimer = 0;
        vientoDir *= -1;
        rafagas++;
        vientoFuerza = Math.min(1.6, 0.5 + rafagas * 0.16);
      }
      balance += vientoDir * vientoFuerza * 0.18;
      // Ráfagas irregulares encima del viento base
      balance += (Math.random() - 0.5) * 0.55;
      // Presión sostenida de botones en pantalla y teclas mantenidas
      if (presionIzq || teclaIzq) balance -= 1.15;
      if (presionDer || teclaDer) balance += 1.15;
      balance = Math.max(-100, Math.min(100, balance));
      if (Math.abs(balance) >= 100) {
        fin();
        return;
      }
      puntos = Math.max(puntos, Math.round(100 - Math.abs(balance)));
      dibujar();
      animId = requestAnimationFrame(animar);
    }
    function onKeyDown(e) {
      if (!activo) return;
      if (e.key === 'ArrowLeft') { if (!e.repeat) balance -= 3; teclaIzq = true; e.preventDefault(); }
      if (e.key === 'ArrowRight') { if (!e.repeat) balance += 3; teclaDer = true; e.preventDefault(); }
    }
    function onKeyUp(e) {
      if (e.key === 'ArrowLeft') teclaIzq = false;
      if (e.key === 'ArrowRight') teclaDer = false;
    }
    // Controles táctiles en pantalla (para móvil): mantener presionado
    var controles = document.createElement('div');
    controles.style.display = 'flex';
    controles.style.gap = '14px';
    controles.style.justifyContent = 'center';
    controles.style.marginTop = '12px';
    var presionIzq = false;
    var presionDer = false;
    var teclaIzq = false;
    var teclaDer = false;
    function botonControl(texto, esIzquierda) {
      var b = document.createElement('button');
      b.className = 'btn-secondary';
      b.textContent = texto;
      b.style.fontSize = '1.6rem';
      b.style.padding = '10px 26px';
      b.style.minWidth = '90px';
      b.style.userSelect = 'none';
      b.style.touchAction = 'manipulation';
      var iniciar = function (e) {
        e.preventDefault();
        if (!activo) return;
        if (esIzquierda) presionIzq = true; else presionDer = true;
        b.style.transform = 'scale(0.93)';
      };
      var soltar = function () {
        if (esIzquierda) presionIzq = false; else presionDer = false;
        b.style.transform = '';
      };
      b.addEventListener('pointerdown', iniciar);
      b.addEventListener('pointerup', soltar);
      b.addEventListener('pointerleave', soltar);
      b.addEventListener('pointercancel', soltar);
      return b;
    }
    var btnIzq = botonControl('◀', true);
    var btnDer = botonControl('▶', false);
    controles.appendChild(btnIzq);
    controles.appendChild(btnDer);
    function quitarTeclado() {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
    }
    function fin() {
      activo = false;
      presionIzq = false;
      presionDer = false;
      teclaIzq = false;
      teclaDer = false;
      clearInterval(interval);
      cancelAnimationFrame(animId);
      info.textContent = 'El viento ganó esta vez. Mejor equilibrio: ' + puntos + '%. Te amo igual. ♥';
      quitarTeclado();
      botonReiniciar('↻ Reiniciar', juegoEquilibrio);
    }
    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';
    btnIniciar.addEventListener('click', function () {
      activo = true;
      balance = 0;
      tiempo = 45;
      puntos = 0;
      rafagas = 0;
      vientoFuerza = 0.5;
      vientoTimer = 0;
      vientoDir = Math.random() < 0.5 ? -1 : 1;
      btnIniciar.style.display = 'none';
      document.addEventListener('keydown', onKeyDown);
      document.addEventListener('keyup', onKeyUp);
      interval = setInterval(function () {
        tiempo--;
        if (tiempo <= 0) {
          clearInterval(interval);
          activo = false;
          cancelAnimationFrame(animId);
          quitarTeclado();
          info.textContent = '¡Sobreviviste los 45 segundos contra el viento! Mejor equilibrio: ' + puntos + '%. ♥';
          botonReiniciar('↻ Reiniciar', juegoEquilibrio);
        }
      }, 1000);
      animId = requestAnimationFrame(animar);
      JuegoActivo.setLimpiar(function () {
        clearInterval(interval);
        cancelAnimationFrame(animId);
        quitarTeclado();
      });
    });
    cont.appendChild(info);
    cont.appendChild(canvas);
    cont.appendChild(controles);
    cont.appendChild(btnIniciar);
    dibujar(); // Estado inicial visible antes de iniciar
  }

  /* --- 12.33 FLAPPY CORAZÓN --- */
  function juegoFlappy() {
    limpiarContenido();
    marcarActivo('flappy');
    cabeceraJuego('❧ Flappy Corazón', 'Toca la pantalla (o pulsa ESPACIO / clic) para aletear y esquivar las columnas de cartas. Cada pareja superada es un punto.');
    var cont = document.getElementById('juego-contenedor');
    var info = document.createElement('p');
    info.className = 'juego-info';
    info.textContent = 'Puntos: 0 · Récord: ' + (parseInt(localStorage.getItem('flappyRecord') || '0', 10)) + ' · Corazones: 3';
    var canvas = document.createElement('canvas');
    canvas.width = 420;
    canvas.height = 460;
    canvas.style.background = 'linear-gradient(180deg, rgba(12,3,4,0.95), rgba(30,7,7,0.95))';
    canvas.style.border = '1px solid var(--color-borde)';
    canvas.style.borderRadius = '12px';
    canvas.style.margin = '12px auto';
    canvas.style.display = 'block';
    canvas.style.maxWidth = '100%';
    canvas.style.maxHeight = '70vh';
    canvas.style.touchAction = 'manipulation';
    canvas.style.boxShadow = 'inset 0 0 50px rgba(139,0,0,0.2), 0 10px 30px rgba(0,0,0,0.5)';
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var px = 90, py = H / 2, vy = 0;
    var GRAVEDAD = 0.32, IMPULSO = -6.4;
    var columnas = [];
    var GAP = 150, ANCHO_COL = 56;
    var puntos = 0, corazones = 3;
    var activo = false, animId = null, frame = 0;
    var aleteo = 0;
    var destellos = [];

    function columnaNueva(x) {
      var hueco = 90 + Math.random() * (H - 180 - GAP);
      return { x: x, hueco: hueco, pasada: false, recienGolpe: false };
    }
    columnas.push(columnaNueva(W + 100));
    columnas.push(columnaNueva(W + 100 + 190));
    columnas.push(columnaNueva(W + 100 + 380));

    function reset() {
      px = 90; py = H / 2; vy = 0;
      puntos = 0; corazones = 3; frame = 0;
      columnas.forEach(function (c, i) { var n = columnaNueva(W + 100 + i * 190); c.x = n.x; c.hueco = n.hueco; c.pasada = false; c.recienGolpe = false; });
      destellos = [];
      info.textContent = 'Puntos: 0 · Corazones: 3';
    }

    function aletear(e) {
      if (!activo) return;
      if (e && e.type === 'keydown') {
        if (e.code !== 'Space' && e.key !== ' ') return;
        e.preventDefault();
      }
      vy = IMPULSO;
      aleteo = 8;
      destellos.push({ x: px - 16, y: py + 14, vida: 22 });
    }

    function perder() {
      activo = false;
      cancelAnimationFrame(animId);
      var record = parseInt(localStorage.getItem('flappyRecord') || '0', 10);
      if (puntos > record) { localStorage.setItem('flappyRecord', String(puntos)); }
      info.textContent = (corazones <= 0 ? 'Sin corazones… ' : 'Choque fatal… ') + 'Puntos: ' + puntos +
        ' · Récord: ' + Math.max(record, puntos) + '. Cada obstáculo fue una prueba y seguiste volando hacia mí. ♥';
      document.removeEventListener('keydown', teclado);
      botonReiniciar('↻ Reiniciar', function () {
        var btns = cont.querySelectorAll('.btn-secondary');
        btns.forEach(function (b) { if (b.parentNode) b.parentNode.removeChild(b); });
        reset();
        activo = true;
        document.addEventListener('keydown', teclado);
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(ciclo);
      });
    }

    function dibujarFondo() {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (var i = 0; i < 26; i++) {
        var sx = (i * 97 + frame * 0.4) % W;
        var sy = (i * 149) % H;
        var tw = 0.5 + Math.abs(Math.sin(frame / 30 + i)) * 1.5;
        ctx.fillRect(sx, sy, tw, tw);
      }
      var sueloY = H - 24;
      ctx.fillStyle = 'rgba(20,4,4,0.95)';
      ctx.fillRect(0, sueloY, W, 24);
      ctx.strokeStyle = 'rgba(184,0,0,0.5)';
      ctx.beginPath();
      ctx.moveTo(0, sueloY);
      ctx.lineTo(W, sueloY);
      ctx.stroke();
      var desfase = (frame * 1.6) % 34;
      ctx.fillStyle = 'rgba(184,0,0,0.25)';
      for (var x = -desfase; x < W; x += 34) {
        ctx.fillRect(x, sueloY, 17, 3);
      }
    }

    function dibujarColumna(c) {
      var sueloY = H - 24;
      var grad = ctx.createLinearGradient(c.x, 0, c.x + ANCHO_COL, 0);
      grad.addColorStop(0, '#4a0808');
      grad.addColorStop(0.5, '#8b0000');
      grad.addColorStop(1, '#4a0808');
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(230,0,0,0.6)';
      ctx.lineWidth = 1.5;
      ctx.fillRect(c.x, 0, ANCHO_COL, c.hueco);
      ctx.strokeRect(c.x, -4, ANCHO_COL, c.hueco + 4);
      ctx.fillStyle = 'rgba(230,0,0,0.85)';
      ctx.fillRect(c.x - 4, c.hueco - 12, ANCHO_COL + 8, 12);
      var yInferior = c.hueco + GAP;
      ctx.fillStyle = grad;
      ctx.fillRect(c.x, yInferior, ANCHO_COL, sueloY - yInferior);
      ctx.strokeRect(c.x, yInferior, ANCHO_COL, sueloY - yInferior + 4);
      ctx.fillStyle = 'rgba(230,0,0,0.85)';
      ctx.fillRect(c.x - 4, yInferior, ANCHO_COL + 8, 12);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '13px serif';
      ctx.textAlign = 'center';
      ctx.fillText('♥', c.x + ANCHO_COL / 2, c.hueco - 22);
      ctx.fillText('♥', c.x + ANCHO_COL / 2, yInferior + 26);
    }

    function dibujarCorazon(x, y, angulo) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angulo);
      ctx.shadowColor = 'rgba(230,0,0,0.8)';
      ctx.shadowBlur = 14;
      ctx.font = '30px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('♥', 0, 0);
      ctx.restore();
    }

    function ciclo() {
      if (!activo) return;
      frame++;
      ctx.clearRect(0, 0, W, H);
      dibujarFondo();
      vy += GRAVEDAD;
      py += vy;
      if (aleteo > 0) { aleteo--; }
      var sueloY = H - 24;
      for (var i = 0; i < columnas.length; i++) {
        var c = columnas[i];
        c.x -= 2.1;
        if (c.x + ANCHO_COL < 0) {
          var nueva = columnaNueva(W + 60);
          c.x = nueva.x; c.hueco = nueva.hueco; c.pasada = false; c.recienGolpe = false;
        }
        dibujarColumna(c);
        var dentroX = px + 13 > c.x && px - 13 < c.x + ANCHO_COL;
        var golpe = dentroX && (py - 13 < c.hueco || py + 13 > c.hueco + GAP);
        if (golpe && !c.recienGolpe) {
          corazones--;
          c.recienGolpe = true;
          py = Math.min(Math.max(py, 20), sueloY - 20);
          vy = 0;
          info.textContent = 'Puntos: ' + puntos + ' · Corazones: ' + Math.max(0, corazones);
          if (corazones <= 0) { perder(); return; }
        }
        if (c.x + ANCHO_COL < px - 13 && !c.pasada) {
          c.pasada = true;
          puntos++;
          info.textContent = 'Puntos: ' + puntos + ' · Corazones: ' + corazones;
        }
        if (c.x > W) c.recienGolpe = false;
      }
      if (py + 13 >= sueloY) { perder(); return; }
      if (py - 13 < 0) { py = 13; vy = 0; }
      for (var d = destellos.length - 1; d >= 0; d--) {
        var s = destellos[d];
        s.vida--;
        s.x -= 0.8;
        s.y += 0.5;
        if (s.vida <= 0) { destellos.splice(d, 1); continue; }
        ctx.fillStyle = 'rgba(255,100,100,' + (s.vida / 22 * 0.8) + ')';
        ctx.font = (10 + (22 - s.vida) / 3) + 'px serif';
        ctx.fillText('✦', s.x, s.y);
      }
      var angulo = Math.max(-0.5, Math.min(1.1, vy / 10));
      dibujarCorazon(px, py, angulo + (aleteo > 0 ? -0.15 : 0));
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = 'bold 26px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(puntos), W / 2, 44);
      animId = requestAnimationFrame(ciclo);
    }

    function teclado(e) { aletear(e); }
    canvas.addEventListener('pointerdown', function () { aletear(); });

    var btnIniciar = document.createElement('button');
    btnIniciar.textContent = '▶ Iniciar';
    btnIniciar.className = 'btn-primary';
    btnIniciar.style.marginTop = '10px';
    btnIniciar.addEventListener('click', function () {
      activo = true;
      reset();
      btnIniciar.style.display = 'none';
      document.addEventListener('keydown', teclado);
      animId = requestAnimationFrame(ciclo);
      JuegoActivo.setLimpiar(function () {
        activo = false;
        cancelAnimationFrame(animId);
        document.removeEventListener('keydown', teclado);
      });
    });
    cont.appendChild(info);
    cont.appendChild(canvas);
    cont.appendChild(btnIniciar);
  }

  // Atajo para limpiarContenido (algunas funciones lo usan)
  function limpiarContenido() { limpiarContenedor(); }

  // Mapa de juegos
  var JUEGOS = {
    memoria: juegoMemoria,
    buscaminas: juegoBuscaminas,
    laberinto: juegoLaberinto,
    tresenraya: juegoTresEnRaya,
    quiz: juegoQuiz,
    ahorcado: juegoAhorcado,
    dado: juegoDado,
    ppt: juegoPPT,
    ruleta: juegoRuleta,
    conecta4: juegoConecta4,
    simon: juegoSimon,
    adivina: juegoAdivina,
    snake: juegoSnake,
    '2048': juego2048,
    parejas: juegoParejas,
    reflejos: juegoReflejos,
    matematicas: juegoMatematicas,
    flappy: juegoFlappy,
    colores: juegoColores,
    gato: juegoGato,
    numeros: juegoNumeros,
    memoria3d: juegoMemoria3D,
    hanoi: juegoHanoi,
    burbujas: juegoBurbujas,
    ritmo: juegoRitmo,
    torre: juegoTorre,
    puzzle: juegoPuzzle,
    candado: juegoCandado,
    flechas: juegoFlechas,
    sumas: juegoSumas,
    memoriaflash: juegoMemoriaflash,
    equilibrio: juegoEquilibrio
  };

  function initJuegos() {
    var btns = document.querySelectorAll('.juego-btn');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var j = b.getAttribute('data-juego');
        if (JUEGOS[j]) JUEGOS[j]();
      });
    });
  }

  /* =========================================================
     INICIALIZACIÓN TRAS LOGIN
     ========================================================= */
  function iniciarTrasLogin() {
    initNav();
    initFadeIn();
    initAcordeon();
    initContador();
    initLightboxFotos();
    initVideosMuted();
    initSpotifyCanciones();
    initTabla();
    initConstelaciones();
    initBotonesFlotantes();
    initSorpresas();
    initJuegos();
    initTilt3D();
  }

  /* =========================================================
     EFECTO TILT 3D — Optimizado con throttle
     ========================================================= */
  function initTilt3D() {
    var elementos = document.querySelectorAll('.tarjeta, .plan-card, .salida-card, .pareja-card, .celebracion-card');
    var tiltActivo = null;
    var tiltRAF = null;

    elementos.forEach(function (el) {
      el.classList.add('tilt-3d');
      el.addEventListener('mousemove', function (e) {
        tiltActivo = { el: el, x: e.clientX, y: e.clientY };
        if (!tiltRAF) {
          tiltRAF = requestAnimationFrame(function () {
            if (tiltActivo) {
              var el = tiltActivo.el;
              var rect = el.getBoundingClientRect();
              var x = tiltActivo.x - rect.left;
              var y = tiltActivo.y - rect.top;
              var cx = rect.width / 2;
              var cy = rect.height / 2;
              var rotY = ((x - cx) / cx) * 6;
              var rotX = -((y - cy) / cy) * 6;
              el.style.transform = 'perspective(800px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-4px)';
            }
            tiltRAF = null;
          });
        }
      });
      el.addEventListener('mouseleave', function () {
        tiltActivo = null;
        el.style.transform = '';
      });
    });
  }

  /* =========================================================
     SPOTIFY — Procesa las canciones del HTML automáticamente
     Lee el atributo data-spotify de cada .cancion-card y:
     - Obtiene la portada y título vía oEmbed (gratis, sin API key)
     - Muestra la portada de la canción
     - Añade un reproductor embebido de Spotify (preview 30s)
     - Añade un botón "Abrir en Spotify" para escuchar completa
     ========================================================= */
  function initSpotifyCanciones() {
    var cards = document.querySelectorAll('.cancion-card[data-spotify]');
    cards.forEach(function(card) {
      var url = card.getAttribute('data-spotify');
      if (!url) return;

      // Extraer el ID del track del enlace
      var match = url.match(/track\/([a-zA-Z0-9]+)/);
      var trackId = match ? match[1] : '';

      // Guardar el título y dedicatoria originales del HTML
      var tituloOriginal = '';
      var dedicatoriaOriginal = '';
      var pTitulo = card.querySelector('.cancion-titulo');
      var pDedicatoria = card.querySelector('.cancion-dedicatoria');
      if (pTitulo) tituloOriginal = pTitulo.textContent;
      if (pDedicatoria) dedicatoriaOriginal = pDedicatoria.textContent;

      // Construir la URL del embed de Spotify
      var embedUrl = trackId
        ? 'https://open.spotify.com/embed/track/' + trackId
        : url;

      // Construir el HTML de la tarjeta completa
      card.innerHTML = '';

      // Portada + iframe embebido (Spotify muestra la portada automáticamente)
      var iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.width = '100%';
      iframe.height = '152';
      iframe.frameBorder = '0';
      iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      iframe.loading = 'lazy';
      iframe.style.borderRadius = '8px';
      iframe.style.border = '1px solid #4a0000';
      card.appendChild(iframe);

      // Título (mantener el del HTML o usar el de Spotify)
      if (pTitulo) {
        card.appendChild(pTitulo);
      }

      // Dedicatoria
      if (pDedicatoria) {
        card.appendChild(pDedicatoria);
      }

      // Botón para abrir en Spotify
      var btnAbrir = document.createElement('a');
      btnAbrir.href = url;
      btnAbrir.target = '_blank';
      btnAbrir.rel = 'noopener noreferrer';
      btnAbrir.className = 'btn-spotify-abrir';
      btnAbrir.textContent = '♫ Abrir en Spotify';
      btnAbrir.style.cssText = 'display:inline-block;margin-top:0.8rem;padding:0.5rem 1.2rem;background:#8b0000;color:#fff;text-decoration:none;border-radius:4px;font-family:Cinzel,serif;font-size:0.85rem;letter-spacing:1px;transition:0.3s;border:1px solid #b80000;';
      btnAbrir.addEventListener('mouseenter', function() { this.style.background = '#b80000'; this.style.boxShadow = '0 0 15px rgba(184,0,0,0.5)'; });
      btnAbrir.addEventListener('mouseleave', function() { this.style.background = '#8b0000'; this.style.boxShadow = 'none'; });
      card.appendChild(btnAbrir);

      // Intentar obtener la portada vía oEmbed (para mostrarla como imagen de fondo)
      fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(url) + '&format=json')
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (data.thumbnail_url) {
            // Añadir la portada como imagen encima del iframe
            var portada = document.createElement('img');
            portada.src = data.thumbnail_url;
            portada.alt = tituloOriginal || 'Portada';
            portada.style.cssText = 'width:100%;max-height:200px;object-fit:cover;border-radius:8px 8px 0 0;margin-bottom:0.8rem;border:1px solid #4a0000;';
            card.insertBefore(portada, card.firstChild);
          }
          // Si el título del HTML está vacío, usar el de Spotify
          if (!tituloOriginal && data.title && pTitulo) {
            pTitulo.textContent = data.title;
          }
        })
        .catch(function(e) {
          // Si oEmbed falla, el iframe de Spotify ya muestra la portada igual
          console.log('oEmbed no disponible para:', url);
        });
    });
  }

  /* =========================================================
     SISTEMA DE PESTAÑAS — Mostrar/ocultar secciones
     Solo se ve una sección a la vez. El menú principal está en #portada.
     ========================================================= */
  window.mostrarSeccion = function(id) {
    var secciones = document.querySelectorAll('.seccion');
    secciones.forEach(function(s) { s.classList.remove('active-tab'); });
    var target = document.getElementById(id);
    if (target) {
      target.classList.add('active-tab');
      // Añadir botón de volver si no existe y no es la portada
      if (id !== 'portada' && !target.querySelector('.btn-volver')) {
        var btn = document.createElement('button');
        btn.className = 'btn-volver';
        btn.innerHTML = '◀ Volver al menú';
        btn.addEventListener('click', function() {
          secciones.forEach(function(s) { s.classList.remove('active-tab'); });
          document.getElementById('portada').classList.add('active-tab');
          window.scrollTo(0, 0);
        });
        target.insertBefore(btn, target.firstChild);
      }
      window.scrollTo(0, 0);
      // Disparar resize para que el canvas de constelaciones se redibuje
      // cuando su sección se vuelva visible (display:none → display:block)
      setTimeout(function() {
        window.dispatchEvent(new Event('resize'));
      }, 50);
    }
  };

  /* =========================================================
     LIGHTBOX — Ampliar fotos al hacer clic
     ========================================================= */
  function initLightboxFotos() {
    var fotos = document.querySelectorAll('.foto-card img');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    if (!lightbox || !lightboxImg) return;
    fotos.forEach(function(img) {
      img.addEventListener('click', function() {
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
      });
    });
  }

  /* =========================================================
     VIDEOS — Silencio absoluto garantizado, sin excepciones
     - Sin controles nativos: no existe botón de volumen
     - Controles propios: play/pausa, barra y tiempo (sin audio)
     - Interceptores que anulan CUALQUIER intento de sonido
     - Si falta el archivo: mensaje elegante en lugar de reproductor roto
     ========================================================= */
  function silenciarVideo(v) {
    v.muted = true;
    v.volume = 0;
    v.removeAttribute('controls');
    v.setAttribute('disablepictureinpicture', '');
    v.setAttribute('disableremoteplayback', '');
    function bloquear() { v.muted = true; v.volume = 0; }
    v.addEventListener('volumechange', function () {
      if (!v.muted || v.volume > 0) bloquear();
    });
    v.addEventListener('play', bloquear);
    v.addEventListener('playing', bloquear);
    v.addEventListener('loadstart', bloquear);
    v.addEventListener('loadedmetadata', bloquear);
    v.addEventListener('seeked', bloquear);
  }

  function crearControlesVideo(v) {
    // Envolver el video en un marco con controles propios (sin volumen)
    var wrapper = document.createElement('div');
    wrapper.className = 'video-marco';
    v.parentNode.insertBefore(wrapper, v);
    wrapper.appendChild(v);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-play-btn';
    btn.innerHTML = '<span>▶</span>';
    btn.setAttribute('aria-label', 'Reproducir (sin sonido)');

    var aviso = document.createElement('div');
    aviso.className = 'video-aviso-silencio';
    aviso.textContent = '✦ sin sonido ✦';

    var barra = document.createElement('div');
    barra.className = 'video-progreso';
    var relleno = document.createElement('div');
    relleno.className = 'video-progreso-relleno';
    barra.appendChild(relleno);

    var rotulo = document.createElement('div');
    rotulo.className = 'video-tiempo';
    rotulo.textContent = '0:00';

    function fmt(s) {
      s = Math.max(0, Math.floor(s || 0));
      return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    }
    function alternar(ev) {
      ev.stopPropagation();
      v.muted = true; v.volume = 0;
      if (v.paused) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else { v.pause(); }
    }
    btn.addEventListener('click', alternar);
    v.addEventListener('click', alternar);

    barra.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var r = barra.getBoundingClientRect();
      if (v.duration) v.currentTime = (ev.clientX - r.left) / r.width * v.duration;
    });

    v.addEventListener('play', function () {
      btn.innerHTML = '<span>⏸</span>';
      wrapper.classList.add('reproduciendo');
    });
    v.addEventListener('pause', function () {
      btn.innerHTML = '<span>▶</span>';
      wrapper.classList.remove('reproduciendo');
    });
    v.addEventListener('ended', function () {
      btn.innerHTML = '<span>▶</span>';
      wrapper.classList.remove('reproduciendo');
      v.currentTime = 0;
    });
    v.addEventListener('timeupdate', function () {
      if (v.duration) {
        relleno.style.width = (v.currentTime / v.duration * 100) + '%';
        rotulo.textContent = fmt(v.currentTime);
      }
    });

    // Archivo faltante → mensaje elegante (no reproductor roto)
    function mostrarFalta() {
      if (wrapper.querySelector('.video-falta-msg')) return;
      wrapper.classList.add('video-falta');
      var msg = document.createElement('div');
      msg.className = 'video-falta-msg';
      msg.innerHTML = '<span class="video-falta-icono">◈</span>' +
        '<strong>Video pendiente</strong>' +
        '<small>Guarda tu archivo en la carpeta «videos»<br>y pon su nombre en el bloque HTML.</small>';
      wrapper.appendChild(msg);
    }
    v.addEventListener('error', mostrarFalta);
    var src = v.querySelector('source');
    if (src) src.addEventListener('error', mostrarFalta);
    // Si el archivo ya falló ANTES de inicializar (p. ej. 404 temprano),
    // el estado de red lo delata: mostrar el aviso de inmediato
    if (v.error || v.networkState === v.NETWORK_NO_SOURCE) mostrarFalta();

    wrapper.appendChild(aviso);
    wrapper.appendChild(btn);
    wrapper.appendChild(barra);
    wrapper.appendChild(rotulo);
  }

  function initVideosMuted() {
    document.querySelectorAll('video').forEach(function (v) {
      silenciarVideo(v);
      if (v.closest('.video-card')) crearControlesVideo(v);
    });
  }

  /* =========================================================
     SORPRESAS — Vista previa de links (con fallback)
     Sitios como Canva, YouTube, Spotify, Google Docs bloquean
     iframes por CORS. Usamos enlaces con thumbnail/botón bonito.
     ========================================================= */
  function initSorpresas() {
    var sorpresas = document.querySelectorAll('.sorpresa-card');
    var iconos = {
      'Canva': '✶', 'YouTube': '▶', 'Spotify': '♬',
      'Google Docs': '❡', 'TikTok': '♬', 'Instagram': '❂',
      'Pinterest': '✦', 'Otro': '✦'
    };
    sorpresas.forEach(function(card) {
      var link = card.getAttribute('data-link') || '';
      var plataforma = card.getAttribute('data-plataforma') || 'Otro';
      if (!link) return;

      // Envolver el contenido existente en un header
      var emoji = card.querySelector('.sorpresa-emoji');
      var titulo = card.querySelector('h3');
      var desc = card.querySelector('p');
      var header = document.createElement('div');
      header.className = 'sorpresa-header';
      if (emoji) header.appendChild(emoji);
      if (titulo) header.appendChild(titulo);
      if (desc) header.appendChild(desc);
      card.innerHTML = '';
      card.appendChild(header);

      var icono = iconos[plataforma] || '✦';

      // Contenedor de vista previa
      var previewWrap = document.createElement('div');
      previewWrap.className = 'sorpresa-preview-wrap';

      // YouTube: embed real del video — SIEMPRE silenciado, sin excepción
      var ytMatch = link.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      if (ytMatch) {
        var ytIframe = document.createElement('iframe');
        ytIframe.src = 'https://www.youtube.com/embed/' + ytMatch[1] +
          '?mute=1&enablejsapi=1&playsinline=1&rel=0';
        ytIframe.width = '100%';
        ytIframe.height = '200';
        ytIframe.frameBorder = '0';
        ytIframe.allow = 'autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        // Sin allowfullscreen de sonido: nunca se permite audio
        ytIframe.loading = 'lazy';
        ytIframe.className = 'sorpresa-iframe';
        previewWrap.appendChild(ytIframe);
        // Reforzar silencio por API (postMessage) cada 1.5s, sin costo apreciable
        setInterval(function () {
          try {
            ytIframe.contentWindow.postMessage(
              JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
            ytIframe.contentWindow.postMessage(
              JSON.stringify({ event: 'command', func: 'setVolume', args: [0] }), '*');
          } catch (e) { /* el iframe aún no está listo */ }
        }, 1500);
      }
      // Spotify: embed real del track/playlist
      else if (plataforma === 'Spotify') {
        var spMatch = link.match(/spotify\.com\/(track|playlist|album|episode)\/([a-zA-Z0-9]+)/);
        if (spMatch) {
          var spIframe = document.createElement('iframe');
          spIframe.src = 'https://open.spotify.com/embed/' + spMatch[1] + '/' + spMatch[2];
          spIframe.width = '100%';
          spIframe.height = '152';
          spIframe.frameBorder = '0';
          spIframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
          spIframe.loading = 'lazy';
          spIframe.className = 'sorpresa-iframe';
          previewWrap.appendChild(spIframe);
        }
      }

      // Botón grande con icono de la plataforma
      var btnLink = document.createElement('a');
      btnLink.href = link;
      btnLink.target = '_blank';
      btnLink.rel = 'noopener noreferrer';
      btnLink.className = 'sorpresa-boton';
      btnLink.innerHTML = '<span class="sorpresa-boton-icon">' + icono + '</span>' +
                          '<span class="sorpresa-boton-text"><span class="sorpresa-plataforma">' + plataforma + '</span>' +
                          '<span class="sorpresa-accion">⟶ Abrir enlace</span></span>';
      previewWrap.appendChild(btnLink);
      card.appendChild(previewWrap);
    });
  }

  /* =========================================================
     ARRANQUE
     ========================================================= */
  function arranque() {
    crearPetalos();
    initFondoCanvas();
    initLogin();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arranque);
  } else {
    arranque();
  }
})();