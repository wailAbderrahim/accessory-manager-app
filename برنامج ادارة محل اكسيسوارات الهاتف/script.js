let products = [];
let storedData = localStorage.getItem("Products");
let globben = 0;
let mode = "create";
let temp;
if (storedData) {
  products = JSON.parse(storedData);
  renderHtml();
  calculateBigBenifit();
}

function calculateBigBenifit() {
  globben = 0;
  for (let product of products) {
    globben += parseFloat(product.benifit);
  }
  updateHero();
}

function updateHero() {
  document.getElementById("hero").innerHTML = `${globben.toFixed(
    2
  )} DA : الفائدة الاجمالية `;
}

function calculatePrice() {
  if (document.getElementById("product-gros-price").value === "") {
    document.getElementById("product-detail-price").value = "";
  } else {
    document.getElementById("product-detail-price").value = (
      1.7 * document.getElementById("product-gros-price").value
    ).toFixed(2);
  }
}
function calculeBenifit(detail, gros) {
  return detail - gros;
}

function createProduct() {
  let productName = document.getElementById("product-name").value;
  let productType = document.getElementById("product-type").value;
  let productGrosPrice = document.getElementById("product-gros-price").value;
  let productDetailePrice = document.getElementById(
    "product-detail-price"
  ).value;
  let now = new Date();
  let yeear = now.getFullYear();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let date = `${yeear}-${month}-${day}-${hour}:${minutes}`;
  let product = {
    productName: productName,
    productType: productType,
    productGrosPrice: productGrosPrice,
    productDetailePrice: productDetailePrice,
    date: date,
    benifit: calculeBenifit(productDetailePrice, productGrosPrice).toFixed(2),
  };

  if (mode === "create") {
    if (productName != "" && productType != "" && productGrosPrice != "") {
      products.push(product);
      localStorage.setItem("Products", JSON.stringify(products));
      renderHtml();
      calculateBigBenifit();
      document.getElementById("product-name").value = "";
      document.getElementById("product-type").value = "";
      document.getElementById("product-gros-price").value = "";
      calculatePrice();
    } else {
      window.alert("please fill the inputs");
    }
  } else {
    products[temp] = product;
    localStorage.setItem("Products", JSON.stringify(products));
    renderHtml();
    mode = "create";
    document.getElementById("creeat-product-button").innerHTML = "اظافة";
    document.getElementById("product-name").value = "";
    document.getElementById("product-type").value = "";
    document.getElementById("product-gros-price").value = "";
    calculatePrice();
  }
}

function updateProduct(j) {
  let product = products[j];
  document.getElementById("product-name").value = product.productName;
  document.getElementById("product-type").value = product.productType;
  document.getElementById("product-gros-price").value =
    product.productGrosPrice;
  calculatePrice();
  document.getElementById("creeat-product-button").innerHTML = "تعديل";
  mode = "update";
  temp = j;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

function deleteProduct(i) {
  products.splice(i, 1);
  localStorage.setItem("Products", JSON.stringify(products));
  renderHtml();
  calculateBigBenifit();
}

function renderHtml() {
  let table = document.getElementById("info-table");
  table.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    let content = `   
            <tr>
              <td>${i}</td>
              <td>${products[i].productName}</td>
              <td>${products[i].productType}</td>
              <td>${products[i].productGrosPrice} DA</td>
              <td>${products[i].productDetailePrice} DA</td>
              <td>${products[i].benifit} DA</td>
              <td>${products[i].date}</td>
              <td class="operation"> 
                <button class="update-btn" onclick="updateProduct(${i})"> تعديل</button>
                <button class="delete-btn" onclick = "deleteProduct(${i})"> حذف </button>
              </td>
            
            </tr>`;
    table.innerHTML += content;
  }
}

function searchForProduct() {
  let searchInput = document.getElementById("search input");
  let product;
  let table = document.getElementById("info-table");
  table.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    product = products[i];
    if (
      product.productName.includes(searchInput.value) ||
      product.productType.includes(searchInput.value)
    ) {
      let content = `   
            <tr>
              <td>${i}</td>
              <td>${products[i].productName}</td>
              <td>${products[i].productType}</td>
              <td>${products[i].productGrosPrice} DA</td>
              <td>${products[i].productDetailePrice} DA</td>
              <td>${products[i].benifit} DA</td>
              <td>${products[i].date}</td>
              <td class="operation"> 
                <button class="update-btn" onclick="updateProduct(${i})"> تعديل</button>
                <button class="delete-btn" onclick = "deleteProduct(${i})"> حذف </button>
              </td>
            
            </tr>`;
      table.innerHTML += content;
    }
  }
}
