(function () {
    'use strict';
    var frame = document.getElementById('frame');
    var buttons = document.querySelectorAll('.demo-bar button');
    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
            frame.src = 'demo/frame.html?page=' + encodeURIComponent(btn.dataset.page);
        });
    });
})();
