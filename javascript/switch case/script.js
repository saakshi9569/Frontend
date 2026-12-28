const PRICE=50000;
const MAX_QUANTITY=10;
let quantity=1;
let appliedCoupon = "";

function calculateDiscount(subtotal){
    switch(appliedCoupon){
        case "SAVE10":
            return Math.round(subtotal * 0.10);
        case "SAVE20":
            return Math.round(subtotal * 0.20);
        case "FLAT500": 
            return Math.min(500, subtotal);
        default:
            return 0;
    }
}

function render() {
    const subtotal = PRICE * quantity;
    const discount = calculateDiscount(subtotal);
    const total = subtotal-discount;

    document.getElementById("quantity").textContent= quantity;
    document.getElementById("item-total").textContent=subtotal;
    document.getElementById("subtotal").textContent=subtotal;
    document.getElementById("discount").textContent=discount > 0 ? "-" + discount : 0;
    document.getElementById("final-total").textContent= total;

    const isEmpty = quantity === 0;
    document.getElementById("product").hidden=isEmpty;
    document.getElementById("empty-cart").hidden=!isEmpty;
    document.getElementById("checkout-btn").disabled=isEmpty;
}

function updateCart(action) {
    switch(action) {
        case "increase":
            if(quantity < MAX_QUANTITY) {
                quantity++;
            } else {
                showMessage("You can buy up to " + MAX_QUANTITY + "items at a time.", "error");
            }
            break;
        case "decrease":
            if(quantity > 1){
                quantity--;
            }
            break;
        case "remove":
            quantity = 0;
            appliedCoupon="";
            document.getElementById("coupon").value = "";
            showMessage("", "");
            break;
        case "restore":
            quantity = 1;
            break;
        default:
            console.warn("UNknown action:",action);
    }
    render();
}

function applyCoupon(){
    const code = document.getElementById("coupon").value.trim().toUpperCase();
    if(quantity === 0){
        showMessage("Add an item to your cart first", "error");
        return;
    }

    switch (code) {
        case "SAVE10":
            appliedCoupon = code;
            showMessage("SAVE10 applied: 10% off.", "success");
            break;
        case "SAVE20":
            appliedCoupon = code;
            showMessage("SAVE10 applied: 20% off.", "success");
            break;
        case "FLAT500":
            appliedCoupon = code;
            showMessage("FLAT500 applied: ₹500 off.", "success");
            break;
        case "":
            appliedCoupon = code;
            showMessage("Enter a coupon code.", "success");
            break;
        default:
            appliedCoupon = "";
            showMessage("That coupon code isn't valid.", "error");
    }
    render();
}

function showMessage(text, type){
    const message = document.getElementById("coupon-message");
    message.textContent = text;
    message.className = type;
}

function checkout(){
    if (quantity === 0) return;
    const total = document.getElementById("final-total").textContent;
    alert("Thank you! Your order total is "+ total + ".");
}

render();
