// Product Filter Function
function filterProducts(category, clickedBtn) {

  // Get all product cards
  const products = document.querySelectorAll(".row");

  // Get all filter buttons
  const buttons = document.querySelectorAll(".filter-btn");

  // Remove active class from all buttons
  buttons.forEach(btn => btn.classList.remove("active"));

  // Add active class to clicked button
  if (clickedBtn) {
    clickedBtn.classList.add("active");
  }

  // Show / hide products based on category
  products.forEach(product => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

// Optional: Run once when page loads (show all products)
document.addEventListener("DOMContentLoaded", () => {
  filterProducts("all");
});
