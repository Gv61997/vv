// let jsonData;
// window.addEventListener('load',()=>{
//     fetch("data1.json")
//     .then((res)=>(res.json())
//     .then((data)=>(jsonData=data))
//     .catch((err)=>console.log(err)));
// });
// let inputEl =document.querySelector("input");
// let buttonEl=document.querySelector("button");
// let headingEl=document.querySelector("h2");

// buttonEl.addEventListener("click",()=>{
//     let value=inputEl.value;
//     let id=Number(value);
//     let user=jsonData.find(item=>item.id==id);
//     if(user) headingEl.textContent=user.product;
//     else headingEl.textContent="not found"


// })
let jsonData;
window.addEventListener('load', () => {
    fetch(data1.json)
        .then(res => res.json())
        .then(data => jsonData = data)
        .catch(err => console.log(err));
});

let inputEl = document.querySelector("input");
let buttonEl = document.querySelector("button");
let headingEl = document.querySelector("h2");

buttonEl.addEventListener("click", () => {
    let value = inputEl.value;
    let id = Number(value);
    let user = jsonData.find(item => item.id == id);
    if (user) headingEl.textContent = user.product;
    else headingEl.textContent = "not found";
});