let btn =document.querySelector("#btn");
let fileinp=document.querySelector("#fileinp");
btn.addEventListener("click",function(){
  fileinp.click(); //call the next event function
})

fileinp.addEventListener("change",function(info){
  // console.log(info)
  let file =info.target.files[0];
  if(file){
    btn.textContent=file.name;
  }
})