document.getElementById("reservaForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let nombre = document.getElementById("nombre_apellido").value;
  let curso = document.getElementById("curso_division").value;
  let insumos = document.getElementById("insumos").value;
  let fechaHora = document.getElementById("dia_horario").value;

  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
  reservas.push({
    title: `${nombre} - ${insumos} (${curso})`,
    start: fechaHora
  });

  localStorage.setItem("reservas", JSON.stringify(reservas));

  alert("Reserva registrada correctamente!");
  window.location.href = "calendario.html"; // Redirige al calendario
});
