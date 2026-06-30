// let cart= 0;
// const cartCount= document.getElementById("cart-count");
// const buttons= document.querySelectorAll("button");
// buttons.forEach(button=> {
//     button.addEventListener("click",function() {
//         cart++;
//         cartCount.innerText= cart;
//         alert("Product added to cart!");
//     });
// });
function searchProducts() {
    alert("Searching...");
    let input = document.getElementById("search").value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.querySelector("h2").innerText.toLowerCase();

        if(name.includes(input)){
            product.style.display = "";
        }
        else{
            product.style.display = "none";
        }
    });
}
function addToCart(id){
    fetch(`/add/${id}`)
        .then(response => response.text())
        .then(data => {
            alert(data);
            updateCart();
        });
}
function updateCart(){
    fetch("/cart")
        .then(response => response.json())
        .then(data => { document.getElementById("cart-count").innerText = data.length;
        });
}
updateCart();
function clearCart() {
    fetch("/clear")
        .then(response => response.text())
        .then(data => {
            alert(data);
            updateCart();
        });
}
function placeOrder() {
    alert("Order placed successfully!");
}
function login() {
    alert("Login successful!");
}

function register() {
    alert("Registration successful!");
}