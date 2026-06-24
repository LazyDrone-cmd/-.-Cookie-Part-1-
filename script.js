const logInput = document.getElementById("login");
const emailInput = document.getElementById("email");
const btn = document.getElementById("btn");

let users = getCookie("users") || [];



btn.addEventListener("click", (e)=>{
    const regEx = [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    ];
    const login = logInput.value;
    const email = emailInput.value;

    let user = {
        login: login,
        email: email
    };

    if(regEx.toLocaleString(email)) {
        document.cookie = "user=" + JSON.stringify(user) + "; path=/"; 
    }
    console.log(document.cookie);
});


function getCookie(name) {
    let cookies = document.cookie.split("; ");

    for(let i = 0; i < cookies.length; i++) {
        let parts = cookies[i].split("=");
        let key = parts[0];
        let value = parts.slice(1).join("=");

        if(key === name) {
            return value;
        }
    }
    return null;
}