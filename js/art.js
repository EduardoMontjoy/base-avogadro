// Arte decorativo: scene(id, reacción), ada(pose), baseMap(estados, opciones),
// panorama(restaurados, opciones), molecule(fórmula), restore(índice), icon(nombre).
window.Art = (function () {
  'use strict';
  var ink = '#40352f', metal = '#e8e2d8';
  function svg(cls, box, body, extra) {
    return '<svg class="' + cls + '" viewBox="' + box + '" aria-hidden="true" ' + (extra || '') + '>' + body + '</svg>';
  }
  // Paisaje marciano en capas.
  function landscape(w, h, night) {
    var stars = night ? '<g class="stars" fill="#f4e8d4"><circle cx="110" cy="30" r="2"/><circle cx="310" cy="52" r="1.5"/><circle cx="620" cy="22" r="2"/><circle cx="850" cy="45" r="1.5"/><circle cx="1050" cy="28" r="2"/></g>' : '';
    return '<g transform="scale(' + w / 1200 + ' ' + h / 360 + ')"><rect width="1200" height="360" fill="' + (night ? '#343947' : '#e9c7a8') + '"/>' + stars + '<circle cx="1000" cy="65" r="25" fill="' + (night ? '#d8c9b0' : '#f2b544') + '"/><path fill="#c98b6c" d="M0 210L70 185 100 165 125 168 150 140 185 146 225 121 260 145 300 153 340 125 370 135 405 107 443 115 470 143 505 135 550 157 585 135 610 142 650 118 690 129 720 150 760 137 800 154 840 132 880 140 920 120 955 132 990 150 1030 135 1060 145 1100 130 1140 154 1200 140V360H0Z"/><path fill="#b76240" d="M0 245L45 220 85 224 112 207 145 213 180 194 220 207 255 201 290 222 325 195 360 200 400 185 430 202 470 193 510 218 560 201 600 210 650 190 700 206 745 198 790 219 830 201 870 209 910 192 950 205 1000 194 1040 215 1080 197 1120 204 1160 190 1200 208V360H0Z"/><path fill="#9a4528" d="M0 273Q160 240 300 265T600 260T900 267T1200 250V360H0Z"/><path fill="#6e2f1c" d="M0 319Q180 293 350 317T700 310T1200 305V360H0Z"/><g fill="#d18a62" opacity=".45"><path d="M70 231h180l-25 4H45zM735 230h205l-35 4H710z"/></g><g fill="#8c3c24"><path d="M55 334l12-12 22 2 8 10zM1060 331l12-10 24 3 9 8z"/><ellipse cx="260" cy="340" rx="30" ry="5"/><ellipse cx="850" cy="335" rx="35" ry="5"/></g><g fill="#c4643a"><ellipse cx="260" cy="338" rx="23" ry="3"/><ellipse cx="850" cy="333" rx="27" ry="3"/></g></g>';
  }
  function windows() {
    return '<g class="windows"><rect class="window" x="35" y="56" width="12" height="10"/><rect class="window" x="53" y="56" width="12" height="10" style="animation-delay:.2s"/><rect class="window" x="71" y="56" width="12" height="10" style="animation-delay:.4s"/></g>';
  }
  // Cinco instalaciones, compartidas por todas las vistas.
  function building(i) {
    var shapes = [
      '<path d="M8 47l10-14h88l10 14v49H8z"/><path d="M12 47h100M25 33v14M95 33v14"/><rect x="14" y="68" width="16" height="24"/><path d="M14 68l16 24M30 68L14 92"/><g fill="#b6aea2"><rect x="85" y="57" width="13" height="32" rx="6"/><rect x="100" y="57" width="13" height="32" rx="6"/></g><circle cx="91" cy="65" r="3" fill="#f2b544"/><path class="gauge" d="M91 65l2-2"/><g class="molecules-fly" fill="#d2452f"><circle cx="2" cy="60" r="3"/><circle cx="-6" cy="54" r="2"/></g>',
      '<path d="M26 96V34l10-15h49l10 15v62z"/><path d="M39 20V3h12v17M26 39h69M31 80h60"/><path d="M17 92V55h12M94 48h14v34h8" fill="none" stroke-width="5"/><circle cx="109" cy="61" r="5" fill="#8a8178"/><g transform="translate(63 39)"><g class="gear"><circle r="10" fill="#8a8178"/><path d="M-14 0h28M0-14v28M-10-10l20 20M10-10l-20 20" stroke-width="3"/><circle r="3" fill="#40352f"/></g></g><g class="bubbles" fill="#f2b544"><circle cx="44" cy="75" r="2"/><circle cx="52" cy="70" r="2"/></g>',
      '<path d="M10 96V66a50 50 0 0 1 100 0v30z"/><path d="M10 66h100M60 16v50M25 32l35 34 35-34M32 23l12 43M88 23L76 66" fill="none"/><path d="M50 96V76a10 10 0 0 1 20 0v20z" fill="#8a8178"/><circle cx="65" cy="84" r="2" fill="#f2b544"/><g transform="translate(28 80)"><g class="fan"><circle r="9" fill="#8a8178"/><path d="M0-8L3-2 8 0 2 3 0 8-3 2-8 0-2-3z" fill="#e8e2d8"/></g></g>',
      '<rect x="13" y="22" width="39" height="74" rx="17"/><rect x="67" y="15" width="39" height="81" rx="17"/><path d="M13 40h39M67 35h39M13 82h39M67 82h39"/><rect x="27" y="38" width="10" height="41" rx="4" fill="#526a70"/><rect x="81" y="32" width="10" height="47" rx="4" fill="#526a70"/><path class="water" d="M28 70q4-4 8 0v8h-8zM82 68q4-4 8 0v10h-8z" fill="#4f8fb5" stroke="none"/><path d="M50 85h20M106 75h12v15" fill="none" stroke-width="5"/><circle cx="60" cy="85" r="8" fill="#8a8178"/><path d="M56 85h8M60 81v8"/>',
      '<path d="M8 96V40l18-18h72l16 18v56z"/><path d="M8 40h106M26 22v18M98 22v18"/><path d="M20 96V65q0-12 13-12t13 12v31z" fill="#40352f"/><path class="furnace" d="M25 94V69q0-8 8-8t8 8v25z" fill="#9a4528"/><path d="M70 95V70h32v25zM73 75h26M73 80h26" fill="#8a8178"/><path d="M60 22V7h38v8H75v7M96 15v12" fill="none" stroke-width="4"/><path d="M91 27q5 9 10 0" fill="none"/><rect class="ingot" x="77" y="43" width="12" height="6" fill="#f2b544"/><path class="spark" d="M49 63l4-5 1 5 5 2-5 2-1 5-2-5-4-2z" fill="#f2b544" stroke="none"/>'
    ];
    return '<g class="building" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round" fill="' + metal + '"><ellipse cx="62" cy="100" rx="64" ry="6" fill="#572a1e" stroke="none"/>' + shapes[i] + windows() + '<path d="M108 40V12h7" fill="none"/><circle class="beacon" cx="115" cy="12" r="4" fill="#bd4630"/><path class="flag" d="M108 24V8h-16l4 5-4 5h16" fill="#f2b544"/></g>';
  }
  function roverGroup() {
    var wheels = [8, 25, 42].map(function (x) { return '<g transform="translate(' + x + ' 19)"><g class="wheel"><circle r="6" fill="#40352f"/><path d="M-4 0h8M0-4v8" stroke="#b6aea2"/></g></g>'; }).join('');
    return '<g class="rover-body"><g transform="translate(3 -4)" opacity=".7">' + wheels + '</g><path d="M3 8h43l5 9H0z" fill="#e8e2d8" stroke="#40352f" stroke-width="2"/><path d="M15 8V1h30l-4 7z" fill="#4f7180" stroke="#40352f"/><path d="M24 1v7M34 1v7M39 8V-10h10v7H39" fill="none" stroke="#40352f" stroke-width="2"/><circle cx="46" cy="-7" r="2" fill="#f2b544"/>' + wheels + '</g>';
  }
  function scene(id, reaction) {
    var i = Math.max(0, Math.min(4, (parseInt(String(id).slice(1), 10) || 1) - 1));
    return svg('scene scene-' + id + ' is-' + (reaction || ''), '0 0 800 220', landscape(800, 220, false) + '<g transform="translate(320 35) scale(1.65)">' + building(i) + '</g>', 'preserveAspectRatio="xMidYMid slice"');
  }
  function baseMap(states, opts) {
    states = states || []; opts = opts || {};
    var index = states.indexOf('available');
    if (index < 0) index = Math.max(0, states.lastIndexOf('restored'));
    var buildings = [0,1,2,3,4].map(function (i) { return '<g class="map-building is-' + (states[i] || 'off') + '" data-building="' + i + '" transform="translate(' + (55 + i * 185) + ' 137)">' + building(i) + '</g>'; }).join('');
    return svg('base-map-art', '0 0 1000 300', landscape(1000, 300, opts.night) + buildings + '<g class="rover" style="--rover-x: ' + (75 + index * 185) + 'px" transform="translate(' + (75 + index * 185) + ' 258)">' + roverGroup() + '</g>');
  }
  function panorama(count, opts) {
    opts = opts || {};
    var b = [0,1,2,3,4].map(function(i) { return '<g class="map-building is-' + (opts.night || i < count ? 'restored' : 'off') + '" transform="translate(' + (240 + i * 145) + ' 170)">' + building(i) + '</g>'; }).join('');
    return svg('panorama', '0 0 1200 360', landscape(1200, 360, opts.night) + b + '<g class="rover panorama-rover" transform="translate(125 300)">' + roverGroup() + '</g>');
  }
  function restore(i) {
    i = Math.max(0, Math.min(4, Number(i) || 0));
    return svg('restore-seq', '0 0 400 240', landscape(400, 240, false) + '<g class="map-building is-restored" transform="translate(105 30) scale(1.6)">' + building(i) + '</g>');
  }
  // Ada y sus gestos.
  function ada(pose) {
    pose = pose || 'neutral';
    var arm = pose === 'celebrate' ? '<path d="M85 105q18-10 20-36l10 3q0 35-20 48z"/>' : pose === 'thinking' ? '<path d="M88 126q19-8 4-38l-9 5 4 16-13 4z"/>' : '<path d="M88 108q14 5 17 30H88z"/>';
    return svg('ada ada-' + pose, '0 0 120 140', '<g stroke="#40352f" stroke-width="3" stroke-linejoin="round" fill="#e8e2d8">' + arm + '<path d="M15 140q2-39 28-42h34q26 3 28 42z"/><path d="M39 102l8 13h26l9-13" fill="#8a8178"/><rect x="22" y="120" width="15" height="12" rx="2" fill="#a53e19"/><circle cx="60" cy="53" r="43"/><circle cx="60" cy="53" r="33" fill="#71858a"/><path d="M36 40q7-18 24-19l-9 12z" fill="#b9c8c5" stroke="none"/><path d="M43 55q0-22 17-22t17 22v10q-3 17-17 17T43 65z" fill="#c88f70"/><path d="M43 48q2-18 17-18 13 0 18 16-10-2-16-8-7 8-19 10z" fill="#40352f"/><path d="M50 57h3m14 0h3M53 70q7 ' + (pose === 'talking' ? '6' : '4') + ' 14 0" fill="none" stroke-width="2"/></g>');
  }
  // Geometrías moleculares y colores CPK.
  function molecule(formula) {
    var colors = {H:'#f4f1ea',C:'#3b3633',O:'#d2452f',N:'#3f6fb5',Na:'#8e5bb5',Cl:'#3f9a5a',Fe:'#b5652b',Li:'#b07acc'};
    var layouts = {H2O:[['O',20,14],['H',9,22],['H',31,22]],H2:[['H',13,14],['H',27,14]],O2:[['O',13,14],['O',27,14]],CO2:[['O',8,14],['C',20,14],['O',32,14]],CH4:[['C',20,14],['H',20,4],['H',20,24],['H',8,14],['H',32,14]],NaClO3:[['Cl',20,14],['Na',5,14],['O',20,3],['O',32,9],['O',31,21]],NaCl:[['Na',13,14],['Cl',27,14]],Fe2O3:[['Fe',12,10],['Fe',28,10],['O',5,22],['O',20,22],['O',35,22]],CO:[['C',13,14],['O',27,14]],Fe:[['Fe',20,14]]};
    var atoms = layouts[formula];
    if (!atoms) { atoms = []; try { var counts = window.chem.parse(formula); Object.keys(counts).forEach(function (a) { for (var n = 0; n < counts[a]; n++) atoms.push([a, 7 + atoms.length * 12, 14]); }); } catch (e) { atoms = [['H', 10, 14]]; } }
    var width = Math.max(40, atoms.length * 12 + 5);
    var circles = atoms.map(function(a) { return '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="6" fill="' + (colors[a[0]] || '#8a8178') + '" stroke="#40352f" stroke-width=".8"/><text x="' + a[1] + '" y="' + (a[2] + 2) + '" text-anchor="middle" font-size="5" font-family="sans-serif" fill="' + (a[0] === 'H' ? '#40352f' : '#fff') + '">' + a[0] + '</text>'; }).join('');
    return svg('molecule', '0 0 ' + width + ' 28', circles, 'height="28"');
  }
  function icon(name) {
    var paths = {'sound-on':'M3 7h3l4-3v10l-4-3H3z M13 6q4 3 0 6 M15 3q6 6 0 12', 'sound-off':'M3 7h3l4-3v10l-4-3H3z M13 7l4 4m0-4l-4 4', oxygen:'M9 2C7 5 4 8 4 11a5 5 0 0 0 10 0c0-3-3-6-5-9z', streak:'M9 2q1 4-2 6-2-2-1-3-5 4-3 8a6 6 0 0 0 12-2q0-4-3-6 0 4-3 4 2-4 0-7z', check:'M3 9l4 4 8-8', x:'M4 4l10 10M14 4L4 14', hint:'M6 13h6M7 16h4M9 2a5 5 0 0 0-3 9v1h6v-1A5 5 0 0 0 9 2z'};
    return svg('icon', '0 0 18 18', '<path d="' + (paths[name] || '') + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>', 'width="18" height="18"');
  }
  return {scene:scene, ada:ada, baseMap:baseMap, panorama:panorama, molecule:molecule, restore:restore, icon:icon};
})();

