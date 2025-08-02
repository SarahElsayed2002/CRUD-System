var nameInput = document.getElementById('ProductName');
var priceInput = document.getElementById('ProductPrice');
var typeInput =document.getElementById('ProductType');
var descInput = document.getElementById('ProductDesc');
var tableBody = document.getElementById('tableBody');
var searchInput = document.getElementById('searchInput');
var updateButton = document.getElementById('updateButton');
var addButton = document.getElementById('addButton');
var nameError = document.getElementById('nameError');
var productList = []
var currentIndex=null
if (localStorage.getItem('products') != null) {
    productList = JSON.parse(localStorage.getItem('products'))
    display();
}


function addProduct() {
    if (validationName()&&validationPrice()&&validationType()&&validationDesc()) {
        var product = {
          name: nameInput.value,
          price: priceInput.value,
          type: typeInput.value,
          desc: descInput.value,
        };
        productList.push(product);
        localStorage.setItem("products", JSON.stringify(productList));
        console.log(productList);

        // clearForm();
        display();
          
 }
}

function clearForm(){
    nameInput.value = '';
    priceInput.value = '';
    typeInput.value = '';
    descInput.value = '';
}

function display() {
    var cartona = '';

    for (var i = 0; i < productList.length; i++){
        
       cartona += ` <tr>
                    <th scope="row">${i + 1}</th>
                    <td>${productList[i].name}</td>
                    <td>${productList[i].price}</td>
                    <td>${productList[i].type}</td>
                    <td>${productList[i].desc}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteProduct(${i})">Delete</button>
                        <button class="btn btn-warning" onclick="setData(${i})">Edit</button>
                    </td>
                  </tr>`;

    }
    tableBody.innerHTML = cartona;
}
function deleteProduct(index) {
    productList.splice(index, 1)
    localStorage.setItem('products',JSON.stringify(productList))
    display();
    
}

function search() {

    var searchValue=searchInput.value.toLowerCase();
    var cartona = ''
    var term='';
    for (var i = 0; i < productList.length; i++) {
         term=productList[i].name.toLowerCase()
        if (term.includes(searchValue)) {
            cartona += ` <tr>
            <th scope="row">${i + 1}</th>
            <td>${productList[i].name}</td>
            <td>${productList[i].price}</td>
            <td>${productList[i].type}</td>
            <td>${productList[i].desc}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteProduct(${i})">Delete</button>
                <button class="btn btn-warning">Edit</button>
            </td>
          </tr>`;

        }
    }
    tableBody.innerHTML = cartona;
    
    
}


function setData(index) {
    currentIndex = index;

    nameInput.value = productList[index].name;
    priceInput.value = productList[index].price;
    typeInput.value = productList[index].type;
    descInput.value = productList[index].desc;
    updateButton.classList.replace('d-none', 'd-block');
    addButton.classList.replace('d-block', 'd-none');
}
function updateProduct() {
    var product = {
        name: nameInput.value,
        price: priceInput.value,
        type: typeInput.value,
        desc: descInput.value,
    }
    productList.splice(currentIndex, 1, product)
    localStorage.setItem('products',JSON.stringify(productList))
    display();
    currentIndex = null;
    addButton.classList.replace("d-none", "d-block");
    updateButton.classList.replace("d-block", "d-none");
    clearForm() 
  


}
// localStorage.setItem('k', 'ay 7aga')
// console.log(localStorage.getItem("k"));
// localStorage.removeItem('k')
// localStorage.clear()

function validationName() {
    var regex = /^[A-Z][a-z]{3,8}$/;
    var text = nameInput.value;
    var result = regex.test(text);//true or false
    if (result) {
        nameError.classList.add('d-none');
        nameInput.classList.add("is-valid");
        nameInput.classList.remove("is-invalid");
        return true;
    }
    else {
        nameError.classList.remove('d-none');
        nameInput.classList.add("is-invalid");
        nameInput.classList.remove("is-valid");

        return false;
    }
    
    
    
}
function validationPrice() {
    var regex = /^(1000|[1-9][0-9]{3}|10000)$/;
    var text = priceInput.value;
    var result = regex.test(text);
    if (result) {
        priceError.classList.add('d-none');
        priceInput.classList.add("is-valid");
        priceInput.classList.remove("is-invalid");
        return true;
    }
    else {
        priceError.classList.remove('d-none');
        priceInput.classList.add("is-invalid");
        priceInput.classList.remove("is-valid");

        return false;
    }
    
    
    
    
}
function validationType() {
    var regex = /^(Mobile|Screen|Watch)$/;
    var text = typeInput.value;
    var result = regex.test(text);
    if (result) {
        typeError.classList.add('d-none');
        typeInput.classList.add("is-valid");
        typeInput.classList.remove("is-invalid");
        return true;
    }
    else {
        typeError.classList.remove('d-none');
        typeInput.classList.add("is-invalid");
        typeInput.classList.remove("is-valid");

        return false;
    }
    
    
    
    
}
function validationDesc() {
    var regex =/^[a-z ]{20,500}$/;
    var text = descInput.value;
    var result = regex.test(text);
    if (result) {
        descError.classList.add('d-none');
        descInput.classList.add("is-valid");
        descInput.classList.remove("is-invalid");
        return true;
    }
    else {
        descError.classList.remove('d-none');
        descInput.classList.add("is-invalid");
        descInput.classList.remove("is-valid");

        return false;
    }
    
    
    
    
}



// var str = "hello"
// console.log(str.replaceAll("l", "H"));