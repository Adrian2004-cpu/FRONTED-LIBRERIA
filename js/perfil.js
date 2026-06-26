const API_PERFILES = "http://localhost:8080/perfiles";

async function guardarPerfil() {
    const idAutorInput = document.getElementById("idAutorPerfil") || document.getElementById("autorPerfil") || document.querySelector("input[placeholder*='Autor']");
    const fechaInput = document.getElementById("fechaNacimiento")?.value;

    if (!idAutorInput || !idAutorInput.value || !fechaInput) {
        alert("Por favor, ingrese el ID del Autor y la Fecha.");
        return;
    }

    const perfil = {
        biografia: document.getElementById("biografia").value.trim(),
        fechaNacimiento: fechaInput, // Envía la cadena de texto limpia
        email: document.getElementById("correo")?.value.trim() || document.getElementById("email")?.value.trim(),
        autor: {
            id: parseInt(idAutorInput.value)
        }
    };

    try {
        const respuesta = await fetch(API_PERFILES, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(perfil)
        });

        if (respuesta.ok) {
            alert("Perfil guardado correctamente");
            document.getElementById("biografia").value = "";
            document.getElementById("fechaNacimiento").value = "";
            listarPerfiles();
        } else {
            const errorTexto = await respuesta.text();
            alert("Error del servidor: " + errorTexto);
        }
    } catch (error) {
        alert("No se pudo conectar con el backend.");
    }
}

async function listarPerfiles() {
    try {
        const respuesta = await fetch(API_PERFILES);
        const datos = await respuesta.json();
        let tabla = "";

        datos.forEach(p => {
            const nombreAutor = p.autor ? `${p.autor.nombre || ''} ${p.autor.apellido || ''}` : 'Sin Autor';
            tabla += `
            <tr>
                <td>${p.id}</td>
                <td>${p.biografia || ''}</td>
                <td>${p.fechaNacimiento || ''}</td>
                <td>${p.email || ''}</td>
                <td>${nombreAutor}</td>
            </tr>`;
        });
        document.getElementById("tablaPerfiles").innerHTML = tabla;
    } catch (e) {
        console.error(e);
    }
}

listarPerfiles();