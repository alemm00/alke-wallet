//Funcion para generar el inicio de sesion y redireccionar a la pantalla de menu principal
$('#formLogin').on('submit',
    function(e){
        e.preventDefault();
        if($('#email').val()=="usuario123@gmail.com" && $('#pass').val()=="1234"){
            const dinero = 60000;
            localStorage.setItem('dineroTotal', dinero);
            const registroMovimientos = [];
            localStorage.setItem('movimientos', JSON.stringify(registroMovimientos));
            const registroContactos = [];
            localStorage.setItem('contactos', JSON.stringify(registroContactos));
            setTimeout(()=>{window.location.href='menu.html'});
        }
        else{
            alert("Datos incorrectos");
        }
        
    }
)