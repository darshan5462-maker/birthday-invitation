/* // Birthday date: 28 Feb 2026 20:00:00
const birthdayDate = new Date("Feb 28, 2026 20:00:00").getTime();

const timer = setInterval(function(){

  const now = new Date().getTime();
  const distance = birthdayDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
  const seconds = Math.floor((distance % (1000*60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;

  if(distance < 0){
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "🎉 Party Started 🎉";
  }

},1000);*/


// Countdown Timer


/*const birthdayDate = new Date("Feb 28, 2026 20:00:00").getTime();

setInterval(() => {

  const now = new Date().getTime();
  const distance = birthdayDate - now;

  document.getElementById("days").innerText =
    Math.floor(distance/(1000*60*60*24));

  document.getElementById("hours").innerText =
    Math.floor((distance%(1000*60*60*24))/(1000*60*60));

  document.getElementById("minutes").innerText =
    Math.floor((distance%(1000*60*60))/(1000*60));

  document.getElementById("seconds").innerText =
    Math.floor((distance%(1000*60))/1000);

},1000);


// Premium Floating Particles
const particles = document.getElementById("particles");

for(let i=0;i<40;i++){
  const span = document.createElement("span");
  span.style.left = Math.random()*100+"vw";
  span.style.animationDuration = (5+Math.random()*5)+"s";
  span.style.opacity = Math.random();
  particles.appendChild(span);
}*/


// COUNTDOWN
const birthdayDate = new Date("Feb 28, 2026 20:00:00").getTime();

setInterval(()=>{
  const now = new Date().getTime();
  const d = birthdayDate - now;

  document.getElementById("days").innerText =
    Math.floor(d/(1000*60*60*24));

  document.getElementById("hours").innerText =
    Math.floor((d%(1000*60*60*24))/(1000*60*60));

  document.getElementById("minutes").innerText =
    Math.floor((d%(1000*60*60))/(1000*60));

  document.getElementById("seconds").innerText =
    Math.floor((d%(1000*60))/1000);
},1000);


// PARTICLES
const particles = document.getElementById("particles");
for(let i=0;i<40;i++){
  let span=document.createElement("span");
  span.style.left=Math.random()*100+"vw";
  span.style.animationDuration=(5+Math.random()*5)+"s";
  particles.appendChild(span);
}


// BALLOONS 🎈
const balloons = document.getElementById("balloons");
for(let i=0;i<15;i++){
  let b=document.createElement("span");
  b.innerText="🎈";
  b.style.left=Math.random()*100+"vw";
  b.style.animationDuration=(8+Math.random()*6)+"s";
  balloons.appendChild(b);
}
// MUSIC PLAY FIX (Browser Friendly)
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  music.play();
  musicBtn.innerText = "🎶 Playing...";
});


// AUTO CINEMATIC MUSIC START


