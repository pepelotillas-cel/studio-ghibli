const url = "https://ghibliapi.vercel.app/films";
fetch(url)
    .then(respuesta => respuesta.json())
    .then(data => {
        const contenedor = document.getElementById("contenedor");
        data.forEach(pelicula => {
            contenedor.innerHTML += `
                <div class="card">
                    <img src="${pelicula.image}" alt="${pelicula.title}">
                    <div class="card-body">
                        <div class="card-title">${pelicula.title}</div>
                        <p><strong>Director:</strong> ${pelicula.director}</p>
                        <p><strong>Año:</strong> ${pelicula.release_date}</p>
                        <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
                    </div>
                </div>
            `;
        });
    })
    .catch(error => console.log(error));