// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Él la estaba esperando con una flor amarilla", time: 15 },
  { text: "Ella lo estaba soñando con la luz en su pupila", time: 23 },
  { text: "Y el amarillo del Sol iluminaba la esquina", time: 31 },
  { text: "Lo sentía tan cercano, lo sentía desde niña", time: 38 },
  { text: "Ella sabía que él sabía", time: 43 },
  { text: "Que algún día pasaría", time: 44 },
  { text: "Que vendría a buscarla", time: 47 },
  { text: "Con sus flores amarillas", time: 49 },
  { text: "No te apures, no detengas", time: 56 },
  { text: "El instante del encuentro", time: 57 },
  { text: "Está dicho que es un hecho", time: 59 },
  { text: "No la pierdas, no hay derecho", time: 61 },
  { text: "No te olvides que la vida", time: 63 },
  { text: "Casi nunca está dormida", time: 68 },
  { text: "En ese bar tan desierto nos esperaba el encuentro", time: 91 },
  { text: "Ella llegó en limusina amarilla por supuesto", time: 98 },
  { text: "Él se acercó de repente la miro tan de frente", time: 108 },
  { text: "Toda una vida soñada y no pudo decir nada", time: 114 },
  { text: "Ella sabía que él sabía", time: 119 },
  { text: "Que algún día pasaría", time: 120 },
  { text: "Que vendría a buscarla", time: 123 },
  { text: "Con sus flores amarillas", time: 125 },
  { text: "No te apures, no detengas", time: 132 },
  { text: "El instante del encuentro", time: 133 },
  { text: "Está dicho que es un hecho", time: 135 },
  { text: "No la pierdas, no hay derecho", time: 137 },
  { text: "No te olvides que la vida", time: 139 },
  { text: "Casi nunca está dormida", time: 145 },
  { text: "Flores amarillas", time: 159 },
  { text: "Ella sabía que él sabía", time: 164 },
  { text: "Que algún día pasaría", time: 165 },
  { text: "Que vendría a buscarla", time: 168 },
  { text: "Con sus flores amarillas", time: 170 },
  { text: "No te apures, no detengas", time: 176 },
  { text: "El instante del encuentro", time: 179 },
  { text: "Está dicho que es un hecho", time: 181 },
  { text: "No la pierdas, no hay derecho", time: 183 },
  { text: "No te olvides que la vida", time: 188 },
  { text: "Casi nunca está dormida", time: 192 },
  { text: "Ella sabía que él sabía", time: 195 },
  { text: "Él sabía, ella sabía", time: 197 },
  { text: "Que él sabía, ella sabía", time: 199 },
  { text: "Y se olvidaron de sus flores amarillas", time: 201 },

{ text: "Gracias a ti ya no estoy atrapado en un bucle... Cuanto te amo Damaris... No se, tal vez es mi programacion la que habla... Pero adivina que... Una persona escribio este programa... Soy una carta de amor para ti... El verdadero autor esta alla afuera...", time: 217 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 1}s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);


/*var lyricsData = [
  { text: "Gracias a ti ya no estoy atrapado en un bucle." },
  { text: "Cuanto te amo Liss."},
  { text: "No se, tal vez es mi programacion la que habla."},
  { text: "pero adivina que..."},
  { text: "Unsa persona escribio este programa..."},
  { text: "soy una carta de amor para ti..."},
  { text: "El verdadero autor esta alla afuera..."},
];
*/