// SELECCIÓN DE ELEMENTOS 

// ========================== 

const inputUsuario = document.getElementById("usuario"); 

const inputPassword = document.getElementById("password"); 

const botonLogin = document.getElementById("btnLogin"); 

const resultado = document.getElementById("resultado"); 
 

const seccionProductos = document.getElementById("productos"); 

const inputProducto = document.getElementById("producto"); 

const inputCantidad = document.getElementById("cantidad"); 

const botonAgregar = document.getElementById("btnAgregar"); 

const listaProductos = document.getElementById("listaProductos"); 

 

// ========================== 

// CREDENCIALES 

// ========================== 

const usuarioCorrecto = "admin"; 

const passwordCorrecto = "1234"; 

 

let intentos = 0; 

const maxIntentos = 3; 

 

// ========================== 

// FUNCIÓN LÓGICA LOGIN 

// ========================== 

function validarLogin(usuario, password) { 

    return usuario === usuarioCorrecto && password === passwordCorrecto; 

    

} 

 

// ========================== 

// EVENTO LOGIN 

// ========================== 

botonLogin.addEventListener("click", function () { 

 

    if (intentos >= maxIntentos) { 

        resultado.textContent = "Usuario bloqueado. Ha superado el número de intentos."; 

        return; 

    } 

 

    const usuario = inputUsuario.value; 

    const password = inputPassword.value; 

 

    if (validarLogin(usuario, password)) { 

        resultado.textContent = "¡Bienvenido al sistema!"; 

         console.log("¡Bienvenido al sistema!");

        seccionProductos.style.display = "block"; 

    } else { 

        intentos++; 

 

        if (intentos < maxIntentos) { 

            resultado.textContent = `Datos incorrectos. Intento ${intentos} de ${maxIntentos}.`; 

                console.log(`Datos incorrectos. Intento ${intentos} de ${maxIntentos}.`);

        } else { 

            resultado.textContent = "Usuario bloqueado. Ha superado el número de intentos."; 

                 console.log("Usuario bloqueado. Ha superado el número de intentos.");

        } 

    } 

}); 

 

// ========================== 

// EVENTO AGREGAR PRODUCTO 

// ========================== 

botonAgregar.addEventListener("click", function () { 

 

    const nombreProducto = inputProducto.value; 

    const cantidadProducto = inputCantidad.value; 

 

    if (nombreProducto === "" || cantidadProducto === "") { 

        alert("Debe completar todos los campos."); 

        return; 

    } 

 

    // Crear elemento dinámico 

    const item = document.createElement("li"); 

    item.textContent = `Producto: ${nombreProducto} | Cantidad: ${cantidadProducto}`; 

    console.log("Producto agregado");
 

    listaProductos.appendChild(item); 
    

 

    // Limpiar campos 

    inputProducto.value = ""; 

    inputCantidad.value = ""; 

}); 