// URL del API
const apiUrl = "https://api.thecatapi.com/v1/images/search";

// Obtener el botón y el contenedor
const btnCat = document.querySelector('#btn-cat');
const catImgContainer = document.querySelector('#cat-img-container');

// Escuchar cuando se da clic
btnCat.addEventListener('click', () => {
    // Llamar al API
    fetch(apiUrl)
        .then(response => response.json()) // Convertir la respuesta a JSON
        .then(data => {
            // Obtener la URL de la imagen del gato
            const catImgUrl = data[0].url;

            // Agregar la imagen como fondo al contenedor
            catImgContainer.style.backgroundImage = `url('${catImgUrl}')`;
        })
        .catch(error => console.error('Error:', error)); // Manejar errores
});
