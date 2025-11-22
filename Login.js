const usuarioSocio = "chechere";
const keyword = "socio123";

function validarLogin(){
    let resets = 3;

    while(resets > 0){
        const LoginName = prompt (`Ingrese su usuario`);
        const LoginKeyword = prompt (`Ingrese su contraseña`);

        if (LoginName === usuarioSocio && LoginKeyword === keyword){
            console.log("¡Bienvenido socio!");
            console.log("Tomese un cafe mientras lo redirigimos a la pagina principal 👍☕");
            break;
        } else {
            resets--;
        if(resets > 0){
            alert(`Nombre de usuario o contraseña incorrectos. Haz realizado ${3 - resets} intentos, de 3. La buena socio 👍`);
        }else{
            alert(`Has agotado todos los intentos, usuario bloqueado temporalmente.`);
            }
        }
    }
}
validarLogin();
