function contador() {
  let palabra = document.getElementById("palabra").value;
  const array_palabra = palabra.split("");

  let A = 0;
  let E = 0;
  let I = 0;
  let O = 0;
  let U = 0;

  for (let i = 0; i < array_palabra.length; i++) {
    switch (array_palabra[i]) {
      case "A":
      case "a":
        A++;
        break;
      case "E":
      case "e":
        E++;
        break;
      case "I":
      case "i":
        I++;
        break;
      case "O":
      case "o":
        O++;
        break;
      case "U":
      case "u":
        U++;
        break;
    }
  }

  document.getElementById("num_a").innerHTML = `${A}`;
  document.getElementById("num_e").innerHTML = `${E}`;
  document.getElementById("num_i").innerHTML = `${I}`;
  document.getElementById("num_o").innerHTML = `${O}`;
  document.getElementById("num_u").innerHTML = `${U}`;

  console.log("A: " + A);
  console.log("E: " + E);
  console.log("I: " + I);
  console.log("O: " + O);
  console.log("U: " + U);
}
