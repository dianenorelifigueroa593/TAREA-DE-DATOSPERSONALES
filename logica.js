function mostrar() {

    let nombre = nombreUser.value;
    let fecha = new Date(fechaUser.value);
    let sangre = sangreUser.value;
    let altura = alturaUser.value * 2.54;
    let peso = pesoUser.value * 2.2;
    let genero = generoUser.value;

    let edad = new Date().getFullYear() - fecha.getFullYear();

    let img = "";
    if (genero === "F") img = "FEMENINO.jpeg";
    if (genero === "M") img = "MASCULINO.jpeg";

    info.innerHTML =
        `<img src="${img}" class="icono">
        Nombre: ${nombre}<br>
        Sangre: ${sangre}<br>
        Altura: ${altura.toFixed(1)} cm<br>
        Peso: ${peso.toFixed(1)} lb<br>
        Edad: ${edad} años`;
}
