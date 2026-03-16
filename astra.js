function go(){

let q=document.getElementById("q").value;

if(q.trim()!=""){
window.location.href=
"https://www.google.com/search?q="+encodeURIComponent(q);
}

}

/* 3D GALAXY */

const scene=new THREE.Scene();

const camera=new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer=new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth,window.innerHeight);

document.getElementById("space").appendChild(renderer.domElement);

const geometry=new THREE.BufferGeometry();

const starCount=3000;

const positions=new Float32Array(starCount*3);

for(let i=0;i<starCount*3;i++){

positions[i]=(Math.random()-0.5)*1500;

}

geometry.setAttribute(
'position',
new THREE.BufferAttribute(positions,3)
);

const material=new THREE.PointsMaterial({
color:0xffffff,
size:1
});

const stars=new THREE.Points(geometry,material);

scene.add(stars);

camera.position.z=5;

function animate(){

requestAnimationFrame(animate);

stars.rotation.y+=0.0004;

renderer.render(scene,camera);

}

animate();

/* SPIDER CURSOR */

const canvas=document.getElementById("web");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let points=[];

document.addEventListener("mousemove",e=>{

points.push({x:e.clientX,y:e.clientY});

if(points.length>30)points.shift();

});

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.beginPath();

for(let i=0;i<points.length;i++){

let p=points[i];

ctx.lineTo(p.x,p.y);

}

ctx.strokeStyle="rgba(255,255,255,.6)";
ctx.stroke();

requestAnimationFrame(draw);

}

draw();