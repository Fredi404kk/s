// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Este es un vínculo sin eras", time: 25 },
  { text: "En nuestros labios", time: 30 },
  { text: "Vive nuestro pasado", time: 34 },
  { text: "Este es un vínculo sin eras", time: 39 },
  { text: "Nuestro futuro", time: 43 },
  { text: "Vivimos a diario", time: 45 },

  { text: "Si acaba el mundo hoy", time: 55 },
  { text: "Si no sale el sol", time: 54 },
  { text: "No importaría, pues", time: 60 },
  { text: "Tu rostro puedo ver", time: 64 },

  { text: "Tu risa es curativa", time: 71 },
  { text: "De mi alma medicina", time: 74 },
  { text: "Me haces compañía", time: 78 },
  { text: "Por telepatía", time: 81 },

  { text: "Si no estamos de frente", time: 84 },
  { text: "Te veo de reojo", time: 87 },
  { text: "En mi mente", time: 91 },

  { text: "Este es un vínculo sin eras", time: 97 },
  { text: "En nuestros labios", time: 102 },
  { text: "Vive nuestro pasado", time: 105 },
  { text: "Este es un vínculo sin eras", time: 110 },
  { text: "Nuestro futuro", time: 115 },
  { text: "Vivimos a diario", time: 120 },

  { text: "En tu boca me perdí", time: 137 },
  { text: "Y pude sentir", time: 142 },
  { text: "Todo tu dolor", time: 146 },
  { text: "De tiempo anterior", time: 149 },

  { text: "Y sentiste en mí", time: 153 },
  { text: "Lo que sufrí sin ti", time: 156 },
  { text: "Más hoy que te encontré", time: 159 },
  { text: "Nunca me iré", time: 163 },

  { text: "Lágrimas juntamos", time: 166 },
  { text: "Luego con un beso", time: 170 },
  { text: "En el tiempo viajamos", time: 173 },

  { text: "Este es un vínculo sin eras", time: 206 },
  { text: "Hemos vencidoo", time: 212 },
  { text: "Ya lo sufrido", time: 214 },
  { text: "Este es un vínculo sin eras", time: 219 },
  { text: "Lo que tenemos", time: 225 },
  { text: "Nadie ha tenido", time: 229 },

  { text: "Eres testamento", time: 232 },
  { text: "Eres mi máquina", time: 236 },
  { text: "Del tiempo", time: 240 },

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
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);