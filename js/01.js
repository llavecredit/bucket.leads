"use strict";
async function load() {
  let lead;
  if (environment == "host") console.log($("#section").val());
  switch ($("#section").val()) {
    case "index":
      sessionStorage.clear();
      let keys = getParameterByName("keys");
      if (keys != "") {
        try {
          keys = JSON.parse(atob(keys));
          submit(keys.flow, keys);
        } catch (e) {
          let outs = [];
          outs.push("Autenticación y Seguridad");
          outs.push("");
          outs.push("no podemos completar su solicitud, comuníquese con su representante de llavecredit para obtener mayor información");
          notify(501, outs);
          notify(501, outs);
        }
      } else {
        keys = {
          flow: 1,
          company: company,
          source: source,
          campaign: campaign,
          content: content,
        };
        submit(keys.flow, keys);
      };
      break;
    case "lead-new":
      break;
    case "lead-assign":
      lead = JSON.parse(sessionStorage.getItem("lead"));
      if (lead.valor >= 10000000) lead.valor = 10000000;
      if (lead.valor >= 5000000 && lead.valor < 10000000) lead.valor = 5000000;
      if (lead.valor >= 4500000 && lead.valor < 5000000) lead.valor = 4500000;
      if (lead.valor >= 4000000 && lead.valor < 4500000) lead.valor = 4000000;
      if (lead.valor >= 3500000 && lead.valor < 4000000) lead.valor = 3500000;
      if (lead.valor >= 3000000 && lead.valor < 3500000) lead.valor = 3000000;
      if (lead.valor >= 2500000 && lead.valor < 3000000) lead.valor = 2500000;
      if (lead.valor >= 2000000 && lead.valor < 2500000) lead.valor = 2000000;
      if (lead.valor >= 1500000 && lead.valor < 2000000) lead.valor = 1500000;
      if (lead.valor < 1500000) lead.valor = 1500000;
      $("#title").text(lead.company + " " + lead.source + " " + lead.campaign);
      $("#lead").val(lead.lead);
      $("#company").val(lead.company);
      $("#source").val(lead.source);
      $("#campaign").val(lead.campaign);
      $("#content").val(lead.content);
      $("#propiedad").val(lead.propiedad);
      $("#valor").val(lead.valor);
      $("#estado").val(lead.estado);
      $("#nombre").val(lead.nombre);
      $("#correo").val(lead.correo);
      $("#telefono").val(lead.pais + " " + lead.telefono);
      $("#medio").val(lead.medio);
      $("#dia").val(lead.dia);
      $("#horario").val(lead.horario);
      $("#asesor").val(lead.asesor);
      $("#status").val(lead.status);
      $("#solicitud").val(lead.solicitud);
      $("#propietario").val(lead.propietario);
      $("#lead").prop("disabled", true);
      $("#company").prop("disabled", true);
      $("#source").prop("disabled", true);
      $("#campaign").prop("disabled", true);
      $("#content").prop("disabled", true);
      $("#propiedad").prop("disabled", true);
      $("#valor").prop("disabled", true);
      $("#estado").prop("disabled", true);
      $("#nombre").prop("disabled", true);
      $("#correo").prop("disabled", true);
      $("#telefono").prop("disabled", true);
      $("#medio").prop("disabled", true);
      $("#dia").prop("disabled", true);
      $("#horario").prop("disabled", true);
      if (lead.solicitud) {
        $("#status").prop("disabled", true);
        $("#solicitud").prop("disabled", true);
        $("#propietario").prop("disabled", true);
        $("#bysolicitud").removeClass("visually-hidden");
        $("#status_label").text("Estatus -Asignado automaticamente-");
      };
      break;
    case "lead-next":
      lead = JSON.parse(sessionStorage.getItem("lead"));
      if (lead.valor >= 10000000) lead.valor = 10000000;
      if (lead.valor >= 5000000 && lead.valor < 10000000) lead.valor = 5000000;
      if (lead.valor >= 4500000 && lead.valor < 5000000) lead.valor = 4500000;
      if (lead.valor >= 4000000 && lead.valor < 4500000) lead.valor = 4000000;
      if (lead.valor >= 3500000 && lead.valor < 4000000) lead.valor = 3500000;
      if (lead.valor >= 3000000 && lead.valor < 3500000) lead.valor = 3000000;
      if (lead.valor >= 2500000 && lead.valor < 3000000) lead.valor = 2500000;
      if (lead.valor >= 2000000 && lead.valor < 2500000) lead.valor = 2000000;
      if (lead.valor >= 1500000 && lead.valor < 2000000) lead.valor = 1500000;
      if (lead.valor < 1500000) lead.valor = 1500000;
      $("#title").text(lead.company + " " + lead.source + " " + lead.campaign);
      $("#lead").val(lead.lead);
      $("#company").val(lead.company);
      $("#source").val(lead.source);
      $("#campaign").val(lead.campaign);
      $("#content").val(lead.content);
      $("#propiedad").val(lead.propiedad);
      $("#valor").val(lead.valor);
      $("#estado").val(lead.estado);
      $("#nombre").val(lead.nombre);
      $("#correo").val(lead.correo);
      $("#telefono").val(lead.pais + " " + lead.telefono);
      $("#medio").val(lead.medio);
      $("#dia").val(lead.dia);
      $("#horario").val(lead.horario);
      $("#asesor").val(lead.asesor);
      $("#status").val(lead.status);
      $("#solicitud").val(lead.solicitud);
      $("#propietario").val(lead.propietario);
      $("#lead").prop("disabled", true);
      $("#company").prop("disabled", true);
      $("#source").prop("disabled", true);
      $("#campaign").prop("disabled", true);
      $("#content").prop("disabled", true);
      $("#propiedad").prop("disabled", true);
      $("#valor").prop("disabled", true);
      $("#estado").prop("disabled", true);
      $("#nombre").prop("disabled", true);
      $("#correo").prop("disabled", true);
      $("#telefono").prop("disabled", true);
      $("#medio").prop("disabled", true);
      $("#dia").prop("disabled", true);
      $("#horario").prop("disabled", true);
      if (lead.solicitud) {
        $("#status").prop("disabled", true);
        $("#solicitud").prop("disabled", true);
        $("#propietario").prop("disabled", true);
        $("#bysolicitud").removeClass("visually-hidden");
        $("#status_label").text("Estatus -Asignado automaticamente-");
      };
      break;
    case "util-notify":
      let Messages = JSON.parse(sessionStorage.getItem("Messages"));
      $("#text0").text(Messages[0]);
      $("#text1").text(Messages[1]);
      $("#text2").text(Messages[2]);
      $("#text3").text(Messages[3]);
      $("#text4").text(Messages[4]);
      $("#text5").text(Messages[5]);
      break;
  }
  $("#app").text(app);
  $("#ver").text(ver);
  $("#source").text(source);
  $("#company").text(company);
  $("#campaign").text(campaign);
  $("#content").text(content);
  if (environment == "host") test();
  if (environment == "host") Object.keys(sessionStorage).forEach(key => console.log(" - " + key));
  if (environment == "test") test();
  if (environment == "test") Object.keys(sessionStorage).forEach(key => console.log(" - " + key));
}
function getParameterByName(name) {
  name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
  var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
    results = regex.exec(location.search);
  return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, ' ')).trim();
}