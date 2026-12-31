/* پیلی — mascot as pure vector code. Crisp at any size, reusable everywhere.
   Modes: "hello" (wave), "dance" (listening), "sleep" (idle/empty). */
(function () {
  function piliSvg(mode) {
    var m = mode || "hello";
    return '' +
'<svg class="pili pili-' + m + '" viewBox="0 0 240 240" role="img" aria-label="پیلی" xmlns="http://www.w3.org/2000/svg">' +
  '<g class="pili-body">' +
    /* ears */
    '<g class="pili-ear pili-ear-r"><ellipse cx="52" cy="92" rx="34" ry="42" fill="#b8bcc9"/><ellipse cx="56" cy="94" rx="22" ry="30" fill="#f6b8c8"/></g>' +
    '<g class="pili-ear pili-ear-l"><ellipse cx="188" cy="92" rx="34" ry="42" fill="#b8bcc9"/><ellipse cx="184" cy="94" rx="22" ry="30" fill="#f6b8c8"/></g>' +
    /* feet */
    '<ellipse cx="94" cy="222" rx="20" ry="10" fill="#a7abb9"/>' +
    '<ellipse cx="146" cy="222" rx="20" ry="10" fill="#a7abb9"/>' +
    /* jacket + tee */
    '<path d="M74 150 Q120 132 166 150 L172 214 Q120 228 68 214 Z" fill="#14b8a6"/>' +
    '<path d="M102 146 L138 146 L134 216 Q120 220 106 216 Z" fill="#ffffff"/>' +
    /* left arm down */
    '<path d="M76 158 Q58 176 62 196 Q70 202 78 194 Q84 178 86 164 Z" fill="#0d9488"/>' +
    /* waving arm (right side of viewer = pili left) */
    '<g class="pili-arm-wave">' +
      '<path d="M164 158 Q188 140 192 116 Q184 108 174 118 Q162 134 156 150 Z" fill="#0d9488"/>' +
      '<circle cx="190" cy="112" r="11" fill="#b8bcc9"/>' +
    '</g>' +
    /* head */
    '<circle cx="120" cy="92" r="52" fill="#c3c7d4"/>' +
    /* hair tuft */
    '<path d="M104 46 Q112 28 124 40 Q130 26 140 42 Q128 50 116 52 Q106 52 104 46 Z" fill="#2dd4bf"/>' +
    /* cheeks */
    '<circle cx="84" cy="112" r="9" fill="#f6b8c8" opacity="0.85"/>' +
    '<circle cx="156" cy="112" r="9" fill="#f6b8c8" opacity="0.85"/>' +
    /* eyes */
    '<g class="pili-eye"><circle cx="98" cy="92" r="7.5" fill="#23232b"/><circle cx="100.5" cy="89.5" r="2.6" fill="#fff"/></g>' +
    '<g class="pili-eye"><circle cx="142" cy="92" r="7.5" fill="#23232b"/><circle cx="144.5" cy="89.5" r="2.6" fill="#fff"/></g>' +
    /* trunk */
    '<g class="pili-trunk"><path d="M112 104 Q120 128 112 142 Q106 152 116 154 Q128 152 128 140 Q128 122 128 104 Z" fill="#b8bcc9"/></g>' +
    /* headphones around neck */
    '<path d="M92 138 Q120 162 148 138" fill="none" stroke="#23232b" stroke-width="7" stroke-linecap="round"/>' +
    '<rect x="82" y="128" width="16" height="24" rx="7" fill="#23232b"/>' +
    '<rect x="142" y="128" width="16" height="24" rx="7" fill="#23232b"/>' +
    /* walkman + cable */
    '<path d="M150 150 Q162 172 152 190" fill="none" stroke="#23232b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="140" y="188" width="26" height="32" rx="5" fill="#2dd4bf"/>' +
    '<circle cx="153" cy="200" r="6" fill="#0d9488"/>' +
    '<rect x="146" y="210" width="14" height="4" rx="2" fill="#0d9488"/>' +
    /* sleep zzz */
    '<text class="pili-zzz" x="182" y="52" font-size="26" font-weight="700" fill="#2dd4bf">Z</text>' +
    '<text class="pili-zzz pili-zzz2" x="200" y="34" font-size="18" font-weight="700" fill="#2dd4bf">Z</text>' +
  '</g>' +
'</svg>';
  }
  window.piliSvg = piliSvg;
})();
