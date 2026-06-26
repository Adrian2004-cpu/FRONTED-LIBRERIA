const API_AUTORES = "http://localhost:8080/autores";

function mostrar(modulo) {
    document.getElementById("autores").style.display = "none";
    document.getElementById("perfiles").style.display = "none";
    document.getElementById("categorias").style.display = "none";
    document.getElementById("libros").style.display = "none";

    document.getElementById(modulo).style.display = "block";
}

async function guardarAutor() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const nacionalidad = document.getElementById("nacionalidad").value.trim();

    if (!nombre || !apellido || !nacionalidad) {
        alert("Por favor, complete todos los campos del Autor.");
        return;
    }

    const autor = {
        nombre: nombre,
        apellido: apellido,
        nacionalidad: nacionalidad
    };

    try {
        const respuesta = await fetch(API_AUTORES, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(autor)
        });

        if (respuesta.ok) {
            alert("Autor guardado correctamente");
            limpiarAutor();
            listarAutores();
        } else {
            alert("Error al guardar en el servidor.");
        }
    } catch (error) {
        console.error("Error en la petición:", error);
        alert("No se pudo conectar con el servidor.");
    }
}

async function listarAutores() {
    try {
        const respuesta = await fetch(API_AUTORES);
        const datos = await respuesta.json();

        let tabla = "";

        datos.forEach(a => {
            tabla += `
            <tr onclick="seleccionarAutor(${a.id},'${a.nombre}','${a.apellido}','${a.nacionalidad}')" style="cursor: pointer;">
                <td>${a.id}</td>
                <td>${a.nombre}</td>
                <td>${a.apellido}</td>
                <td>${a.nacionalidad}</td>
            </tr>
            `;
        });

        document.getElementById("tablaAutores").innerHTML = tabla;
    } catch (error) {
        console.error("Error al listar autores:", error);
    }
}

function seleccionarAutor(id, nombre, apellido, nacionalidad) {
    document.getElementById("autorId").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("apellido").value = apellido;
    document.getElementById("nacionalidad").value = nacionalidad;
}

async function actualizarAutor() {
    const id = document.getElementById("autorId").value;

    if (!id) {
        alert("Por favor, seleccione un autor de la tabla para actualizar.");
        return;
    }

    const autor = {
        id: parseInt(id),
        nombre: document.getElementById("nombre").value.trim(),
        apellido: document.getElementById("apellido").value.trim(),
        nacionalidad: document.getElementById("nacionalidad").value.trim()
    };

    try {
        const respuesta = await fetch(API_AUTORES + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(autor)
        });

        if (respuesta.ok) {
            alert("Autor actualizado correctamente");
            limpiarAutor();
            listarAutores();
        } else {
            alert("Error al actualizar.");
        }
    } catch (error) {
        console.error("Error al actualizar:", error);
    }
}

async function eliminarAutor() {
    const id = document.getElementById("autorId").value;

    if (id == "") {
        alert("Seleccione un autor de la tabla para eliminar.");
        return;
    }

    if (confirm("¿Está seguro de eliminar este autor?")) {
        try {
            await fetch(API_AUTORES + "/" + id, {
                method: "DELETE"
            });

            alert("Autor eliminado");
            limpiarAutor();
            listarAutores();
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    }
}

function limpiarAutor() {
    document.getElementById("autorId").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("nacionalidad").value = "";
}

// Carga inicial
listarAutores();