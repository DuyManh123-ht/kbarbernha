// Trang vỏ: mở app K Barber (Google Apps Script) toàn màn hình bên trong trang này.
// Nhờ vậy không còn dải "Ứng dụng này do một người dùng Google Apps Script tạo", và có biểu tượng logo tiệm.
(function () {
  var khach = document.documentElement.getAttribute('data-mode') === 'khach';
  var url = String(window.K_APP || '').trim();
  var msg = document.getElementById('msg');
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) {
    msg.innerHTML = 'Chưa có link app.<br><small>Mở file <b>app-link.js</b>, dán link Apps Script (đuôi /exec) rồi lưu.</small>';
    return;
  }
  var q = location.search;
  if (khach && !/[?&]khach=/.test(q)) q = (q ? q + '&' : '?') + 'khach=1';
  var f = document.getElementById('app');
  var shown = false;
  f.onload = function () { shown = true; document.getElementById('load').className = 'hide'; };
  setTimeout(function () { if (!shown) msg.innerHTML = 'Mạng chậm, vẫn đang mở…<br><small><a href="' + url + q + '">Bấm đây nếu chờ quá lâu</a></small>'; }, 12000);
  f.src = url + q;
})();
