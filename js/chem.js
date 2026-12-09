(function (global) {
  "use strict";
  function parse(formula) {
    var i = 0;
    function group() {
      var counts = {};
      while (i < formula.length && formula[i] !== ")") {
        var part = {};
        if (formula[i] === "(") {
          i++;
          part = group();
          if (formula[i] !== ")") throw new Error("Paréntesis sin cerrar");
          i++;
        } else {
          var element = formula.slice(i).match(/^[A-Z][a-z]?/);
          if (!element) throw new Error("Fórmula inválida");
          i += element[0].length;
          part[element[0]] = 1;
        }
        var number = formula.slice(i).match(/^\d+/),
          multiplier = number ? Number(number[0]) : 1;
        if (number) i += number[0].length;
        Object.keys(part).forEach(function (key) {
          counts[key] = (counts[key] || 0) + part[key] * multiplier;
        });
      }
      return counts;
    }
    var result = group();
    if (i !== formula.length) throw new Error("Fórmula inválida");
    return result;
  }
  function render(input) {
    return (
      '<span class="chem">' +
      input
        .split(/\s+/)
        .map(function (term) {
          if (term === "->") return "→";
          if (term === "+") return "+";
          return (
            '<span class="chem-term">' +
            term.replace(/([A-Za-z\)])(\d+)/g, "$1<sub>$2</sub>") +
            "</span>"
          );
        })
        .join(" ") +
      "</span>"
    );
  }
  function number(input) {
    var s = String(input)
      .trim()
      .replace(/\s/g, "")
      .replace(/[×xX*]10\^?([+-]?\d+)/g, "e$1");
    var parts = s.split(/[eE]/);
    if (parts.length > 2) return NaN;
    var mantissa = parts[0];
    if (mantissa.includes(",") && mantissa.includes(".")) {
      var decimal =
        mantissa.lastIndexOf(",") > mantissa.lastIndexOf(".") ? "," : ".";
      mantissa = mantissa
        .replace(decimal === "," ? /\./g : /,/g, "")
        .replace(",", ".");
    } else if (mantissa.includes(",")) mantissa = mantissa.replace(",", ".");
    if (
      !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(mantissa) ||
      (parts.length === 2 && !/^[+-]?\d+$/.test(parts[1]))
    )
      return NaN;
    return Number(mantissa + (parts.length === 2 ? "e" + parts[1] : ""));
  }
  global.chem = { parse: parse, render: render, number: number };
})(window);
