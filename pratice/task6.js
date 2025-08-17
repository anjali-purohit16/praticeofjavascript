let abcd =document.querySelector("#abcd");
let a =document.querySelector(".a");
arr = ["cyan","blue","orange","purple","red"];

abcd.addEventListener("mouseover",function(){
   abcd.style.backgroundColor="yellow";
   a.style.backgroundColor="rgba(40, 168, 33, 1)";
   abcd.style.transition="all 0.8s ease-in-out";
   a.style.transition="all 0.8s ease-in-out";
});

abcd.addEventListener("mouseout",function(){
  abcd.style.backgroundColor="grey";
  a.style.backgroundColor="rgba(51, 19, 66, 1)";
  
});  
// abcd.addEventListener("mousemove",()=>{
//   const index = Math.floor(Math.random() * 5);
//   a.style.backgroundColor=arr[index];
//   a.style.transition="all 0.8s ease-in-out";

// })
// a.addEventListener("mouseover",function(){
//   a.style.backgroundColor="rgb(21, 66, 19)";
// });
// a.addEventListener("mouseout",function(){
//   a.style.backgroundColor="maroon";
// });