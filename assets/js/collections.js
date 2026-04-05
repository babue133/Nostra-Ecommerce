// Search functionality
document.getElementById("searchInput").addEventListener("keyup", function () {
  let searchValue = this.value.toLowerCase();
  let products = document.querySelectorAll(".product-item");

  products.forEach(product => {
    let productName = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = productName.includes(searchValue) ? "block" : "none";
  });
});

// Filter functionality
document.getElementById("filterSelect").addEventListener("change", function () {
  let filterValue = this.value;
  let products = document.querySelectorAll(".product-item");

  products.forEach(product => {
    if (filterValue === "all" || product.dataset.category === filterValue) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});
