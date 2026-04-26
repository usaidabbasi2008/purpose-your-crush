let img = document.getElementById("img")
let yes = document.getElementById("btn1")

let body = document.querySelector("body")
let no = document.getElementById("btn2")
let message = document.getElementById("message")
let text = document.getElementById("text")
let crushname = document.getElementById("crushname")

yes.addEventListener("click", () => {
    // console.log("hello");
img.src ="images/cute-excited.gif"
    
    text.innerText = "i know it";
    no.style.display = "none"
    img.style.display = "block";
    text.style.fontSize = "50px"
    body.style.backgroundColor =" #ffbbd0"
  btn1.innerText = "i love you too";
  text.style.color = "rgb(114, 38, 76)";
  btn1.style.color = "rgb(73, 7, 73)";
text.style.fontWeight = "bolder";
btn1.style.fontSize = "20px"
message.innerText="#made by usaid"

});







no.addEventListener("mouseover", 
    ()=>{
        no.style.position = "absolute"
        no.style.left = Math.random() * (window.innerWidth - no.offsetWidth) + "px"
        no.style.top = Math.random() * (window.innerHeight - no.offsetHeight) + "px"
    }
    
)

let trackname= prompt("write your crush name ")
crushname.innerText= trackname

crushname.style.color= "rgb(138, 62, 138)"
crushname.style.textTransform="uppercase"
 