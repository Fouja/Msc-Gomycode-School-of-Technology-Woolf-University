// Select all buttons
var plusBtns = document.querySelectorAll(".fa-plus-circle");
var minusBtns = document.querySelectorAll(".fa-minus-circle");
var deleteBtns = document.querySelectorAll(".fa-trash-alt");
var heartBtns = document.querySelectorAll(".fa-heart");

// Update the total price
function updateTotal() {
  var prices = document.querySelectorAll(".unit-price");
  var quantities = document.querySelectorAll(".quantity");
  var total = 0;

  for (var i = 0; i < prices.length; i++) {
    total += parseInt(prices[i].innerText) * parseInt(quantities[i].innerText);
  }

  document.querySelector(".total").innerText = total + " $";
}

// Plus button: increase quantity
for (let i = 0; i < plusBtns.length; i++) {
  plusBtns[i].addEventListener("click", function () {
    var quantity = this.nextElementSibling;
    quantity.innerText = Number(quantity.innerText) + 1;
    updateTotal();
  });
}

// Minus button: decrease quantity (minimum 0)
for (let i = 0; i < minusBtns.length; i++) {
  minusBtns[i].addEventListener("click", function () {
    var quantity = this.previousElementSibling;
    if (Number(quantity.innerText) > 0) {
      quantity.innerText = Number(quantity.innerText) - 1;
      updateTotal();
    }
  });
}

// Delete button: remove product
for (let i = 0; i < deleteBtns.length; i++) {
  deleteBtns[i].addEventListener("click", function () {
    this.closest(".card").parentElement.remove();
    updateTotal();
  });
}

// Heart button: like / unlike
for (let i = 0; i < heartBtns.length; i++) {
  heartBtns[i].addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
}
