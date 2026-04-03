function redirectToLogin() {
    window.location.href = "login.html";
}




const pw_hide = document.querySelector(".pw_hide"),
            input = document.querySelector("input");
            pw_hide.addEventListener("click", () =>{
                if(input.type == "password"){
                    input.type = "text";
                    pw_hide.classList.replace("fa-eye-slash","fa-eye")
                }
                else{
                    input.type = "password";
                    pw_hide.classList.replace("fa-eye","fa-eye-slash")
                }
            })