(function () {
  var store = window.STORE;
  var productId = new URLSearchParams(window.location.search).get("id");
  var product = store.products.find(function (item) { return item.id === productId; });

  function waLink(text) {
    return "https://wa.me/" + store.whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  document.getElementById("productWhatsApp").href = waLink(
    "Hello, I have a question about your products."
  );

  if (!product) {
    document.getElementById("productContent").hidden = true;
    document.getElementById("productNotFound").hidden = false;
    document.title = "Product Not Found | Samira Maternity Wear";
    return;
  }

  document.title = product.name + " | Samira Maternity Wear";
  var image = document.getElementById("detailImage");
  image.src = product.image;
  image.alt = product.name;
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailColor").textContent = "Color: " + product.color;
  document.querySelector(".product-page__description").textContent =
    product.description || "Soft, comfortable maternity wear designed for every stage.";
  document.querySelector(".product-page__eyebrow").textContent = "Product details";
  document.querySelector('label[for="detailSize"]').textContent = "Size";
  document.getElementById("detailOrderBtn").textContent = "Order on WhatsApp";
  document.getElementById("detailPrice").textContent = store.currency + " " + product.price;

  var sizeSelect = document.getElementById("detailSize");
  product.sizes.forEach(function (size) {
    var option = document.createElement("option");
    option.value = size;
    option.textContent = size;
    sizeSelect.appendChild(option);
  });

  document.getElementById("detailOrderBtn").onclick = function () {
    var message = "Hello, I would like to order:\n" + product.name + " (" + product.color + ")" +
      "\nSize: " + sizeSelect.value +
      "\nMy weight and pregnancy month: " +
      "\nPrice: " + product.price + " " + store.currency;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };
})();
