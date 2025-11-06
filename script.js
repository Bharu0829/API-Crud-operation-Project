
let dataVal = document.getElementById("dataVal");

var divContainer = document.createElement("div");

var form = document.createElement("form");
form.id = "form";
form.onsubmit = SubmitEvent;
form.style.display = "None";


var label2 = document.createElement("label");
label2.innerText = "ID";
label2.style.margin = "4px"
label2.style.fontSize = "25px"
var input2 = document.createElement("input");
input2.style.width = "fit-content"
input2.style.padding = "5px";
input2.style.fontSize = "20px"
input2.style.marginBottom = "10px"
input2.id = "idVal";
form.appendChild(label2);
form.appendChild(input2);

var label3 = document.createElement("label");
label3.innerText = "Name";
var input3 = document.createElement("input");
input3.style.width = "fit-content"
input3.style.padding = "5px";
input3.style.fontSize = "20px"
input3.style.marginBottom = "10px"
input3.id = "nameVal";
form.appendChild(label3);
form.appendChild(input3);

var label4 = document.createElement("label");
label4.innerText = "UserName";
var input4 = document.createElement("input");
input4.style.width = "fit-content"
input4.style.padding = "5px";
input4.style.fontSize = "20px"
input4.style.marginBottom = "10px"
input4.id = "userNameVal";
form.appendChild(label4);
form.appendChild(input4);

var label5 = document.createElement("label");
label5.innerText = "Phone";
var input5 = document.createElement("input");
input5.style.width = "fit-content"
input5.style.padding = "5px";
input5.style.fontSize = "20px"
input5.style.marginBottom = "10px"
input5.id = "phoneVal";
form.appendChild(label5);
form.appendChild(input5);

var label6 = document.createElement("label");
label6.innerText = "Website";
var input6 = document.createElement("input");
input6.style.width = "fit-content"
input6.style.padding = "5px";
input6.style.fontSize = "20px"
input6.style.marginBottom = "10px"
input6.id = "websiteVal";
form.appendChild(label6);
form.appendChild(input6);

var submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.style.padding = "10px";
submitBtn.style.fontSize = "20px";
submitBtn.style.width = "160px"
submitBtn.style.margin = "10px 10px 20px 50px";
submitBtn.style.backgroundColor = "green";
submitBtn.innerText = "Update";
form.appendChild(submitBtn);
divContainer.appendChild(form);
dataVal.appendChild(divContainer);




let table = document.createElement("table");
table.id = "table";
table.style.border = "2px solid black";
table.style.borderRadius = "5px";
table.style.borderCollapse = "collapse";
table.style.textAlign = "center"
var thead = document.createElement("thead");
thead.style.border = "1px solid blue";
var thRow = document.createElement("tr");
thRow.style.fontSize = "30px";


var thVal1 = document.createElement('th');
thVal1.style.border = "2px";
thVal1.textContent = "ID";
thRow.appendChild(thVal1);

var thVal2 = document.createElement('th');
thVal2.textContent = "Name"
thRow.appendChild(thVal2);

var thVal3 = document.createElement('th');
thVal3.textContent = "Username"
thRow.appendChild(thVal3);

var thVal4 = document.createElement('th');
thVal4.textContent = "Phone";
thRow.appendChild(thVal4);

var thVal5 = document.createElement('th');
thVal5.textContent = "Website";
thRow.appendChild(thVal5);

var thVal6 = document.createElement('th');
thVal6.textContent = "Edit";
thRow.appendChild(thVal6);

var thVal7 = document.createElement('th');
thVal7.textContent = "Delete";
thRow.appendChild(thVal7);

thead.appendChild(thRow);

table.appendChild(thead);

var tbody = document.createElement('tbody');
tbody.id = "tbody";
table.appendChild(tbody);
dataVal.appendChild(table);

let arrVal = [];
let indexVal = -1;

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        arrVal = data;
        createTable();
    })
    .catch(error => console.log(error));

function createTable() {
    var tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    var i;
    for (i = 0; i < arrVal.length; i++) {
        createRow(arrVal[i], i)
    }
}

function createRow(user, index) {
    let tbody = document.getElementById("tbody");
    let tRow = document.createElement("tr");
    tRow.style.fontSize = "20px";

    var tdata1 = document.createElement('td');
    tdata1.innerText = user.id;
    tdata1.style.border = "1px solid black";
    tdata1.style.padding = " 5px 20px";
    tdata1.style.textAlign = "center"
    tRow.appendChild(tdata1);

    tRow.appendChild(tdata1);

    var tdata2 = document.createElement('td');
    tdata2.innerText = user.name;
    tdata2.style.border = "1px solid black";
    tdata2.style.padding = " 5px 20px";
    tdata2.style.textAlign = "center"
    tRow.appendChild(tdata2);

    var tdata3 = document.createElement('td');
    tdata3.innerText = user.username;
    tdata3.style.border = "1px solid black";
    tdata3.style.padding = "5px 20px";
    tdata3.style.textAlign = "center"
    tRow.appendChild(tdata3);

    var tdata4 = document.createElement('td');
    tdata4.innerText = user.phone;
    tdata4.style.border = "1px solid black";
    tdata4.style.padding = "5px 20px";
    tdata4.style.textAlign = "center"
    tRow.appendChild(tdata4);

    var tdata5 = document.createElement('td');
    tdata5.innerText = user.website;
    tdata5.style.border = "1px solid black";
    tdata5.style.padding = "5px 20px";
    tdata5.style.textAlign = "center"
    tRow.appendChild(tdata5);

    var tdata6 = document.createElement("td");
    tdata6.style.border = "1px solid black";
    tdata6.style.padding = "5px 20px";
    tdata6.style.textAlign = "center"

    var editBtn = document.createElement("button");
    editBtn.style.fontSize = "20px"
    editBtn.style.padding = "5px";
    editBtn.style.borderRadius = "5px";
    editBtn.style.backgroundColor = "gray"
    editBtn.innerText = "Edit";
    editBtn.onclick = function () {
        indexVal = index;

        document.getElementById("idVal").value = user.id;
        document.getElementById("nameVal").value = user.name;
        document.getElementById("userNameVal").value = user.username;
        document.getElementById("phoneVal").value = user.phone;
        document.getElementById("websiteVal").value = user.website;

        form.style.display = "block";
        form.style.display = "flex"
        form.style.flexDirection = "column";
        form.style.fontSize = "20px"
        form.style.padding = "20px"

    };

    tdata6.appendChild(editBtn);
    tRow.appendChild(tdata6);

    var tdata7 = document.createElement("td");
    tdata7.style.border = "1px solid black";
    tdata7.style.padding = " 5px 20px";
    tdata7.style.textAlign = "center"
    var deleteBtn = document.createElement("button");
    deleteBtn.style.fontSize = "20px"
    deleteBtn.style.borderRadius = "5px";
    deleteBtn.style.padding = "5px";
    deleteBtn.style.backgroundColor = "gray"
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        arrVal.splice(index, 1);
        createTable();
    };
    tdata7.appendChild(deleteBtn);
    tRow.appendChild(tdata7);

    tbody.appendChild(tRow);


}

function SubmitEvent(event) {
    event.preventDefault();

    if (indexVal >= 0) {

        arrVal[indexVal].id = document.getElementById("idVal").value;
        arrVal[indexVal].name = document.getElementById("nameVal").value;
        arrVal[indexVal].username = document.getElementById("userNameVal").value;
        arrVal[indexVal].phone = document.getElementById("phoneVal").value;
        arrVal[indexVal].website = document.getElementById("websiteVal").value;

        createTable();
        form.reset();
        form.style.display = "none";
        indexVal = -1;
    }
}













// var form = document.createElement("form");
// form.onsubmit = SubmitEvent();
// form.style.display = "none";

// var label2 = document.createElement("label");
// label2.innerText = "ID";
// var input2 = document.createElement("input");
// input2.id = "idVal";
// form.appendChild(input2);
// form.appendChild(label2);



// var label3 = document.createElement("label");
// label3.innerText = "Name";
// var input3 = document.createElement("input");
// input3.id = "nameVal";
// form.appendChild(input3);
// form.appendChild(label3);

// var label4 = document.createElement("label");
// label4.innerText = "UserName";
// var input4 = document.createElement("input");
// input4.id = "UserNameVal";
// form.appendChild(input4);
// form.appendChild(label4);

// var label5 = document.createElement("label");
// label5.innerText = "Phone";
// var input5 = document.createElement("input");
// input5.id = "phoneVal";
// form.appendChild(input5);
// form.appendChild(label5);

// var label6 = document.createElement("label");
// label6.innerText = "Website";
// var input6 = document.createElement("input");
// input6.id = "websiteVal";
// form.appendChild(input6);
// form.appendChild(label6);

// var label7 = document.createElement("label");
// label7.innerText = "Address(street / city)";
// var input7 = document.createElement("input");
// input7.id = "addressVal";
// form.appendChild(input7);
// form.appendChild(label7);

// var submitBtn = document.createElement("button");
// submitBtn.type = "submit";
// submitBtn.innerText = "Update";
// form.appendChild(submitBtn);

// document.getElementById("dataVal").appendChild(form);

// fetch("https://jsonplaceholder.typicode.com/users")

//     .then(response => response.json())

//     .then(data => {

//         userData = data;
//         createTable();
//         // const stringVal = JSON.stringify(data);
//     })
//     .catch(error => { console.log(error) });

// // document.getElementById("submit").innerHTML = "Error" + error;








// var table = document.createElement('table');
// // table.style.border = "2px solid blue";
// // table.style.borderCollapse = "collapse";
// // table.style.borderRadius = "10px";
// // table.style.padding = "5px";

// var thead = document.createElement('thead');
// let thRow = document.createElement('tr');

// var thVal1 = document.createElement('th');
// thVal1.textContent = "ID";
// thRow.appendChild(thVal1);

// var thVal2 = document.createElement('th');
// thVal2.textContent = "Name"
// thRow.appendChild(thVal2);

// var thVal3 = document.createElement('th');
// thVal3.textContent = "Username"
// thRow.appendChild(thVal3);

// var thVal4 = document.createElement('th');
// thVal4.textContent = "Phone";
// thRow.appendChild(thVal4);

// var thVal5 = document.createElement('th');
// thVal5.textContent = "Website";
// thRow.appendChild(thVal5);


// var thVal6 = document.createElement('th');
// thVal6.textContent = "Address( street / city )";
// thRow.appendChild(thVal6);

// var thVal6 = document.createElement('th');
// thVal6.textContent = "Edit";
// thRow.appendChild(thVal6);

// var thVal7 = document.createElement('th');
// thVal7.textContent = "Delete";
// thRow.appendChild(thVal7);

// // var thVal7 = document.createElement('th');
// // thVal7.textContent = "Address(city)";
// // thRow.appendChild(thVal7);

// thead.appendChild(thRow);

// table.appendChild(thead);


// var tbody = document.createElement('tbody');


// userData.forEach((user, index) => {

//     var tRow = document.createElement('tr');

//     var tdata1 = document.createElement('td');
//     tdata1.innerText = user.id;
//     tdata1.style.border = "1px solid blue";
//     tdata1.style.padding = "6px";
//     tRow.appendChild(tdata1);

//     var tdata2 = document.createElement('td');
//     tdata2.innerText = user.name;
//     tdata2.style.border = "1px solid blue";
//     tdata2.style.padding = "6px";
//     tRow.appendChild(tdata2);

//     var tdata3 = document.createElement('td');
//     tdata3.innerText = user.username;
//     tdata3.style.border = "1px solid blue";
//     tdata3.style.padding = "6px";
//     tRow.appendChild(tdata3);

//     var tdata4 = document.createElement('td');
//     tdata4.innerText = user.phone;
//     tdata4.style.border = "1px solid blue";
//     tdata4.style.padding = "6px";
//     tRow.appendChild(tdata4);

//     var tdata5 = document.createElement('td');
//     tdata5.innerText = user.website;
//     tdata5.style.border = "1px solid blue";
//     tdata5.style.padding = "6px";
//     tRow.appendChild(tdata5);

//     var tdata6 = document.createElement('td');
//     tdata6.innerText = user.address.street + " / " + user.address.city;
//     tdata6.style.border = "1px solid blue";
//     tdata6.style.padding = "6px";
//     tRow.appendChild(tdata6);

//     var tdata7 = document.createElement('td');
//     var editRow = document.createElement('button');
//     editRow.innerText = "Edit";
//     editRow.onclick = function () {
//         editVal(index);

//     };
//     tdata7.appendChild(editRow);
//     tdata7.style.border = "1px solid blue";
//     tdata7.style.padding = "6px";
//     tRow.appendChild(tdata7);


//     var tdata8 = document.createElement('td');
//     var deleteRow = document.createElement('button');
//     deleteRow.innerText = "Delete";
//     deleteRow.onclick = function () {
//         deleteVal(index);
//     };
//     tdata8.appendChild(deleteRow);
//     tdata8.style.border = "1px solid blue";
//     tdata8.style.padding = "6px";
//     tRow.appendChild(tdata8);

//     // var tdata7 = document.createElement('td');
//     // tdata7.innerText = user.address.city ;
//     // tdata7.style.border = "1px solid blue";
//     // tdata7.style.padding = "6px";
//     // tRow.appendChild(tdata7);

//     tbody.appendChild(tRow);


// });
// table.appendChild(tbody);

// divContainer.appendChild(table);


// //table.innerText = stringVal;





// function editVal(index) {
//     indexVal = index;
//     var user = userData[index];

//     document.getElementById("idVal").value = user.id;
//     document.getElementById("nameVal").value = user.name;
//     document.getElementById("UserNameVal").value = user.username;
//     document.getElementById("phoneVal").value = user.phone;
//     document.getElementById("websiteVal").value = user.website;
//     document.getElementById("addressVal").value = user.address.street + " / " + user.address.city;

//     form.style.display = "block";
// };


// function updateVal() {
//     if (indexVal === -1) return;

//     const updatedUser = {
//         id: document.getElementById("idVal").value,
//         name: document.getElementById("nameVal").value,
//         username: document.getElementById("UserNameVal").value,
//         phone: document.getElementById("phoneVal").value,
//         website: document.getElementById("websiteVal").value,
//         address: {
//             street: document.getElementById("addressVal").value,
//             city: document.getElementById("addressVal").value,
//         }
//     };

//     userData[indexVal] = updatedUser;
//     form.style.display = "none";
//     createTable();
// }

// function deleteVal(index) {
//     userData.splice(index, 1);
//     createTable();
// }






















