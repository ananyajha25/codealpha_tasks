function register() {

    let name = document.getElementById("name").value;

    if(name == ""){
        alert("Please fill all fields.");
    }
    else{
        alert("Registration Successful!");
        window.location.href = "login.html";
    }
}

function login() {

    alert("Login Successful!");

    window.location.href = "index.html";
}