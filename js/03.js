"use strict";
async function list() {
  let list = [];
  list.push("asesor");
  list.push("dia");
  list.push("estado");
  list.push("horario");
  list.push("medio");
  list.push("motivo");
  list.push("propiedad");
  list.push("solicitud");
  list.push("status");
  list.push("valor");
  for (let i = 0; i < list.length; i++) {
    if ($("#" + list[i]).length) {
      $.getJSON("../json/" + list[i] + ".json", function (options) {
        for (let j = 0; j < options.length; j++) {
          $("#" + list[i]).append('<option value="' + options[j].id + '">' + options[j].desc + '</option>');
        }
        load();
      });
    };
  }
  $("#status").change(function () {
    if ($("#status").val() == 40) $("#bymessage").removeClass("visually-hidden");
    if ($("#status").val() != 40) $("#bymessage").addClass("visually-hidden");
  });
};