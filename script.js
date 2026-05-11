    // OBJECT
    let product = {
        name: "Jollof Rice",
        price: 5000,
        inStock: true
    };
    console.log(product.name);
    console.log(product.price);

    //ARRAY OF PRODUCTS
    let products = [
        {name: "Jollof Rice", price:5000 },
        {name: "Fried Turkey", price:15000 },
        {name: "Salad", price: 3000 }
    ];

    let title = document.getElementById("title");
    let description = document.getElementById("description");
    let button = document.getElementById("btn"); 
    let productList = document.getElementById("product-list");
    let buyBtn = document.getElementById("buyBtn");
    let message = document.getElementById("message");

    //CHANGE CONTENT
    title.textContent = "MOTOBITES";
    description.textContent = "Best meals arrived on time within your budgets";

    //DISPLAY PRODUCTS (DOM MANIPULATION)
    for (let i = 0; i < products.length; i++) {
        let item = document.createElement("li");
        item.textContent = products[i].name + " -₦" + products[i].price;
        productList.appendChild(item);
    }

    // BUTTON INTERACTION 
    button.addEventListener("click", function () {
        title.textContent = "You clicked the button!";
        description.textContent = "You are now interacting with the page"
        console.log("Button clicked");
    });

    //ADD TO CART SIMULATION
    buyBtn.addEventListener("click", function () {
        message.textContent = "Product added to cart!";
    });

    // CHALLENGE:
    button.addEventListener("click", function () {
        let newItem =document.createElement("li");   
        newItem.textContent = "New Product - ₦7000";
        productList.appendChild(newItem);
    });