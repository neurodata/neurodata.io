// neurodata.io: small progressive enhancements. Every page works without this file.
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var toggle = header.querySelector('.nav-toggle');
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    header.querySelectorAll('.nav-item > button').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.parentNode, open = !item.classList.contains('open');
        header.querySelectorAll('.nav-item.open').forEach(function (o) {
          o.classList.remove('open'); o.firstElementChild.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('open', open);
        b.setAttribute('aria-expanded', open);
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item')) header.querySelectorAll('.nav-item.open').forEach(function (o) {
        o.classList.remove('open'); o.firstElementChild.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') header.querySelectorAll('.nav-item.open').forEach(function (o) { o.classList.remove('open'); });
    });
  }

  // "Learn more" toggles on page heads
  document.querySelectorAll('a.button.expand').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var box = a.closest('.header, .ds-hero, .copy') || document;
      box.querySelectorAll('p.hidden').forEach(function (p) { p.classList.toggle('active'); });
    });
  });

  // collapsible tool entries
  document.querySelectorAll('.collapsible').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('active');
      var c = btn.nextElementSibling;
      c.style.maxHeight = c.style.maxHeight ? null : c.scrollHeight + 'px';
    });
  });

  // section <select> navigation (narrow screens)
  document.querySelectorAll('.doc-nav select').forEach(function (s) {
    s.addEventListener('change', function () { if (s.value && s.selectedIndex > 0) window.location.href = s.value; });
  });
})();

// Used by the copy buttons in partials/cutout_example.html
function copyCodeBlock(id) {
  var text = document.getElementById(id).textContent;
  var btn = document.querySelector('[data-copy="' + id + '"]');
  function done() { if (btn) { btn.classList.add('copied'); setTimeout(function () { btn.classList.remove('copied'); }, 1500); } }
  if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done); return; }
  var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed';
  document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); done();
}
