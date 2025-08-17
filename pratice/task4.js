let inp =document.querySelector("#inp");
let s="";
inp.addEventListener("input",function(info){
  if(info.data===" ")
  {
    console.log(s);
    s=""
  }
  if(info.data===null){
    console.log("");
  }
  else{
    s+=info.data;
  }
  
})