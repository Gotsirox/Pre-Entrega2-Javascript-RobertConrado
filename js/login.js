//logica de Inicio de sesion

const inputUserLogin = document.querySelector("#userLogin");
const inputPassLogin = document.querySelector("#passLogin");
const FormLogin = document.querySelector("#formLogin");
const btnLogin = document.querySelector("#btnLogin");




//Inicio de sesion 
function loginUser(allUsers){
    const UserFound=allUsers.find(allUsers=>{
        return allUsers.user === inputUserLogin.value && allUsers.password === inputPassLogin.value
    })
    if(UserFound){
        window.location.href='../pages/products.html';
    }else{
        const asd=allUsers.find(allUsers=>{
        return allUsers.user === inputUserLogin.value
    })
        if(asd){
        document.querySelector("#msgError").innerText =
       "Contrasña no encontrada.";}
       else{
         document.querySelector("#msgError").innerText =
       "Usuario no encontrado.";}
       }
    
};

function RecoveryLS(){
    return JSON.parse(localStorage.getItem("users"));
}

const usersLS=RecoveryLS();


FormLogin.addEventListener("submit",(e)=>{
    e.preventDefault();
    loginUser(usersLS);
    FormLogin.reset();
});