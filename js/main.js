// Logica de Products
const inputnombre= document.querySelector("#nombre"),
inputdescripcion= document.querySelector("#descripcion"),
inputprecio= document.querySelector("#precio"),
inputcategoria= document.querySelector("#categoria"),
inputimg= document.querySelector("#img"), 
btnAgregar= document.querySelector("#btnAgregar"),
contenedor=document.querySelector("#contenedor");
const formp=document.querySelector("#formProduct");

const products=[];

function producto(nombre,descripcion,precio,categoria,img){
    this.nombre=nombre;
    this.descripcion=descripcion;
    this.precio=precio;
    this.categoria=categoria;
    this.img=img;
}


function guardarProducto(producto){
    return products.push(producto);
}



function createCard(){
    contenedor.innerHTML = "";
    products.forEach(prod => {
        const {nombre,descripcion,precio,categoria,img} = prod;
        const col=document.createElement("div");
        col.className="card";
        col.innerHTML=`
            <div class="product">
            <h2>Nombre del Producto:</h2>
            <p>${nombre}</p>
            <img src="${img}" alt="${nombre}">
            <p>Precio:</p>
            <p>${precio}</p>
            <p>Categoría: </p>
            <p>${categoria}</p>
            <p>Descripción: </p>
            <p>${descripcion}</p>
            </div>`;
        contenedor.appendChild(col);
    });
};

btnAgregar.addEventListener("click", (e)=>{
    e.preventDefault();
    const archivoimg=inputimg.files[0];
    if(!archivoimg){
        alert("Por favor, cargue una imagen.");
        return; 
    }

    const urltemp=URL.createObjectURL(archivoimg);
    


    const newprdct= new producto(
        inputnombre.value,
        inputdescripcion.value,
        inputprecio.value,
        inputcategoria.value,
        urltemp
    );
    guardarProducto(newprdct);
    createCard();
    formp.reset();
});


