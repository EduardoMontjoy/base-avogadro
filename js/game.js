(function () {
  "use strict";
  var G = window.GAME,
    stages = G.stages,
    app = document.getElementById("app"),
    modal = document.getElementById("modal-root"),
    key = "base-avogadro-v1",
    state,
    screen = "home",
    current = {},
    focusReturn;
  function fresh() {
    return {
      module: 0,
      challenge: 0,
      results: {},
      orders: {},
      seed: Math.floor(Math.random() * 2147483647) || 1,
    };
  }
  try {
    state = JSON.parse(localStorage.getItem(key)) || fresh();
  } catch (_) {
    state = fresh();
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (_) {}
  }
  function rich(s) {
    return String(s == null ? "" : s).replace(/\{([^}]+)\}/g, function (_, f) {
      return chem.render(f);
    });
  }
  function fmt(n) {
    return Number(n).toLocaleString("es-ES", { maximumFractionDigits: 3 });
  }
  function total() {
    return Object.values(state.results).reduce(function (a, r) {
      return a + r.points;
    }, 0);
  }
  function max() {
    return stages.reduce(function (a, m) {
      return (
        a +
        m.challenges.reduce(function (b, c) {
          return b + G.scoring.points[c.difficulty];
        }, 0)
      );
    }, 0);
  }
  function moduleScore(m) {
    return m.challenges.reduce(function (a, c) {
      return a + (state.results[c.id] ? state.results[c.id].points : 0);
    }, 0);
  }
  function completed(m) {
    return m.challenges.every(function (c) {
      return !!state.results[c.id];
    });
  }
  function shuffle(id, count, avoid) {
    if (!state.orders[id]) {
      var arr = Array.from({ length: count }, function (_, i) {
        return i;
      });
      for (var i = count - 1; i > 0; i--) {
        state.seed = (state.seed * 16807) % 2147483647;
        var j = state.seed % (i + 1),
          v = arr[i];
        arr[i] = arr[j];
        arr[j] = v;
      }
      if (
        avoid &&
        arr.every(function (v, i) {
          return v === i;
        }) &&
        count > 1
      ) {
        var t = arr[0];
        arr[0] = arr[1];
        arr[1] = t;
      }
      state.orders[id] = arr;
      save();
    }
    return state.orders[id].slice();
  }
  function map() {
    return (
      '<svg class="base-map" viewBox="0 0 680 190" role="img" aria-label="Esquema de los cinco módulos de la base"><path d="M90 84H590" class="map-line"/>' +
      stages
        .map(function (m, i) {
          var x = 34 + i * 130,
            done = completed(m);
          return (
            '<g class="' +
            (done ? "restored" : "") +
            '"><rect x="' +
            x +
            '" y="48" width="112" height="72" rx="4"/><path d="M' +
            (x + 12) +
            " 70h88M" +
            (x + 12) +
            ' 96h88"/><circle cx="' +
            (x + 16) +
            '" cy="59" r="3"/><text x="' +
            (x + 56) +
            '" y="86" text-anchor="middle">0' +
            (i + 1) +
            '</text><text x="' +
            (x + 56) +
            '" y="146" text-anchor="middle">' +
            m.system +
            '</text><text x="' +
            (x + 56) +
            '" y="164" text-anchor="middle" class="map-status">' +
            (done ? "Restaurado" : "Fuera de servicio") +
            "</text></g>"
          );
        })
        .join("") +
      "</svg>"
    );
  }
  var lastView = null;
  function shell(label, title, body) {
    var view = screen + ":" + state.module + ":" + state.challenge,
      same = view === lastView,
      y = window.scrollY,
      ae = document.activeElement,
      sel = null;
    if (same && ae && ae.dataset && ae.dataset.action)
      sel =
        '[data-action="' + ae.dataset.action + '"]' +
        (ae.dataset.index != null ? '[data-index="' + ae.dataset.index + '"]' : "");
    if (same && ae && ae.id === "answer") sel = "#answer";
    app.innerHTML =
      '<div class="page"><div class="eyebrow">' +
      label +
      "</div><h1>" +
      title +
      "</h1>" +
      body +
      "</div>";
    lastView = view;
    if (same) {
      window.scrollTo(0, y);
      var target = sel && app.querySelector(sel);
      var nextBtn = app.querySelector('[data-action="next"]');
      if (nextBtn && (!target || target.disabled || !target.offsetParent)) target = nextBtn;
      if (target && !target.disabled) target.focus({ preventScroll: true });
      var fb = app.querySelector(".feedback");
      if (fb && fb.children.length && (sel === '[data-action="check"]' || sel === "#answer"))
        fb.scrollIntoView({ block: "nearest" });
    } else {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
  }
  var LEVEL = { basico: "Básico", intermedio: "Intermedio", avanzado: "Avanzado" };
  function sci(n) {
    var parts = n.toExponential(2).split("e");
    return parts[0].replace(".", ",") + " × 10<sup>" + Number(parts[1]) + "</sup>";
  }
  function button(label, action, extra) {
    return (
      "<button " +
      (extra || "") +
      ' data-action="' +
      action +
      '">' +
      label +
      "</button>"
    );
  }
  function home() {
    screen = "home";
    var has =
      Object.keys(state.results).length || state.challenge || state.module;
    shell(
      "Cuaderno de misión · Marte",
      G.title,
      '<div class="intro-grid"><div><p class="lead">' +
        rich(G.subtitle) +
        "</p><p>" +
        rich(G.story) +
        '</p><div class="actions">' +
        button(
          has ? "Continuar misión" : "Empezar misión",
          "map",
          'class="primary"',
        ) +
        '<button data-go="instructions">Instrucciones</button><button data-go="foundations">Fundamentos</button></div>' +
        (has
          ? '<p class="meta">Puntaje actual: ' +
            fmt(total()) +
            ' puntos</p><button class="text-button" data-action="reset-ask">Reiniciar</button><div id="reset-confirm"></div>'
          : "") +
        '</div><div class="mission-note"><span>Registro 01</span><strong>Restaurar la base</strong><p>Cinco sistemas. Una misión de química.</p><span>' +
        rich(G.duration) +
        '</span></div></div><section class="map-section"><div class="section-heading"><div><span class="eyebrow">Estado de la base</span><h2>Los sistemas de la misión</h2></div><span class="meta">' +
        stages.filter(completed).length +
        ' / 5 restaurados</span></div><div class="map-scroll">' +
        map() +
        "</div></section>",
    );
  }
  function instructions() {
    screen = "instructions";
    var descriptions = {
      mcq: "Elige una opción.",
      numeric: "Escribe el resultado y revisa la unidad.",
      match: "Toca un término y luego su definición.",
      order: "Mueve los pasos con los botones subir y bajar.",
      balance: "Ajusta los coeficientes y observa los átomos.",
      problem: "La misión final: un caso real en cuatro pasos encadenados (balanceo, limitante, masa teórica y rendimiento).",
    };
    shell(
      "Guía de misión",
      "Instrucciones",
      '<div class="prose"><h2>Cómo jugar</h2><ol>' +
        G.rules
          .map(function (x) {
            return "<li>" + rich(x) + "</li>";
          })
          .join("") +
        "</ol><h2>Actividades</h2><dl>" +
        Object.keys(G.activityTypes)
          .map(function (k) {
            return (
              "<dt>" +
              G.activityTypes[k] +
              "</dt><dd>" +
              descriptions[k] +
              "</dd>"
            );
          })
          .join("") +
        "</dl><h2>Puntaje</h2><table><tr><th>Dificultad</th><th>Puntos</th></tr><tr><td>Básico</td><td>100</td></tr><tr><td>Intermedio</td><td>150</td></tr><tr><td>Avanzado</td><td>200</td></tr></table><p>Intentos: 100 %, 50 % y 25 %. La pista descuenta el 25 % del puntaje obtenido.</p><p>Duración: " +
        rich(G.duration) +
        "</p>" +
        button("Volver al inicio", "home") +
        "</div>",
    );
  }
  function foundations() {
    screen = "foundations";
    shell(
      "Referencia",
      "Fundamentos",
      '<div class="prose"><h2>Ficha técnica</h2><dl><dt>Nombre</dt><dd>' +
        G.title +
        "</dd><dt>Tema</dt><dd>" +
        rich(G.topic) +
        "</dd><dt>Público</dt><dd>" +
        rich(G.audience) +
        "</dd><dt>Duración</dt><dd>" +
        rich(G.duration) +
        "</dd><dt>Curso</dt><dd>" +
        rich(G.course) +
        "</dd><dt>Integrantes</dt><dd>" +
        G.team.join(", ") +
        "</dd><dt>Objetivo</dt><dd>Aprender a resolver problemas de estequiometría, desde el mol hasta el rendimiento porcentual, aplicando cada concepto en un escenario de supervivencia.</dd></dl><h2>Fundamentación</h2>" +
        G.foundation
          .map(function (x) {
            return "<h3>" + rich(x.title) + "</h3><p>" + rich(x.text) + "</p>";
          })
          .join("") +
        "<h2>Bibliografía</h2><ul>" +
        G.bibliography
          .map(function (x) {
            return "<li>" + rich(x) + "</li>";
          })
          .join("") +
        "</ul>" +
        button("Volver", "back") +
        "</div>",
    );
  }
  function selector() {
    screen = "map";
    shell(
      "Control de sistemas",
      "Mapa de la base",
      '<div class="map-scroll">' +
        map() +
        '</div><div class="module-list">' +
        stages
          .map(function (m, i) {
            var done = completed(m),
              available = i === 0 || completed(stages[i - 1]);
            return (
              '<div class="module-row"><span class="module-number">0' +
              (i + 1) +
              "</span><div><h2>" +
              rich(m.system) +
              "</h2><p>" +
              rich(m.short) +
              '</p></div><div class="module-state"><span>' +
              (done ? "Completado" : available ? "Disponible" : "Bloqueado") +
              "</span><span>" +
              fmt(moduleScore(m)) +
              " puntos</span></div>" +
              (available && !done
                ? '<button data-action="select" data-index="' +
                  i +
                  '">Abrir</button>'
                : "") +
              "</div>"
            );
          })
          .join("") +
        '</div><div class="actions">' +
        button("Inicio", "home") +
        (stages.every(completed)
          ? button("Ver resultado final", "final", 'class="primary"')
          : "") +
        "</div>",
    );
  }
  function briefingContent(m) {
    var b = m.briefing;
    return (
      '<p class="lead">' +
      rich(b.intro) +
      "</p><h3>Conceptos clave</h3><ul>" +
      b.concepts
        .map(function (x) {
          return "<li>" + rich(x) + "</li>";
        })
        .join("") +
      '</ul><div class="example"><span class="eyebrow">Bitácora de cálculo</span><h3>' +
      rich(b.example.title) +
      "</h3><p>" +
      rich(b.example.problem) +
      "</p><ol>" +
      b.example.steps
        .map(function (x) {
          return "<li>" + rich(x) + "</li>";
        })
        .join("") +
      "</ol></div>"
    );
  }
  function briefing() {
    screen = "briefing";
    var m = stages[state.module];
    shell(
      "Preparación · " + m.system,
      m.name,
      '<div class="prose">' +
        briefingContent(m) +
        '<div class="actions">' +
        button("Empezar desafíos", "start", 'class="primary"') +
        button("Volver al mapa", "map") +
        "</div></div>",
    );
  }
  function openDialog(title, body) {
    focusReturn = document.activeElement;
    modal.innerHTML =
      '<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title">' +
      title +
      '</h2><button data-action="close" aria-label="Cerrar">Cerrar</button></div>' +
      body +
      "</section></div>";
    modal.querySelector("button").focus();
  }
  function closeDialog() {
    modal.innerHTML = "";
    if (focusReturn) focusReturn.focus();
  }
  function masses() {
    openDialog(
      "Masas atómicas",
      "<p>Valores en g/mol</p><table><thead><tr><th>Símbolo</th><th>Elemento</th><th>Masa</th></tr></thead><tbody>" +
        G.atomicMasses
          .map(function (x) {
            return (
              '<tr><td class="mono">' +
              x.s +
              "</td><td>" +
              x.name +
              '</td><td class="mono">' +
              fmt(x.m) +
              "</td></tr>"
            );
          })
          .join("") +
        '</tbody></table><p>Constante de Avogadro: <span class="mono">' +
        rich(G.avogadro) +
        "</span></p>",
    );
  }
  function initChallenge() {
    var c = stages[state.module].challenges[state.challenge];
    current = {
      attempts: 0,
      hint: false,
      wrong: [],
      selected: null,
      pairs: {},
      left: null,
      order:
        c.type === "order"
          ? shuffle(c.id + "-order", c.steps.length, true)
          : [],
      coeff:
        c.type === "balance"
          ? c.answer.map(function () {
              return 1;
            })
          : [],
      feedback: "",
      marks: [],
      resolved: false,
    };
    challenge();
  }
  function counts(c) {
    var left = {},
      right = {};
    c.reactants.concat(c.products).forEach(function (f, i) {
      var target = i < c.reactants.length ? left : right,
        atoms = chem.parse(f);
      Object.keys(atoms).forEach(function (k) {
        target[k] = (target[k] || 0) + atoms[k] * current.coeff[i];
      });
    });
    return {
      left: left,
      right: right,
      keys: Array.from(new Set(Object.keys(left).concat(Object.keys(right)))),
    };
  }
  function activity(c) {
    if (c.type === "mcq")
      return (
        '<div class="options">' +
        shuffle(c.id + "-options", c.options.length)
          .map(function (i) {
            return (
              '<button class="option ' +
              (current.selected === i ? "selected" : "") +
              '" data-action="option" data-index="' +
              i +
              '" ' +
              (current.wrong.includes(i) || current.resolved
                ? "disabled"
                : "") +
              '><span class="option-letter">' +
              String.fromCharCode(
                65 + shuffle(c.id + "-options", c.options.length).indexOf(i),
              ) +
              '</span><span class="option-text">' +
              rich(c.options[i].text) +
              "</span></button>"
            );
          })
          .join("") +
        "</div>"
      );
    if (c.type === "numeric")
      return (
        '<label for="answer">Tu respuesta</label><div class="input-row"><input id="answer" inputmode="decimal" autocomplete="off" value="' +
        (current.value || "") +
        '" ' +
        (current.resolved ? "disabled" : "") +
        "><span>" +
        rich(c.unit) +
        "</span></div>" +
        (c.sci
          ? '<p class="meta">Formato: 1,5e23 o 1,5×10^23</p><p id="preview" class="meta" aria-live="polite"></p>'
          : "")
      );
    if (c.type === "match")
      return (
        '<p class="meta">Selecciona un término y después una definición. Toca un vínculo para deshacerlo.</p><div class="match-grid"><div>' +
        c.pairs
          .map(function (p, i) {
            var paired = current.pairs[i];
            return (
              '<button class="match-item ' +
              (current.left === i ? "selected " : "") +
              (current.marks.includes(i) ? "wrong" : "") +
              '" data-action="left" data-index="' +
              i +
              '" ' +
              (current.resolved ? "disabled" : "") +
              '><span class="link-number">' +
              (paired !== undefined ? i + 1 : "—") +
              "</span>" +
              '<span class="option-text">' + rich(p.left) + "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div><div>" +
        shuffle(c.id + "-match", c.pairs.length)
          .map(function (i) {
            var left = Object.keys(current.pairs).find(function (k) {
              return current.pairs[k] === i;
            });
            return (
              '<button class="match-item ' +
              (left !== undefined && current.marks.includes(Number(left))
                ? "wrong"
                : "") +
              '" data-action="right" data-index="' +
              i +
              '" ' +
              (current.resolved ? "disabled" : "") +
              '><span class="link-number">' +
              (left !== undefined ? Number(left) + 1 : "—") +
              "</span>" +
              '<span class="option-text">' + rich(c.pairs[i].right) + "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div></div>"
      );
    if (c.type === "order")
      return (
        '<div class="order-list">' +
        current.order
          .map(function (id, i) {
            return (
              '<div class="order-row ' +
              (current.marks.length
                ? current.marks[i]
                  ? "right"
                  : "wrong"
                : "") +
              '"><span class="mono">' +
              (i + 1) +
              ".</span><span>" +
              rich(c.steps[id]) +
              '</span><div><button data-action="up" data-index="' +
              i +
              '" aria-label="Subir paso ' +
              (i + 1) +
              '" ' +
              (i === 0 || current.resolved ? "disabled" : "") +
              '>↑</button><button data-action="down" data-index="' +
              i +
              '" aria-label="Bajar paso ' +
              (i + 1) +
              '" ' +
              (i === current.order.length - 1 || current.resolved
                ? "disabled"
                : "") +
              ">↓</button></div></div>"
            );
          })
          .join("") +
        "</div>"
      );
    var all = c.reactants.concat(c.products),
      count = counts(c);
    return (
      '<div class="equation">' +
      all
        .map(function (f, i) {
          return (
            (i === c.reactants.length
              ? '<span class="operator">→</span>'
              : i > 0
                ? '<span class="operator">+</span>'
                : "") +
            '<div class="compound"><div class="stepper"><button data-action="minus" data-index="' +
            i +
            '" aria-label="Reducir coeficiente de ' +
            f +
            '" ' +
            (current.coeff[i] <= 1 || current.resolved ? "disabled" : "") +
            ">−</button><span>" +
            current.coeff[i] +
            '</span><button data-action="plus" data-index="' +
            i +
            '" aria-label="Aumentar coeficiente de ' +
            f +
            '" ' +
            (current.coeff[i] >= 12 || current.resolved ? "disabled" : "") +
            ">+</button></div>" +
            chem.render(f) +
            "</div>"
          );
        })
        .join("") +
      '</div><h3>Conteo de átomos</h3><table class="atom-table"><thead><tr><th>Elemento</th><th>Reactivos</th><th>Productos</th><th>Estado</th></tr></thead><tbody>' +
      count.keys
        .map(function (k) {
          var a = count.left[k] || 0,
            b = count.right[k] || 0;
          return (
            '<tr><td class="mono">' +
            k +
            "</td><td>" +
            a +
            "</td><td>" +
            b +
            "</td><td>" +
            (a === b ? "Igualado" : "No igualado") +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table>"
    );
  }
  function solution(c) {
    if (c.type === "mcq")
      return rich(
        c.options.find(function (o) {
          return o.correct;
        }).text,
      );
    if (c.type === "numeric")
      return (c.sci ? sci(c.answer) : fmt(c.answer)) + " " + rich(c.unit);
    if (c.type === "match")
      return (
        "<ul>" +
        c.pairs
          .map(function (p) {
            return "<li>" + rich(p.left) + " — " + rich(p.right) + "</li>";
          })
          .join("") +
        "</ul>"
      );
    if (c.type === "order")
      return (
        "<ol>" +
        c.steps
          .map(function (s) {
            return "<li>" + rich(s) + "</li>";
          })
          .join("") +
        "</ol>"
      );
    return c.reactants
      .concat(c.products)
      .map(function (f, i) {
        return (
          (i === c.reactants.length ? " → " : i ? " + " : "") +
          (c.answer[i] === 1 ? "" : c.answer[i]) +
          chem.render(f)
        );
      })
      .join("");
  }
  function challenge() {
    screen = "challenge";
    var m = stages[state.module],
      c = m.challenges[state.challenge],
      remaining = G.scoring.maxAttempts[c.type] - current.attempts;
    shell(
      m.system +
        " · Desafío " +
        (state.challenge + 1) +
        " de " +
        m.challenges.length,
      '<span class="challenge-title">' + rich(c.prompt) + "</span>",
      '<div class="challenge-meta"><span>' +
        G.activityTypes[c.type] +
        "</span><span>" +
        LEVEL[c.difficulty] +
        "</span><span>" +
        G.scoring.points[c.difficulty] +
        " puntos en juego</span><span>Total: " +
        fmt(total()) +
        ' puntos</span></div><div class="challenge-body">' +
        activity(c) +
        '<div class="feedback" aria-live="polite">' +
        (current.feedback ? "<p>" + rich(current.feedback) + "</p>" : "") +
        (current.hint
          ? '<div class="hint"><strong>Pista · penalización del 25 %</strong><p>' +
            rich(c.hint) +
            "</p></div>"
          : "") +
        (current.resolved
          ? '<div class="result ' +
            (current.correct ? "success" : "failure") +
            '"><strong>' +
            (current.correct ? "Correcto" : "Intentos agotados") +
            " · " +
            current.points +
            " puntos</strong>" +
            (!current.correct ? "<p>Solución: " + solution(c) + "</p>" : "") +
            "<p>" +
            rich(c.explain) +
            "</p>" +
            button("Siguiente", "next", 'class="primary"') +
            "</div>"
          : "") +
        '</div><div class="action-bar">' +
        (!current.resolved
          ? button("Comprobar", "check", 'class="primary"') +
            button(current.hint ? "Pista abierta" : "Pista · −25 %", "hint") +
            '<span class="meta">Intentos restantes: ' +
            remaining +
            "</span>"
          : "") +
        button("Ver briefing", "briefing-dialog", 'class="text-button"') +
        "</div></div>",
    );
    if (c.type === "numeric" && c.sci) preview();
  }
  function preview() {
    var el = document.getElementById("answer"),
      p = document.getElementById("preview");
    if (!el || !p) return;
    var n = chem.number(el.value);
    p.innerHTML = el.value && Number.isFinite(n) && n !== 0 ? "Leído como " + sci(n) : "";
  }
  function check() {
    var c = stages[state.module].challenges[state.challenge],
      ok = false,
      message = "";
    if (c.type === "mcq") {
      if (current.selected === null) {
        current.feedback = "Selecciona una opción para comprobar.";
        return challenge();
      }
      var opt = c.options[current.selected];
      ok = !!opt.correct;
      if (!ok) {
        message = opt.why;
        current.wrong.push(current.selected);
        current.selected = null;
      }
    }
    if (c.type === "numeric") {
      var input = document.getElementById("answer");
      current.value = input.value;
      var n = chem.number(current.value);
      if (!Number.isFinite(n)) {
        current.feedback = "Escribe un número válido para comprobar.";
        return challenge();
      }
      ok = Math.abs(n - c.answer) <= c.tolerance * Math.abs(c.answer);
      if (!ok) {
        var trap = (c.traps || []).find(function (t) {
          return (
            Math.abs(n - t.value) <= (t.tol || c.tolerance) * Math.abs(t.value)
          );
        });
        message = trap
          ? trap.msg
          : "El valor es " +
            (n > c.answer ? "mayor" : "menor") +
            " que el esperado. Revisa las unidades y la razón molar.";
      }
    }
    if (c.type === "match") {
      if (Object.keys(current.pairs).length !== c.pairs.length) {
        current.feedback = "Completa todas las parejas para comprobar.";
        return challenge();
      }
      current.marks = Object.keys(current.pairs)
        .map(Number)
        .filter(function (i) {
          return current.pairs[i] !== i;
        });
      ok = !current.marks.length;
      message = "Revisa las parejas señaladas.";
    }
    if (c.type === "order") {
      current.marks = current.order.map(function (v, i) {
        return v === i;
      });
      ok = current.marks.every(Boolean);
      message = "Revisa las posiciones señaladas.";
    }
    if (c.type === "balance") {
      var count = counts(c),
        unequal = count.keys.filter(function (k) {
          return (count.left[k] || 0) !== (count.right[k] || 0);
        });
      if (!unequal.length) {
        var gcd = function (a, b) {
            return b ? gcd(b, a % b) : a;
          },
          div = current.coeff.reduce(gcd);
        if (div > 1) {
          current.feedback =
            "Los átomos están igualados, pero los coeficientes deben ser los enteros más pequeños; divide entre " +
            div +
            ".";
          return challenge();
        }
        ok = true;
      } else
        message =
          "Átomos desiguales: " +
          unequal
            .map(function (k) {
              return (
                k +
                " (" +
                (count.left[k] || 0) +
                " / " +
                (count.right[k] || 0) +
                ")"
              );
            })
            .join(", ") +
          ".";
    }
    current.attempts++;
    if (ok || current.attempts >= G.scoring.maxAttempts[c.type]) {
      current.resolved = true;
      current.correct = ok;
      current.points = ok
        ? Math.round(
            G.scoring.points[c.difficulty] *
              G.scoring.attemptFactor[current.attempts - 1] *
              (current.hint ? 1 - G.scoring.hintPenalty : 1),
          )
        : 0;
      state.results[c.id] = {
        points: current.points,
        attempts: current.attempts,
        hint: current.hint,
        correct: ok,
      };
      save();
      current.feedback = ok ? "" : message;
    } else current.feedback = message;
    challenge();
  }
  function next() {
    var m = stages[state.module];
    if (state.challenge < m.challenges.length - 1) {
      state.challenge++;
      save();
      initChallenge();
    } else {
      save();
      moduleEnd();
    }
  }
  function moduleEnd() {
    screen = "moduleEnd";
    var m = stages[state.module],
      correct = m.challenges.filter(function (c) {
        return state.results[c.id].correct;
      }).length;
    shell(
      "Sistema restaurado",
      m.system,
      '<p class="lead">El módulo está completo y vuelve a estar en servicio.</p><div class="stat-row"><div><strong>' +
        fmt(moduleScore(m)) +
        "</strong><span>puntos del módulo</span></div><div><strong>" +
        correct +
        " / " +
        m.challenges.length +
        '</strong><span>desafíos acertados</span></div></div><div class="map-scroll">' +
        map() +
        '</div><div class="actions">' +
        button(
          state.module === stages.length - 1
            ? "Ver resultado final"
            : "Siguiente módulo",
          "advance",
          'class="primary"',
        ) +
        button("Ver mapa", "map") +
        "</div>",
    );
  }
  function final() {
    screen = "final";
    var score = total(),
      pct = score / max(),
      rank = G.scoring.ranks.find(function (r) {
        return pct >= r.min;
      }),
      review = [];
    stages.forEach(function (m) {
      m.challenges.forEach(function (c) {
        var r = state.results[c.id];
        if (r && (!r.correct || r.hint || r.attempts > 1))
          review.push(
            "<details><summary>" +
              rich(m.system) +
              " · " +
              rich(c.prompt) +
              "</summary><p>" +
              rich(c.explain) +
              "</p></details>",
          );
      });
    });
    shell(
      "Misión completada",
      rank.title,
      '<p class="lead">' +
        rich(rank.text) +
        '</p><div class="stat-row"><div><strong>' +
        fmt(score) +
        " / " +
        fmt(max()) +
        "</strong><span>puntos</span></div><div><strong>" +
        (Math.round(pct * 1000) / 10).toLocaleString("es-ES") +
        ' %</strong><span>del máximo posible</span></div></div><h2>Resumen por módulo</h2><div class="module-list">' +
        stages
          .map(function (m) {
            return (
              '<div class="summary-row"><span>' +
              m.system +
              "</span><strong>" +
              fmt(moduleScore(m)) +
              " puntos</strong></div>"
            );
          })
          .join("") +
        "</div><h2>Para repasar</h2>" +
        (review.join("") ||
          "<p>Resolviste todo al primer intento y sin pistas</p>") +
        '<div class="actions">' +
        button("Jugar de nuevo", "reset-ask", 'class="primary"') +
        button("Ver fundamentos", "foundations") +
        '</div><div id="reset-confirm"></div>',
    );
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("button");
    if (!el) return;
    var go = el.dataset.go,
      a = el.dataset.action,
      i = Number(el.dataset.index);
    if (go === "home") return home();
    if (go === "instructions") return instructions();
    if (go === "foundations") return foundations();
    if (el.dataset.dialog === "masses") return masses();
    if (!a) return;
    if (a === "close") return closeDialog();
    if (a === "home") return home();
    if (a === "map") return selector();
    if (a === "final") return final();
    if (a === "foundations") return foundations();
    if (a === "back") return stages.every(completed) ? final() : home();
    if (a === "reset-ask") {
      document.getElementById("reset-confirm").innerHTML =
        '<div class="confirm"><p>¿Reiniciar la misión y borrar el progreso guardado?</p>' +
        button("Sí, reiniciar", "reset", 'class="primary"') +
        button("Cancelar", "cancel-reset") +
        "</div>";
      return;
    }
    if (a === "cancel-reset") {
      document.getElementById("reset-confirm").innerHTML = "";
      return;
    }
    if (a === "reset") {
      state = fresh();
      save();
      return home();
    }
    if (a === "select") {
      state.module = i;
      state.challenge = stages[i].challenges.findIndex(function (c) {
        return !state.results[c.id];
      });
      if (state.challenge < 0) state.challenge = 0;
      save();
      return briefing();
    }
    if (a === "start") return initChallenge();
    if (a === "briefing-dialog")
      return openDialog(
        "Briefing · " + stages[state.module].system,
        briefingContent(stages[state.module]),
      );
    if (a === "advance") {
      if (state.module === stages.length - 1) return final();
      state.module++;
      state.challenge = 0;
      save();
      return briefing();
    }
    if (a === "next") return next();
    if (a === "check") return check();
    if (a === "hint") {
      current.hint = true;
      return challenge();
    }
    if (a === "option") {
      current.selected = i;
      return challenge();
    }
    if (a === "left") {
      if (current.pairs[i] !== undefined) {
        delete current.pairs[i];
        current.left = null;
      } else current.left = current.left === i ? null : i;
      current.marks = [];
      return challenge();
    }
    if (a === "right") {
      var existing = Object.keys(current.pairs).find(function (k) {
        return current.pairs[k] === i;
      });
      if (existing !== undefined) {
        delete current.pairs[existing];
      } else if (current.left !== null) {
        current.pairs[current.left] = i;
        current.left = null;
      }
      current.marks = [];
      return challenge();
    }
    if (a === "up" || a === "down") {
      var j = i + (a === "up" ? -1 : 1),
        v = current.order[i];
      current.order[i] = current.order[j];
      current.order[j] = v;
      current.marks = [];
      return challenge();
    }
    if (a === "plus" || a === "minus") {
      current.coeff[i] += a === "plus" ? 1 : -1;
      current.feedback = "";
      return challenge();
    }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "answer") {
      current.value = e.target.value;
      preview();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.id === "answer" && !current.resolved) {
      e.preventDefault();
      current.value = e.target.value;
      return check();
    }
    if (e.key === "Escape" && modal.firstChild) closeDialog();
    if (e.key === "Tab" && modal.firstChild) {
      var els = Array.from(
        modal.querySelectorAll(
          'button, a, input, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(function (x) {
        return !x.disabled;
      });
      if (els.length) {
        if (e.shiftKey && document.activeElement === els[0]) {
          e.preventDefault();
          els[els.length - 1].focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === els[els.length - 1]
        ) {
          e.preventDefault();
          els[0].focus();
        }
      }
    }
  });
  home();
})();
