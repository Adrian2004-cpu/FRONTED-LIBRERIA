const API_LIBROS = "http://localhost:8080/libros";

async function guardarLibro() {
    // Captura los inputs asegurando compatibilidad con los nombres de tus ID en el HTML
    const idAutorInput = document.getElementById("idAutor")?.value || document.getElementById("autorLibro")?.value;
    const idCategoriaInput = document.getElementById("idCategoria")?.value || document.getElementById("categoriaLibro")?.value;

    if (!idAutorInput || !idCategoriaInput) {
        alert("Por favor, ingrese el ID del Autor y el ID de la Categoría.");
        return;
    }

    // JSON mapeado exactamente como Spring Boot lo necesita estructurar en base de datos
    const libro = {
        titulo: document.getElementById("titulo").value.trim(),
        isbn: document.getElementById("isbn").value.trim(),
        precio: parseFloat(document.getElementById("precio").value),
        anio: parseInt(document.getElementById("anio").value),
        
        // CORRECCIÓN INTEGRAL: Objeto Autor con su id para que el constructor de Java lo reconozca
        autor: {
            id: parseInt(idAutorInput)
        },
        
        // Enviamos la lista de categorías (arreglo ManyToMany)
        categorias: idCategoriaInput ? [{ id: parseInt(idCategoriaInput) }] : []
    };

    try {
        const respuesta = await fetch(API_LIBROS, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(libro)
        });

        if (respuesta.ok) {
            alert("Libro guardado correctamente");
            limpiarLibro();
            listarLibros();
        } else {
            const errorTexto = await respuesta.text();
            console.error("Detalle del error:", errorTexto);
            alert("Error al guardar: Revisa la consola o las restricciones de ID en la BD.");
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No hay conexión con el servidor.");
    }
}

async function listarLibros() {
    try {
        const respuesta = await fetch(API_LIBROS);
        const datos = await respuesta.json();
        let tabla = "";

        datos.forEach(libro => {
            // Valida si el autor viene mapeado completo desde el backend
            const nombreAutor = libro.autor ? `${libro.autor.nombre || ''} ${libro.autor.apellido || ''}` : 'Sin Autor';
            
            // Une los nombres de las categorías si tiene asignadas
            const nombresCategorias = libro.categorias && libro.categorias.length > 0 
                ? libro.categorias.map(c => c.nombre || 'Cat').join(", ") 
                : 'Sin Categoría';

            tabla += `
            <tr>
                <td>${libro.id}</td>
                <td>${libro.titulo}</td>
                <td>${libro.isbn}</td>
                <td>${libro.precio}</td>
                <td>${libro.anio}</td>
                <td>${nombreAutor}</td>
                <td><span class="badge bg-secondary">${nombresCategorias}</span></td>
            </tr>`;
        });

        document.getElementById("tablaLibros").innerHTML = tabla;
    } catch (error) {
        console.error("Error al listar libros:", error);
    }
}

function limpiarLibro() {
    document.getElementById("titulo").value = "";
    document.getElementById("isbn").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("anio").value = "";
}

// Carga automática al iniciar
listarLibros();