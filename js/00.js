async function test() {
  if (environment == "prod") return;
  switch ($("#section").val()) {
    case "lead-new":
      $("#propiedad").val("Departamento");
      $("#valor").val("0");
      $("#estado").val("09");
      $("#nombre").val("Franz Carlos");
      $("#apellidos").val("Martínez Morales");
      $("#correo").val("franzcarlos@me.com");
      $("#correo").keyup();
      $("#telefono").val("+52 (55) 2885 0305");
      $("#telefono").keyup();
      $("#medio").val("Whatsapp");
      $("#dia").val("Lunes");
      $("#horario").val("Tarde");
      break;
    case "lead-assign":
      break;
    case "lead-next":
      break;
  }
}