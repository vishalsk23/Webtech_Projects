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
