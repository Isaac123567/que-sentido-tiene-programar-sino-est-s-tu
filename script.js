const texto = document.getElementById("texto");

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");

const musica = document.getElementById("musica");

const foto = document.getElementById("foto");

/* CORAZONES */
let corazonesActivos = false;

function corazones(){

  if(corazonesActivos) return;

  corazonesActivos = true;

  setInterval(() => {

    let corazon =
    document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML = "🤍";

    corazon.style.left =
    Math.random() * 100 + "vw";

    corazon.style.fontSize =
    Math.random() * 25 + 15 + "px";

    corazon.style.opacity =
    Math.random();

    document.body.appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 5000);

  }, 220);

}

/* CAMBIO SUAVE DE TEXTO */
function cambiarTexto(nuevoTexto){

  texto.style.opacity = "0";

  setTimeout(() => {

    texto.innerHTML = nuevoTexto;

    texto.style.opacity = "1";

  }, 300);

}

/* CAPÍTULO 1 */
btn1.addEventListener("click", () => {

  cambiarTexto(`
Creo que una de las cosas más bonitas que puede pasar es encontrar a alguien con quien todo se sienta menos pesado, porque hay personas que no necesitan hablar, simplemente su presencia transmite todo su amor, esto me lo enseñaste, esto lo aprendi de ti
  `);

  foto.src = "imagen2.png";

  musica.volume = 0.4;

  musica.play().catch(() => {});

  btn1.style.display = "none";
  btn2.style.display = "inline-block";

  corazones();

  document.body.style.background =
  "linear-gradient(180deg,#021526,#062B4A,#0A3A5A)";

});

/* CAPÍTULO 2 */
btn2.addEventListener("click", () => {

  cambiarTexto(`
Últimamente he entendido que crecer no siempre significa cambiar por completo sino aprender a mirar las cosas de otra manera distinta, ser empatico, consciente y entender que tu tambien sientes, tu tambien sueñas, tu tambien tienes sueños, no solo soy un "yo", no solo es un "tu", sino lo que decidimos convertirnos soñando ambos
  `);

  foto.src = "imagen3.png";

  btn2.style.display = "none";
  btn3.style.display = "inline-block";

  document.body.style.background =
  "linear-gradient(180deg,#041C32,#04293A,#064663)";

});

/* CAPÍTULO 3 */
btn3.addEventListener("click", () => {

  cambiarTexto(`
A veces el mundo va demasiado rápido y uno termina cansándose de todo un poco, estres, dudas, momentos bajos, y tendemos a buscar un camino, un viaje, saber quienes somos, superarnos, buscar lo que realmente somos y porque, creo que es bonito tener a alguien quien te enseñe, te guie, te demuestre algo mas
  `);

  foto.src = "imagen4.png";

  btn3.style.display = "none";
  btn4.style.display = "inline-block";

  document.body.style.background =
  "linear-gradient(180deg,#021526,#0A2647,#144272)";

});

/* CAPÍTULO 4 */
btn4.addEventListener("click", () => {

  cambiarTexto(`
No sé si alguna vez te lo han dicho lo suficiente, pero tienes una manera muy bonita de existir porque incluso sin darte cuenta das paz, tranquilidad, consciencia, compansion, amor, compañia y los silencios se sienten en plena tranquilidad
  `);

  foto.src = "imagen5.png";

  btn4.style.display = "none";
  btn5.style.display = "inline-block";

  document.body.style.background =
  "linear-gradient(180deg,#0B1D2A,#12344D,#205375)";

});

/* CAPÍTULO 5 */
btn5.addEventListener("click", () => {

  cambiarTexto(`
Supongo que madurar también es aprender a valorar la paz la compañía sincera y los vínculos que no necesitan exagerarse para sentirse reales porque al final quedarse compartir tiempo y estar presente también es una forma muy grande de demostrar cariño y yo te agradezco por eso
  `);

  foto.src = "imagen6.png";

  btn5.style.display = "none";
  btn6.style.display = "inline-block";

  document.body.style.background =
  "linear-gradient(180deg,#021526,#183D5D,#256D85)";

});

/* CAPÍTULO 6 */
btn6.addEventListener("click", () => {

  cambiarTexto(`
Y aunque probablemente todavía me falten muchas cosas por entender sí sé que agradezco bastante haberte encontrado porque en medio de tantos días iguales apareciste tú y lograste no solo alegrar mis dias, sino que me has guiado, me has enseñado, contigo aprendi a amar. ¿Que sentido tiene programar sino estaras tu?
  `);

  foto.src = "imagen1.png";

  btn6.innerHTML = "hasta pronto";

  document.body.style.background =
  "linear-gradient(180deg,#041C32,#06283D,#1363DF)";

});

/* FONDO VIVO */
document.body.style.backgroundSize = "200% 200%";

setInterval(() => {

  document.body.style.backgroundPosition =
  `${Math.random() * 100}% ${Math.random() * 100}%`;

}, 4000);