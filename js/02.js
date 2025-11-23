"use strict";
async function submit(i, form) {
  let path;
  let data = await toJson(form);
  if (data.valor == "0") {
    alert("Por el momento no aceptamos propiedades menores a $2,500,000");
    return;
  }
  waitOn();
  if (environment == "host") console.log($("#section").val());
  switch ($("#section").val()) {
    case "index":
      switch (i) {
        case 1:
          sessionStorage.setItem("company", data.company);
          sessionStorage.setItem("source", data.source);
          sessionStorage.setItem("campaign", data.campaign);
          sessionStorage.setItem("content", data.content);
          location = "front/90.lead.new.html";
          break;
        case 25:
          path = "lead-get";
          console.log(JSON.stringify(data));
          apis(path, data).then(response => {
            waitAdd(1, 2);;
            if (response.StatusCode == 200) {
              waitAdd(2, 2);
              waitOff();
              let lead = response.Payload[0];
              sessionStorage.setItem("lead", JSON.stringify(lead));
              location = "front/95.lead.assign.html";
            } else {
              notify(response.StatusCode, response.Payload);
            }
          });
          break;
        case 26:
          path = "lead-get";
          console.log(data);
          apis(path, data).then(response => {
            waitAdd(1, 2);
            if (response.StatusCode == 200) {
              waitAdd(2, 2);
              waitOff();
              let lead = response.Payload[0];
              sessionStorage.setItem("lead", JSON.stringify(lead));
              location = "front/95.lead.next.html";
            } else {
              notify(response.StatusCode, response.Payload);
            }
          });
          break;
        case 27:
          data.status = "17";
          path = "lead-post";
          console.log(data);
          apis(path, data).then(response => {
            waitAdd(1, 2);
            if (response.StatusCode == 201) {
              waitAdd(2, 2);
              waitOff();
              notify(response.StatusCode, response.Payload, "next");
            } else {
              notify(response.StatusCode, response.Payload);
            }
          });
          break;
        default:
          let outs = [];
          outs.push("Autenticación y Seguridad");
          outs.push("Identificamos un problema de seguridad");
          outs.push("Alguno de los valores en la URL ha cambiado");
          notify(501, outs);
          break;
      };
      break;
    case "lead-new":
      if (i == 0) {
        data.company = sessionStorage.getItem("company");
        data.source = sessionStorage.getItem("source");
        data.campaign = sessionStorage.getItem("campaign");
        data.content = sessionStorage.getItem("content");
        data.pais = "+52";
        path = "lead-put";
        waitAdd(1, 2);
        apis(path, data).then(response => {
          waitAdd(2, 2);
          waitOff();
          notify(response.StatusCode, response.Payload, "new");
        });
      }
      if (i == 2) location = "98.util.terminos.html";
      if (i == 3) location = "99.util.aviso.html";
      break;
    case "lead-assign":
      if (i == 0) {
        path = "lead-post";
        waitAdd(1, 2);
        console.log(data);
        apis(path, data).then(response => {
          waitAdd(2, 2);
          waitOff();
          notify(response.StatusCode, response.Payload, "assign");
        });
      }
      break;
    case "lead-next":
      if (i == 0) {
        path = "lead-post";
        waitAdd(1, 2);
        console.log(data);
        apis(path, data).then(response => {
          waitAdd(2, 2);
          waitOff();
          notify(response.StatusCode, response.Payload, "next");
        });
      }
      break;
    case "util-notify":
      waitOff();
      sessionStorage.removeItem("code");
      sessionStorage.removeItem("text");
      location = "../index.html";
      break;
    case "util-terminos":
      if (i == 1) location = "javascript:window.history.back();";
      break;
    case "util-aviso":
      if (i == 1) location = "javascript:window.history.back();";
      break;
  }
}
async function toJson(form) {
  let json = {}
  if (form == undefined) return json;
  if ($("#section").val() == "index") return form;
  let elements = form.elements;
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.id = element.id.split("-renapo").join("");
    if (element.value != undefined && element.value != "") {
      if (element.id == "curp") element.value = element.value.split("-").join("");
      if (element.type == "hidden" && element.id != "section" && element.id != "page") element.value = element.value.trim().split("data:image/jpeg;base64,").join("");
      if (element.type == "hidden" && element.id != "section" && element.id != "page") element.value = element.value.trim().split("data:image/jpg;base64,").join("");
      if (element.type == "hidden" && element.id != "section" && element.id != "page") element.value = element.value.trim().split("data:image/png;base64,").join("");
      if (element.type == "text" || element.type == "tel") element.value = element.value.split("%").join("");
      if (element.type == "text" || element.type == "tel") element.value = element.value.split("$").join("");
      if ((element.type == "text" || element.type == "tel") && element.id != "url") element.value = element.value.split(",").join("");
      if (element.type == "hidden" && element.id != "section" && element.id != "page") json[element.id] = element.value.trim();
      if (element.type == "email") json[element.id] = element.value.trim();
      if (element.type == "password") json[element.id] = element.value.trim();
      if (element.type == "text") json[element.id] = element.value.trim();
      if (element.type == "textarea") json[element.id] = element.value.trim();
      if (element.type == "tel") json[element.id] = element.value.trim();
      if (element.type == "range") json[element.id] = element.value.trim();
      if (element.type == "select-one") json[element.id] = element.value.trim();
      if (element.type == "radio" && element.checked) json[element.name] = element.value.trim();
      if (json[element.id] == "") json[element.id] = undefined;
    }
  }
  return json;
}
async function apis(path, data) {
  let response;
  let domain;
  if (environment == "host") domain = "https://api.test.llavecredit.com/";
  if (environment == "test") domain = "https://api.test.llavecredit.com/";
  if (environment == "prod") domain = "https://api.prod.llavecredit.com/";
  try {
    let url = domain + path + "/";
    let set = {
      method: "post",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    }
    console.log(JSON.stringify(url));
    console.log(JSON.stringify(data));
    response = await fetch(url, set).then((response) => response.text());
    response = JSON.parse(response);
  } catch (e) {
    response = {
      code: 501,
      errs: e.errorMessage ? e.errorMessage : e.message,
      outs: [e.errorMessage ? e.errorMessage : e.message],
    }
  }
  return response;
}

function waitOn() {
  NProgress.start();
  sessionStorage.setItem("#submit-0", $("#submit-0").html());
  $("#submit-0").html('<span class="spinner-border spinner-border-sm"></span>');
}

function waitAdd(phase, all) {
  NProgress.set(phase * (1 / all));
}

function waitOff() {
  NProgress.done();
  $("#submit-0").html(sessionStorage.getItem("#submit-0"));
  sessionStorage.removeItem("#submit-0");
}

function notify(StatusCode, Payload, flow) {
  if (StatusCode == 100) {
    let Messages = [];
    sessionStorage.setItem("StatusCode", StatusCode);
    sessionStorage.setItem("Messages", JSON.stringify(Messages));
    if ($("#section").val() != "index") location = "97.util.notify.html";
    else location = "front/97.util.notify.html";
  }
  if (StatusCode == 201 && flow == "new") {
    let Messages = [];
    Messages.push(Payload.nombre);
    Messages.push("Hemos registrado tu información sobre tu propiedad en " + Payload.estado_desc);
    Messages.push("En breve uno de nuestros representantes te contactará para ampliar la información sobre nuestros financiamientos");
    sessionStorage.setItem("StatusCode", StatusCode);
    sessionStorage.setItem("Messages", JSON.stringify(Messages));
    if ($("#section").val() != "index") location = "97.util.notify.html";
    else location = "front/97.util.notify.html";
  }
  if (StatusCode == 201 && flow == "assign") {
    let Messages = [];
    Messages.push("Reasignación de Lead");
    Messages.push("Completado");
    sessionStorage.setItem("StatusCode", StatusCode);
    sessionStorage.setItem("Messages", JSON.stringify(Messages));
    if ($("#section").val() != "index") location = "97.util.notify.html";
    else location = "front/97.util.notify.html";
  }
  if (StatusCode == 201 && flow == "next") {
    let Messages = [];
    Messages.push("");
    Messages.push("Actualizacion de Estatus de Lead");
    Messages.push("Completado");
    sessionStorage.setItem("StatusCode", StatusCode);
    sessionStorage.setItem("Messages", JSON.stringify(Messages));
    if ($("#section").val() != "index") location = "97.util.notify.html";
    else location = "front/97.util.notify.html";
  }
  if (StatusCode == 404) {
    let Messages = [];
    Messages.push("El Lead ya se encuentra cerrado");
    Messages.push("Ya no es necesario volverlo a actualizar");
    sessionStorage.setItem("StatusCode", StatusCode);
    sessionStorage.setItem("Messages", JSON.stringify(Messages));
    if ($("#section").val() != "index") location = "97.util.notify.html";
    else location = "front/97.util.notify.html";
  }

  if (StatusCode == 200 || StatusCode == 400 || StatusCode == 403 || StatusCode == 406 || StatusCode == 409 || StatusCode == 426 || StatusCode == 500 || StatusCode == 501) {
    let html = "";
    html = html + '<div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">';
    html = html + '<div class="toast-header bg-dark text-white">';
    html = html + '<i class="me-1 bi bi-info-circle"></i>';
    html = html + '<span class="me-auto">';
    html = html + 'Error';
    html = html + '</span>';
    html = html + '<button type="button" class="btn-close btn-close-white ms-2 mb-1" data-bs-dismiss="toast" aria-label="Close"></button>';
    html = html + '</div>';
    html = html + '<div class="toast-body text-dark">';
    html = html + Payload[0];
    html = html + '</div>';
    html = html + '</div>';
    $("#alert").html(html);
    $("#alert").toast('show');
  }
}

function pause(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}