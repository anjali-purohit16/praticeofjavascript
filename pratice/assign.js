let users = [
  {
    name: "Anjali Purohit",
    pic: "https://images.unsplash.com/photo-1682687219612-b12805df750d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Silent chaos in a loud world | Not for everyone"
  },
  {
    name: "Anju Panwar",
    pic: "https://images.unsplash.com/photo-1682687220363-35e4621ed990?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
    bio: "Waves in my mind, calm on my face"
  },
  {
    name: "Meera Verma",
    pic: "https://images.unsplash.com/photo-1662472613692-de85ccca37fa?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
    bio: "Moon child | Dreaming awake"
  },
  {
    name: "Rudra Raj",
    pic: "https://images.unsplash.com/photo-1674467262546-d4e5fb3bb3b9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
    bio: "Fire in my soul, ice in my veins"
  },
  {
    name: "Tanya Sharma",
    pic: "https://images.unsplash.com/photo-1752481445093-ee346cf62c95?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
    bio: "Scribbler of chaos, lover of sunsets"
  },
  {
    name: "Vihaan Rao",
    pic: "https://images.unsplash.com/photo-1753189198501-307a6accabdf",
    bio: "Sky above, mind beyond"
  },
  {
    name: "Ira Kulkarni",
    pic: "https://images.unsplash.com/photo-1752524722694-e0976575a993?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",
    bio: "Poetry in pixels, silence in storms"
  },
  {
    name: "Dev Mehta",
    pic: "https://images.unsplash.com/photo-1683009427540-c5bd6a32abf6?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D",
    bio: "Lost in thought, found in art"
  }
];

function showUsers(arr){
  arr.forEach(function(user){

  //create outer card div
  const card=document.createElement("div");
  card.classList.add("card");

  //create image
  const img =document.createElement("img");
  img.src = user.pic;
  img.classList.add("bg-img");
  
  //create blurred-layer div
  const blurredLayer=document.createElement("div");
  blurredLayer.classList.add("blurred-layer");
  blurredLayer.style.backgroundImage=`url(${user.pic})`
  
  //create content div
  const content =document.createElement("div");
  content.classList.add("content");
  
  //create h3 and paragraph
  const naam = document.createElement("h3");
  naam.textContent=user.name;
  
  const paragraph = document.createElement("p");
  paragraph.textContent=user.bio;
  
  //Append heading and paragraph to content
  content.appendChild(naam);
  content.appendChild(paragraph);
  //append  img blurredlayer content
  card.appendChild(img);
  card.appendChild(blurredLayer);
  card.appendChild(content);
  
  
  //final append card to the body or any character
  document.querySelector(".cards").appendChild(card);
  
});

}
showUsers(users);

   //for search 
  let inp =document.querySelector(".inp");
  inp.addEventListener("input",function(){
    // console.log(inp.value)
    let newuser = users.filter((user)=>{
          return user.name.startsWith(inp.value);
    });
    if(newuser.length === 0)
    {
      const nouser =document.createElement("div");
      nouser.classList.add("no-user");
      const img= document.createElement("img");
      img.src="https://imgs.search.brave.com/P5twAH0m2kg3fbFeuB3tfC9xX2RnOcBFfpuH4YdhM0E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvZmxhdC1kZXNp/Z24tbm8tdXNlci1m/b3VuZF8xMDgwNjEt/MTYwNS5qcGc_c2Vt/dD1haXNfaHlicmlk";
      nouser.textContent="NO USER FOUND...\n\n\n";
      nouser.appendChild(img);
       document.querySelector(".cards").innerHTML="";
       document.querySelector(".cards").appendChild(nouser);
   }
    
   else{
     document.querySelector(".cards").innerHTML="";
    showUsers(newuser); 
   }
  });

