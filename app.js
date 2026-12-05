(function () {
  var S = window.STORE;
  function waLink(text) {
    return "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(text);
  }
  function orderText(p, size) {
    return "Hello, I would like to order:\n" + p.name + " (" + p.color + ")\nSize: " + size +
      "\nPrice: " + p.price + " " + S.currency;
  }
  window.__orderText = orderText; window.__waLink = waLink;
  var grid = document.getElementById("grid");
  var productDialog = document.getElementById("productDialog");
  var detailImage = document.getElementById("detailImage");
  var detailName = document.getElementById("detailName");
  var detailColor = document.getElementById("detailColor");
  var detailPrice = document.getElementById("detailPrice");
  var detailSize = document.getElementById("detailSize");
  var selectedProduct = null;

  function showProductDetails(p) {
    selectedProduct = p;
    detailImage.src = p.image;
    detailImage.alt = p.name;
    detailName.textContent = p.name;
    detailColor.textContent = "Color: " + p.color;
    detailPrice.textContent = S.currency + " " + p.price;
    detailSize.replaceChildren();
    p.sizes.forEach(function (size) {
      var option = document.createElement("option");
      option.value = size;
      option.textContent = size;
      detailSize.appendChild(option);
    });
    productDialog.showModal();
  }

  S.products.forEach(function (p) {
    var card = document.createElement("div");
    card.className = "card";
    var preview = document.createElement("button");
    preview.className = "product-preview";
    preview.type = "button";
    preview.setAttribute("aria-label", "View details for " + p.name);

    var imageWrap = document.createElement("div");
    imageWrap.className = "im";
    var image = document.createElement("img");
    image.src = p.image;
    image.alt = p.name;
    imageWrap.appendChild(image);

    var name = document.createElement("h3");
    name.textContent = p.name;
    var price = document.createElement("div");
    price.className = "p";
    price.textContent = S.currency + " " + p.price + " · " + p.color;
    preview.appendChild(imageWrap);
    preview.appendChild(name);
    preview.appendChild(price);
    preview.addEventListener("click", function () { showProductDetails(p); });
    card.appendChild(preview);

    var sizeSelect = document.createElement("select");
    sizeSelect.setAttribute("aria-label", "Size");
    p.sizes.forEach(function (size) {
      var option = document.createElement("option");
      option.value = size;
      option.textContent = size;
      sizeSelect.appendChild(option);
    });
    card.appendChild(sizeSelect);

    var orderButton = document.createElement("button");
    orderButton.className = "btn";
    orderButton.type = "button";
    orderButton.textContent = "Order on WhatsApp";
    orderButton.onclick = function () {
      var size = sizeSelect.value;
      window.open(waLink(orderText(p, size)), "_blank");
    };
    card.appendChild(orderButton);
    grid.appendChild(card);
  });
  for (var i = 0; i < 2; i++) {
    var c = document.createElement("div"); c.className = "card";
    c.innerHTML = '<div class="im soon">coming soon</div>';
    grid.appendChild(c);
  }
  var hero = S.products[0];
  document.getElementById("heroimg").src = hero.image;
  document.getElementById("herotag").textContent = "New: " + hero.name;
  document.getElementById("heroBtn").onclick = function () { document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); };
  var hi = waLink("Hello, I have a question about your products.");
  document.getElementById("wafloat").href = hi;
  document.getElementById("wafoot").href = hi;
  document.getElementById("closeDetails").onclick = function () { productDialog.close(); };
  document.getElementById("detailOrderBtn").onclick = function () {
    if (!selectedProduct) return;
    window.open(waLink(orderText(selectedProduct, detailSize.value)), "_blank");
  };
  productDialog.addEventListener("click", function (event) {
    if (event.target === productDialog) productDialog.close();
  });
})();
