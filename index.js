let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let second = document.getElementById("second");

function clock() {
  let now = new Date();
  let seconds = now.getSeconds();
  let minutes = now.getMinutes();
  let hours = now.getHours();

  let secondDeg = seconds * 6;
  let minuteDeg = minutes * 6;
  let hourDeg = (hours % 12) * 30 + minutes / 2;

  second.style.transform = `rotate(${secondDeg}deg)`;
  minute.style.transform = `rotate(${minuteDeg}deg)`;
  hour.style.transform = `rotate(${hourDeg}deg)`;

  setTimeout(clock, 1);
}
clock();
let num;
