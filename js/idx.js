"use strict";
let domain = document.domain;
let environment = "prod";
if (domain.includes("127.")) environment = "test";
if (domain.includes("host")) environment = "host";
if (domain.includes("test")) environment = "test";

let company = "Finsus";
let source = domain;
let campaign = "Propietarios";
let content = "Venta";

let app = "Rereridos LlaveCredit";
let ver = "30.00";

$(document).ready(function () {
  script();
});

(function () {
  var forms = document.querySelectorAll('.needs-validation')
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (form.checkValidity()) submit(0, form);
      form.classList.add('was-validated')
    }, false)
  })
})();

async function script() {
  let scripts = [];
  scripts.push("../js/00.js");
  scripts.push("../js/01.js");
  scripts.push("../js/02.js");
  scripts.push("../js/03.js");
  $.when($.getScript(scripts[0]), $.getScript(scripts[1]), $.getScript(scripts[2]), $.getScript(scripts[3]), $.Deferred(function (deferred) {
    $(deferred.resolve);
  })).done(function () {
    $.when(list(), $.Deferred(function (deferred) {
      $(deferred.resolve);
    })).done(function () {
      load();
    });
  });
}