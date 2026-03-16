const cursor = document.querySelector(".cursor")

document.addEventListener("mousemove",e=>{

cursor.style.left = e.clientX+"px"
cursor.style.top = e.clientY+"px"

})


const canvas = document.getElementById("web")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let mouse = {

x:0,
y:0

}

document.addEventListener("mousemove",e=>{

mouse.x = e.clientX
mouse.y = e.clientY

})


let particles = []

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height

})

}


function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

ctx.beginPath()
ctx.arc(p.x,p.y,2,0,Math.PI*2)
ctx.fillStyle="cyan"
ctx.fill()

let dx = mouse.x - p.x
let dy = mouse.y - p.y

let dist = Math.sqrt(dx*dx+dy*dy)

if(dist < 120){

ctx.beginPath()
ctx.moveTo(p.x,p.y)
ctx.lineTo(mouse.x,mouse.y)
ctx.strokeStyle="rgba(0,255,255,0.3)"
ctx.stroke()

}

})

requestAnimationFrame(animate)

}

animate()

// Ye Ek serach bar k liye optional script hai.
document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault(); // page reload na ho
  let query = document.getElementById("searchInput").value;
  if(query) {
    // Google search par redirect
    window.open("https://www.google.com/search?q=" + encodeURIComponent(query), "_blank");
  }
});