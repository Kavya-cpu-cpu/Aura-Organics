let cartButtons = document.querySelectorAll(".add-cart");

let cartCount = 0;

let cartDisplay = document.getElementById("cart-count");

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        cartCount++;

        cartDisplay.innerText = cartCount;

        alert("Product added to cart 🛒");

    });

});

let removeButtons = document.querySelectorAll(".remove-item");

removeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let cartItem = button.closest(".cart-product");

        cartItem.remove();

    });

});

let searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let filterValue = searchInput.value.toLowerCase();

        let products = document.querySelectorAll(".product-item");

        products.forEach(function(product){

            let productName = product.innerText.toLowerCase();

            if(productName.includes(filterValue)){

                product.style.display = "block";

            }

            else{

                product.style.display = "none";

            }

        });

    });

}

let darkModeButton = document.getElementById("darkModeToggle");

if(darkModeButton){

    darkModeButton.addEventListener("click", function(){

        document.body.classList.toggle("dark-mode");

    });

}

let increaseButtons = document.querySelectorAll(".increase");

let decreaseButtons = document.querySelectorAll(".decrease");

increaseButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let quantityElement = button.parentElement.querySelector(".quantity");

        let quantity = parseInt(quantityElement.innerText);

        quantity++;

        quantityElement.innerText = quantity;

        updateTotal();

    });

});


decreaseButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let quantityElement = button.parentElement.querySelector(".quantity");

        let quantity = parseInt(quantityElement.innerText);

        if(quantity > 1){

            quantity--;

            quantityElement.innerText = quantity;

            updateTotal();

        }

    });

});

function updateTotal(){

    let quantities = document.querySelectorAll(".quantity");

    let subtotal = 0;

    quantities.forEach(function(item){

        let quantity = parseInt(item.innerText);

        let price = parseInt(item.dataset.price);

        subtotal += quantity * price;

    });

    document.getElementById("subtotal").innerText = "₹" + subtotal;

    let total = subtotal + 99;

    document.getElementById("total").innerText = "₹" + total;

}