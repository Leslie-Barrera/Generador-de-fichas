//Hacer una previzualisacion de la imagen elegida

let imagen = document.getElementById("imagen");

let visualizarImagen = document.getElementById("imagenPreview");

imagen.addEventListener("change", function(){
    console.log("NAMJOON");

    let direccion = imagen.value.trim();
    console.log(direccion);

    if (direccion !== "") {
        visualizarImagen.innerHTML = `<img src="${direccion}">`;
    } else {
        visualizarImagen.innerHTML = "";
    }
    
})

//Leer los datos de los input al presionar el boton
//FALTA HACER QUE SE LIMPIE EL REGISTRO AL HJACER CLICK EN EL BOTON

let contenedor = document.getElementById("container");

let inputNombre = document.getElementById("nombre");
let inputEdad = document.getElementById("edad");
let inputColor = document.getElementById("color");

let botonAgregar = document.getElementById("botonAgregar");

botonAgregar.addEventListener("click", function(){
    let valorInputNombre = inputNombre.value.trim();
    let valorInputEdad = inputEdad.value.trim();
    let valorInputColor = inputColor.value.trim();
    let direccionImagen = imagen.value.trim();
    agregarFicha(valorInputNombre, valorInputEdad, valorInputColor, direccionImagen);

    inputNombre.value = "";
    inputEdad.value = "";
    inputColor.value = "";
    imagen.value = "";

});

function agregarFicha(nombre, edad, color, direccion){
    console.log(nombre);
    console.log(edad);
    console.log(color);
    console.log(direccion);

    //Fichas y fondo
    let fichaNueva=  document.createElement("div");
    fichaNueva.classList.add("contenedor-fichas");
    fichaNueva.style.backgroundColor = `${color}`;

    contenedor.appendChild(fichaNueva);

    //Imagen
    let imagenFicha = document.createElement("div");
    imagenFicha.classList.add("imagenIcon");
    fichaNueva.appendChild(imagenFicha);
    imagenFicha.innerHTML = `<img src="${direccion}" class="imagenFicha">`;

    //Informacion
    let containerInformacion = document.createElement("div");
    containerInformacion.classList.add("informacion");
    fichaNueva.appendChild(containerInformacion);

    containerInformacion.innerHTML = `<h2 class="nombreFicha">${nombre}</h2> <h2 class="edadFicha">${edad}</h2>`;


}



