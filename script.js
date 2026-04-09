let intro = "Wey, no me lo vas a creer pero... ";

// Arrays de palabras
let adjetivos = ["un radiactivo ", "un gigante ", "un invisible ", "un místico "];
let sujetos = ["repartidor de pizza ", "político ", "fantasma ", "influencer "];
let acciones = ["secuestró mi ", "clonó mi ", "usó como escudo mi ", "confundió con un juguete mi "];
let objetos = ["título universitario ", "cepillo de dientes ", "sándwich de mortadela ", "control del televisor "];
let lugares = ["en el medio de la nada", "en un concierto de reggaetón", "en el área 51", "en el sótano", "en el ataúd"];
let momentos = ["justo cuando iba a salir", "en el eclipse de ayer", "mientras parpadeé"];

// Índices aleatorios
function generarExcusa() {
  let randomAdj = Math.floor(Math.random() * adjetivos.length);
  let randomSujeto = Math.floor(Math.random() * sujetos.length);
  let randomAccion = Math.floor(Math.random() * acciones.length);
  let randomObjeto = Math.floor(Math.random() * objetos.length);
  let randomLugar = Math.floor(Math.random() * lugares.length);
  let randomMomento = Math.floor(Math.random() * momentos.length);

  let excusaFinal =
    intro +
    adjetivos[randomAdj] +
    sujetos[randomSujeto] +
    acciones[randomAccion] +
    objetos[randomObjeto] +
    lugares[randomLugar] +
    " " +
    momentos[randomMomento];

  document.querySelector("#excuse").innerHTML = excusaFinal;
  
}

 document.getElementById("generateBtn").addEventListener("click", generarExcusa);
 generarExcusa()