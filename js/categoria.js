const API_CATEGORIAS="http://localhost:8080/categorias";

async function guardarCategoria(){

    const categoria={

        nombre:document.getElementById("nombreCategoria").value,

        descripcion:document.getElementById("descripcionCategoria").value

    };

    await fetch(API_CATEGORIAS,{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(categoria)

    });

    listarCategorias();

}

async function listarCategorias(){

    const respuesta=await fetch(API_CATEGORIAS);

    const datos=await respuesta.json();

    let tabla="";

    datos.forEach(c=>{

        tabla+=`

        <tr>

        <td>${c.id}</td>

        <td>${c.nombre}</td>

        <td>${c.descripcion}</td>

        </tr>

        `;

    });

    document.getElementById("tablaCategorias").innerHTML=tabla;

}

async function eliminarCategoria(){

    const id=document.getElementById("categoriaId").value;

    await fetch(API_CATEGORIAS+"/"+id,{

        method:"DELETE"

    });

    listarCategorias();

}