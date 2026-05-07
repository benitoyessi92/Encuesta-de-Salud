const dolor = document.getElementById("dolor");
const valor = document.getElementById("valorDolor");

dolor.addEventListener("input", function(){
  valor.textContent = "Nivel: " + dolor.value;
});

document.getElementById("salud").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Encuesta enviada correctamente ✅");
});
