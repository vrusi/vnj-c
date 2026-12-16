/* Spoločné menu pre všetky stránky zbierky VNJ C. Vloží sa na začiatok <body>. */
(function () {
  var links = [
    ['index.html', 'Domov'],
    ['otazky.html', 'Otázky'],
    ['postup.html', 'Postup príkladu'],
    ['trojuholnik.html', 'Trojuholník']
  ];
  var cur = location.pathname.split('/').pop() || 'index.html';
  var st = document.createElement('style');
  st.textContent =
    '.hn{display:flex;gap:2px;overflow-x:auto;padding:0 8px;background:#0b2233;scrollbar-width:none;position:relative;z-index:10}' +
    '.hn::-webkit-scrollbar{display:none}' +
    '.hn a{flex:none;display:flex;align-items:center;min-height:44px;padding:0 12px;color:#c8d8e4;text-decoration:none;' +
    'font:600 .92rem/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;border-bottom:3px solid transparent;white-space:nowrap}' +
    '.hn a:hover{color:#fff}' +
    '.hn a[aria-current=page]{color:#fff;border-bottom-color:#6aa8e0}' +
    '.hn a:focus-visible{outline:3px solid #6aa8e0;outline-offset:-3px}' +
    '.hn .sp{flex:1}';
  document.head.appendChild(st);
  var nav = document.createElement('nav');
  nav.className = 'hn';
  nav.setAttribute('aria-label', 'Hlavná navigácia');
  links.forEach(function (l) {
    var a = document.createElement('a');
    a.href = l[0];
    a.textContent = l[1];
    if (l[0] === cur) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  var sp = document.createElement('span');
  sp.className = 'sp';
  nav.appendChild(sp);
  var s = document.createElement('a');
  s.href = 'index.html#hladat';
  s.textContent = 'Hľadať';
  s.setAttribute('aria-label', 'Hľadať v celej zbierke');
  nav.appendChild(s);
  document.body.insertBefore(nav, document.body.firstChild);
})();
