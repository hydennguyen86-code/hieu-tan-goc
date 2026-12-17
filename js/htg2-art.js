/* Hiểu Tận Gốc 2.0 · tranh tạm cho màn "Hôm nay" (lớp 3: vườn rau; lớp 7: đạp xe), vẽ theo Mau-HTG-2/index.html.
 * Decorative only: shown with aria-hidden, words never sit on it. Swap for the Banana pictures later without touching js/htg2-home.js:
 * KL.htg2Art(grade) returns the inner SVG markup for a 550 × 330 viewBox.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.htg2Art = function (grade) {
    var tree = function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path stroke="#694535" stroke-width="8" d="M0 0v-55"/><ellipse cy="-60" rx="32" ry="48" fill="#247560"/><ellipse cx="-8" cy="-72" rx="23" ry="34" fill="#56a967"/><circle cx="-10" cy="-65" r="6" fill="#ffb44d"/><circle cx="12" cy="-44" r="6" fill="#ffc654"/></g>';
    };
    var g3 = grade <= 5, s = '<circle cx="355" cy="80" r="53" fill="#ffbf4b"/><path d="M100 92q0-19 25-17q12-41 49-8q24-2 25 25M405 52q8-21 24-14q19-37 45-4q24-4 28 18" fill="#fff"/>' +
      '<path d="M39 225Q220 22 370 170Q500 75 550 107V330H0Z" fill="' + (g3 ? '#a8ce7c' : '#79b9ba') + '"/><path d="M0 330Q186 126 329 200Q430 135 550 168V330" fill="' + (g3 ? '#639c54' : '#4799ba') + '"/>';
    if (g3) {
      s += tree(468, 205, 1.44) + tree(134, 232, 0.86) + '<path d="M98 272L269 181L490 242L308 326Z" fill="#ffda8c"/><path d="M125 269L270 194L456 244L306 311Z" fill="#905538"/>';
      for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) {
        s += '<g transform="translate(' + (182 + 45 * i + 42 * j) + ' ' + (260 - 23 * i + 10 * j) + ')"><ellipse rx="18" ry="6" fill="#653c2e"/><path d="M0 0Q-27-4-17-22Q0-24 0 0Q4-28 19-21Q20-4 0 0" fill="#b7df58"/><circle cy="-7" r="9" fill="#ff7740"/></g>';
      }
      s += '<g fill="none" stroke="#fff2ce" stroke-width="7"><path d="M100 278v-48m390 20v-48m-182 127v-47M100 247l208 51 182-78"/></g>';
    } else {
      s += '<path d="M0 330Q190 190 550 239V330" fill="#16586b"/><path d="M140 330Q310 237 550 270" stroke="#ffd99c" stroke-width="44" fill="none"/>' +
        '<g transform="translate(335 225) rotate(-6)" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"><g stroke="#163d54"><circle cx="-64" r="43"/><circle cx="64" r="43"/><path d="M64 0L36-82h-14M-37-56h-24"/></g><path stroke="#ff7549" d="M-64 0L-42-50L0 0H-64L44-51H-42"/><path stroke="#143d5d" stroke-width="16" d="M-41-68L-56-37L-34-8M-41-68L0-42L-8-5"/><path stroke="#ff7148" stroke-width="31" d="M-41-73L-16-118"/><path stroke="#93513c" stroke-width="12" d="M-15-113L1-85L29-82"/><circle cx="-10" cy="-145" r="21" fill="#b66449" stroke="none"/><path d="M-34-144Q-31-184 3-166L16-148Z" fill="#ffd058" stroke="#173e56"/></g>';
    }
    return s;
  };
})(typeof window !== 'undefined' ? window : globalThis);
