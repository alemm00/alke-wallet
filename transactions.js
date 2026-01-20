$(document).ready(
    function () {
        const registroMovimientos = JSON.parse(localStorage.getItem('movimientos'));
        const tablaM = $("#tablaMovimientos").empty();
        
        if (Object.keys(registroMovimientos).length===0) {
            tablaM.append('<tr><td colspan="5" class="text-center text-muted py-5">No hay movimientos recientes.</td></tr>');
        }
        else {
            
            //Se genera un each() para añadir la informacion del registro a la tabla que se muestra en pantalla, 
            // dependiendo si es una transferencia o un deposito.
            $.each(registroMovimientos, function (i, item){
            if (item.isDeposit===0) {
                tablaM.append(`
                <tr>
                        <td>${item.nombre}</td>
                        <td>${item.banco}</td>
                        <td>Transferencia</td>
                        <td class="text-danger">-${item.monto}</td>
                        <td>${item.fecha}</td>
                </tr>`
                );
            } else {
                tablaM.append(`
                    <tr>
                            <td>-${item.nombre}</td>
                            <td>-${item.banco}</td>
                            <td>Depósito</td>
                            <td class="text-success">+${item.monto}</td>
                            <td>${item.fecha}</td>
                            
                    </tr>`
                    );
                }
            });
        }
        
        
    }
)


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