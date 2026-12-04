// Minimal lightbox for gallery and single images (replaces Weebly's fancybox).
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('a[rel^="lightbox"]'));
  if (!links.length) return;
  var groups = {};
  links.forEach(function (a) {
    var key = a.getAttribute('rel');
    (groups[key] = groups[key] || []).push(a);
    a.addEventListener('click', function (e) {
      e.preventDefault();
      open(groups[key], groups[key].indexOf(a));
    });
  });
  var overlay, img, count, current, group;
  function open(g, i) {
    group = g; current = i;
    overlay = document.createElement('div');
    overlay.id = 'lightbox-overlay';
    overlay.innerHTML = '<img alt=""><button id="lightbox-close" aria-label="Close">&times;</button>' +
      '<button id="lightbox-prev" aria-label="Previous">&#8249;</button>' +
      '<button id="lightbox-next" aria-label="Next">&#8250;</button>' +
      '<div id="lightbox-count"></div>';
    document.body.appendChild(overlay);
    img = overlay.querySelector('img');
    count = overlay.querySelector('#lightbox-count');
    overlay.querySelector('#lightbox-close').addEventListener('click', close);
    overlay.querySelector('#lightbox-prev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    overlay.querySelector('#lightbox-next').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', keys);
    show();
  }
  function show() {
    img.src = group[current].getAttribute('href');
    count.textContent = (current + 1) + ' / ' + group.length;
    var multi = group.length > 1;
    overlay.querySelector('#lightbox-prev').style.display = multi ? '' : 'none';
    overlay.querySelector('#lightbox-next').style.display = multi ? '' : 'none';
  }
  function step(d) { current = (current + d + group.length) % group.length; show(); }
  function keys(e) {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  }
  function close() {
    document.removeEventListener('keydown', keys);
    if (overlay) overlay.remove();
    overlay = null;
  }
})();
