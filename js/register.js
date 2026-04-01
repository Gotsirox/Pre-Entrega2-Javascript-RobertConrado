//Logica de Register

const inputUserRegister = document.querySelector("#userRegister");
const inputPassRegister = document.querySelector("#passRegister");
const FormRegister = document.querySelector("#formRegister");
const btnRegister = document.querySelector("#btnRegister");

let allUsers =JSON.parse(localStorage.getItem("users")) || [];


class User{
    constructor (user,password){
        this.user=user;
        this.password=password;
    }
}

function LSSave(arr){
    return localStorage.setItem("users",JSON.stringify(arr));
}

FormRegister.addEventListener("submit",(e)=>{
    e.preventDefault();
    const newUser= new User (inputUserRegister.value,inputPassRegister.value);
    allUsers.push(newUser);
    LSSave(allUsers);
    FormRegister.reset();
    window.location.href='../index.html';
});


