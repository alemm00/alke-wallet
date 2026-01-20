//Cuando el documento es cargado muestra el dinero restante, oculta los botones para transferir y añadir contactos, 
// y genera la tabla de contactos.
$(document).ready (
    function () {
        const dineroRestante = parseInt(localStorage.getItem('dineroTotal'));
        $('#montoTotal').text("$ " + dineroRestante.toLocaleString());

        $("#transferirContacto").toggle();
        $("#formContactos").toggle();

        const registroContactos = JSON.parse(localStorage.getItem('contactos'));

        const tabla = $("#tablaHistorial").empty();

        if (Object.keys(registroContactos).length===0) {
            tabla.append('<tr><td colspan="4" class="text-center text-muted py-4">No tienes contactos guardados.</td></tr>');
        }
        else {
            $.each(registroContactos, function (i, item) {
                tabla.append(`
                    <tr>
                            <td>${item.nombre}</td>
                            <td>${item.alias}</td>
                            <td>${item.banco}</td>
                    </tr>`
                    );
            });
        }
    }
);

//Funcion que muestra y oculta los botones y formularios segun corresponda.
function toggleBoton(boton) {
    $(boton).toggle();
    $("#btnTransferir").toggle();
    $("#btnContactos").toggle();
}

//Funcion que limpia los campos de input, se llama al interactuar con un boton para borrar el texto ingresado despues de usarlo
function limpiarCampos(input) {
    $(input).val("");
}

//Al hacer click en el boton de agregar contacto, se genera un historial con la lista de contactos para despues mostrarla en la tabla.
//Se limpian los campos despues de usar los valores de cada input del formulario.
$("#btnAdd").on('click', function () {
    let nombreInput = $("#inputNombre").val();
    let aliasInput = $("#inputAlias").val();
    let bancoInput = $("#inputBanco").val();
    //Verifica que ninguno de los campos este vacio, si lo estan envia un mensaje de error al usuario.
    if (nombreInput=='' || aliasInput=='' || bancoInput=='') {
        alert("Rellene los campos antes de continuar.");
    }
    else {
        //Se recupera el arreglo de contactos.
        const registroContactos = JSON.parse(localStorage.getItem('contactos'));
        //Se crea un objeto nuevo para guardar los valores de los inputs del contacto.
        const contactos = {
            nombre: nombreInput,
            alias: aliasInput,
            banco: bancoInput
        };
        //Se agrega el objeto "contactos" al arreglo recuperado de registro de contactos.
        registroContactos.push(contactos);
        const aliasAC = [];

        const tabla = $("#tablaHistorial").empty();
        
        /*Se genera un each cada vez que se presiona el boton para revisar los datos del contacto añadido 
        y agregarlo a la tabla que se mostrara en pantalla.*/
        $.each(registroContactos, function (i, item) {
            tabla.append(`
                <tr>
                        <td>${item.nombre}</td>
                        <td>${item.alias}</td>
                        <td>${item.banco}</td>
                </tr>`
                );
            aliasAC.push(item.alias);
        });

        


        //Se llama a la funcion limpiarCampos() para limpiar los campos de texto.
        limpiarCampos("#inputNombre");
        limpiarCampos("#inputAlias");
        limpiarCampos("#inputBanco");
        //Se guarda el arreglo de registro de contactos nuevamente en localStorage.
        localStorage.setItem('alias', JSON.stringify(aliasAC));
        localStorage.setItem('contactos', JSON.stringify(registroContactos));
        //Oculta el formulario y muestra nuevamente los botones de "transferir" y "añadir nuevo contacto".
        toggleBoton("#formContactos");
    }

});

//Funcion autcompletar() es llamada cada vez que el usuario entra al campo de texto.
function autocompletar() {
    const aliasAC = JSON.parse(localStorage.getItem('alias'));

    $("#inputContacto").autocomplete({
        source: aliasAC
        },
        {
        autofocus: true,
        delay: 300,
        minLength: 2
    });

    //Esta linea oculta el mensaje de "ayuda" que genera la funcion de autcomplete de JqueryUI.
    $(".ui-helper-hidden-accessible").hide();
}

/*Al hacer click en el boton aceptar en el formulario de transferencias, se verifica si hay suficiente dinero para hacer la transaccion, 
luego se verifica que exista el contacto ingresado; si todo lo anterior es verdadero se hace el descuento de dinero 
y se genera un registro de la transaccion para mostrarla en el historial de movimientos*/
$("#btnSend").on('click', function () {
    //Se recuperan los elementos guardados previamente en el localStorage para su uso posterior.
    const registroContactos = JSON.parse(localStorage.getItem('contactos'));
    const registroMovimientos = JSON.parse(localStorage.getItem('movimientos'));
    let dineroRestante = parseInt(localStorage.getItem('dineroTotal'));
    //Se crean las variables correspondientes a los campos de texto, donde se tomaran los inputs del usuario.
    const inputContacto = $("#inputContacto").val();
    let inputMonto = $("#montoTransferencia").val();
    
    //Se verifica si el monto ingresado es menor al dinero restante en la cuenta.
    if (dineroRestante>=inputMonto && inputMonto>0) {
        //El metodo some() verifica si el contacto ingresado existe en el registro, de ser asi devuelve true.
        const verificarExistencia = registroContactos.some((registroContactos) => registroContactos.alias===inputContacto);
        //Si el metodo antes mencionado es true se genera toda la accion, si no se envia un mensaje de error.
        if (verificarExistencia===true) {
            //Se inicia un each() para poder determinar que persona de la lista de contactos se esta seleccionando, 
            // para posteriormente guardar un registro.
            $.each(registroContactos, function (i, item) {
                //Se verifica que el contacto ingresado sea el mismo que esta en la lista de contactos 
                // para poder generar el registro a bajo ESE nombre.
                if (inputContacto===item.alias) {
                    //Se genera un objeto que guarda el registro de la transaccion.
                    const historial = {
                        nombre: item.nombre,
                        alias: item.alias,
                        banco: item.banco,
                        fecha: new Date().toLocaleDateString()+" "+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),
                        monto: inputMonto,
                        isDeposit:0
                    };
                    //Se añade el objeto anterior al arreglo registroMovimientos para usarlo más tarde.
                    registroMovimientos.push(historial);

                    //Se descuenta el monto ingresado del dinero total restante y se vuelve a mostrar en pantalla.
                    dineroRestante -= inputMonto;
                    $('#montoTotal').text("$ " + dineroRestante.toLocaleString());

                    //Actualiza el saldo restante en el sistema y guarda el registro generado anteriormente.
                    localStorage.setItem('dineroTotal', dineroRestante);
                    localStorage.setItem('movimientos', JSON.stringify(registroMovimientos));
                    
                    //Se limpian los campos de texto para una nueva transferencia.
                    limpiarCampos("#inputContacto");
                    limpiarCampos("#montoTransferencia");

                    //Se esconde el formulario de transferencia y muestra nuevamente los botones de transferencia y añadir contactos.
                    toggleBoton("#transferirContacto");
                }
                
            });
        } else {
            alert("No se encontro el contacto.");
        }
        
    } else {
        alert("Monto insuficiente para hacer una transferencia.");
    }
    
});


/*La funcion redirigir(page) permite saber a donde se movera el usuario 
para mostrar un mensaje con dicha ubicacion, ademas de redirigirlo a la misma. */
function redirigir(page) {
    if(page=="deposit") {
        alert("Redirigiendo a la página de Depósitos.");
        window.location.href = "deposit.html";
    }
    else if(page=="sendMoney") {
        alert("Redirigiendo a la página de Transferencias.");
        window.location.href = "sendmoney.html";
    }
    else if(page=="transactions"){
        alert("Redirigiendo a la página de Historial de transacciones.");
        window.location.href = "transactions.html";
    }
    else {
        alert("Redirigiendo a la página del menú.");
        window.location.href = "menu.html";
    }
} 