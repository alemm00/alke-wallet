//Cuando el documente haya cargado, llamara a la funcion pantallaMenu() para mostrar el saldo total
$(document).ready (
    function () {
        pantallaMenu();

        //Se recupera el registro de movimientos y se captura la tabla del menu.
        const registroMovimientos = JSON.parse(localStorage.getItem('movimientos'));
        const tablaMenu = $("#tablaMenu").empty();

        if (Object.keys(registroMovimientos).length===0) {
            tablaMenu.append('<tr><td colspan="5" class="text-center text-muted py-5">No hay movimientos recientes.</td></tr>');
        } else {
            //Se usa un each() para agregar a la tabla la informacion de los ultimos movimientos, dependiendo si es una transferencia o un deposito.
            $.each(registroMovimientos, function (i, item){
                if (item.isDeposit===0) {
                    tablaMenu.append(`
                    <tr>
                            <td>${item.fecha}</td>
                            <td>${item.nombre}</td>
                            <td class="text-danger">-${item.monto}</td>
                    </tr>`
                    );
                } else {
                    tablaMenu.append(`
                        <tr>
                                <td>${item.fecha}</td>
                                <td>-${item.nombre}</td>
                                <td class="text-success">+${item.monto}</td>
                                
                        </tr>`
                        );
                }
            });
        }
         
    }
)

//La funcion pantallaMenu() muestra el saldo restante de la cuenta cada vez que se carga la página
function pantallaMenu() {
    const dineroRestante = parseInt(localStorage.getItem('dineroTotal'));
    $('#montoTotal').text("$ " + dineroRestante.toLocaleString());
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
    else {
        alert("Redirigiendo a la página de Historial de transacciones.");
        window.location.href = "transactions.html";
    }
} 

//Funcion logout() para poder cerrar sesion y volver a la pagina de login
function logout() {
    alert("Cerrando sesión.");
    localStorage.clear();
    window.location.href = "login.html";
}