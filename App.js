//fetch data and display

let tbody = document.querySelector("tbody");

async function fetchUserData() {
  let data = await window.fetch("./Employee.json", {
    method: "GET",
  });

  let finalData = await data.json();

  finalData?.forEach((v, i) => {
    let { firstName, id, email, phone } = v;

    tbody.innerHTML += `
    <tr>
     <td>${id}</td>
     <td>${firstName}</td>
     <td>${email}</td>
     <td>${phone}</td>
     <td>
       <button class="read" onclick="hendleRead(event,${id})">read</button>
       <button>update</button>
       <button onclick="handleDelete(event,'${id}')">delete</button>
     </td>
    </tr>
        
        `;
  });
}
fetchUserData();

//! display pop up form

let addSpanBtn = document.querySelector(".add-data");
let containerAdd = document.querySelector(".container-add");
let closeBtnAdd = document.querySelector(".fa-xmark");

addSpanBtn.onlclick = (e) => (containerAdd.style.display = "flex");

closeBtnAdd.addEventListener(
  "click",
  (e) => (containerAdd.style.display = "none")
);

//! add the data
let addFormData = document.querySelector(".add-form-data");
addFormData.onsubmit = (e) => {
  e.preventDefault();
  let data = new FormData(addFormData);
  let fD = Object.fromEntries(data);
  addUserData(fD);
};

async function addUserData(formData) {
  await window.fetch("http://localhost:3000/users", {
    method: "POST",
    headers: {
      "Contenet-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });
}


//! read the data
async function readUserData (id){
  let data = await window.fetch(`http:/?localhost:3000/users/${id}`);
  let finalData = await data.json();
  console.log(finalData);
}
let handlRead = (e,id) =>{
  readUserData(id);
}

//! delete the data 
let handleDelete = (e,id) =>{
  console.log(id);
  let res = window.confirm("Are you sure? Do you want to delete.")
  if(res){
    window.fetch(`http://localhost:3000/users/${id}`,{
      method:"DELETE",
    });
    window.location.reload();
  }
}