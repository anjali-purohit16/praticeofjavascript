// let a =document.querySelector("#main");
// a.textContent= "om namah shivaay";
// a.style.textTransform="uppercase";
// let p=document.querySelector("p");
// p.setAttribute("title","har har mahadev")
// p.innerHTML="<i>mahadev</i> raksha karna guide me and thank you for everything i have";
// let i =document.querySelectorAll("li");
// i.forEach(function(val){
//   console.log(val.textContent);
// })
// let inp = document.querySelector("input");
// inp.addEventListener("input",function(info){
//   if(info.data!==null){
//     console.log(info.data)
//   }
// })
// let img =document.querySelector("img");
// console.log(img.src);
// img.setAttribute("src","https://images.unsplash.com/photo-1747227825543-5da2c9f03222?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")
let sel=document.querySelector("select");
let dev =document.querySelector("#device")
sel.addEventListener("change",function(info){
  //console.log(info.target.value)
  dev.textContent =`${info.target.value} Device Selected`;
}) 