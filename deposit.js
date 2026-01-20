//Cuando el documento haya cargado mostrara el saldo total disponible en la pantalla
$(document).ready (
    function () {
        const dineroRestante = parseInt(localStorage.getItem('dineroTotal'));
        $('#montoTotal').text("$ " + dineroRestante.toLocaleString());

        //Se recupera el registro de movimientos y se captura la tabla del menu.
        const registroMovimientos = JSON.parse(localStorage.getItem('movimientos'));
        const tablaD = $("#tablaDeposito").empty();


        if (Object.keys(registroMovimientos).length===0) {
            tablaD.append('<tr><td colspan="5" class="text-center text-muted py-5">No hay depósitos recientes.</td></tr>');
        } else {
            //Se genera un each() para añadir la informacion de los depositos recientes a la tabla.
            $.each(registroMovimientos, function (i, item){
                if (item.isDeposit===1) {
                    tablaD.append(`
                    <tr>
                            <td class="text-success">+${item.monto}</td>
                            <td>${item.fecha}</td>
                            
                    </tr>`
                    );
                }
            });
        }
        
    })

/*La funcion depositar() permite añadir un monto al saldo total para despues mostrarlo en la pagina, 
ademas añade el nuevo monto total al localStorage para poder mostrarlo en otras pantallas */
function depositar() {
    let dineroRestante = parseInt(localStorage.getItem('dineroTotal'));
    let monto = parseInt($("#montoDepositado").val());
    const registroMovimientos = JSON.parse(localStorage.getItem('movimientos'));

    //Se verifica si el monto es mayor a 0 para hacer el deposito, 
    // en caso contraro envia un mensaje de error.
    if (monto>0) {
        //Se hace el descuento al dinero restante.
        dineroRestante += monto;

        //Se genera un objeto que guarda un registro de la transaccion.
        const historial = {
            nombre: "",
            alias: "",
            banco: "",
            fecha: new Date().toLocaleDateString()+" "+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),
            monto: monto,
            isDeposit: 1
        };
        //Se añade el objeto anterior al arreglo registroMovimientos para usarlo más tarde.
        registroMovimientos.push(historial);

        //Se muestra el dinero restante en pantalla.
        $('#montoTotal').text("$ " + dineroRestante.toLocaleString());

        //Se guardan en localStorage el dinero restante y el historial de movimientos.
        localStorage.setItem('dineroTotal', dineroRestante);
        localStorage.setItem('movimientos', JSON.stringify(registroMovimientos));

        //Se captura la tabla para mostrar el historial de depositos.
        const tablaD = $("#tablaDeposito").empty();

        //Se genera un each() para añadir la informacion de los depositos recientes a la tabla.
        $.each(registroMovimientos, function (i, item){
            if (item.isDeposit===1) {
                tablaD.append(`
                <tr>
                        <td class="text-success">+${item.monto}</td>
                        <td>${item.fecha}</td>
                        
                </tr>`
                );
            }
        });

        //Esta linea limpia el campo de texto despues de haber realizado el deposito.
        $("#montoDepositado").val(""); 
    }
    else {
        alert("Por favor, ingrese un monto válido.");
    }
    
}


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