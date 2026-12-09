// Seleccionamos el botón que está dentro del div #pintar
let btnPintar = document.querySelector('#pintar button');

// Escuchamos el evento click, igual que lo haces con tus capas
btnPintar.addEventListener('click', function(){
    crearBola();
});

// Definimos la función usando 'let', siguiendo tu mismo estilo
let crearBola = function(){
    // Obtenemos el color actual del input #capa4
    let colorElegido = document.getElementById('capa4').value;

    // Creamos el nuevo elemento div para la esfera
    let nuevaBola = document.createElement('div');

    // Le asignamos la clase 'bola' (para darle forma redonda y borde)
    nuevaBola.className = 'bola';

    // Le aplicamos el color de fondo seleccionado
    nuevaBola.style.backgroundColor = colorElegido;

    // Agregamos la bola dentro del article con id="colorado"
    document.getElementById('colorado').appendChild(nuevaBola);
};