let selectedSeat = "";
let studySeconds = 8132;

function selectSeat(seat){

selectedSeat = seat;

const seatElement =
document.getElementById("seatName");

if(seatElement){
seatElement.innerText = seat;
}

}

function checkIn(){

if(selectedSeat===""){

alert(
"Please select a seat first."
);

return;

}

openQR();

}

function openQR(){

const modal =
document.getElementById("qrModal");

if(modal){

modal.style.display="flex";

}

}

function closeQR(){

const modal =
document.getElementById("qrModal");

if(modal){

modal.style.display="none";

}

alert(
"QR Verified Successfully"
);

window.location.href =
"seat.html";

}

function awayMode(){

alert(
"Away Mode Activated\n20 Minute Timer Started"
);

}

function leaveSeat(){

alert(
"Seat Released Successfully"
);

window.location.href =
"library.html";

}

function confirmPresence(){

alert(
"Presence Confirmed"
);

}

function goLibrary(){

window.location.href =
"library.html";

}

function goProfile(){

window.location.href =
"profile.html";

}

function goLeaderboard(){

window.location.href =
"leaderboard.html";

}

function goPrediction(){

window.location.href =
"prediction.html";

}

function goDashboard(){

window.location.href =
"dashboard.html";

}

function finishDemo(){

alert(
"Thank You For Exploring DeskGuard"
);

window.location.href =
"index.html";

}

function startTimer(){

const timer =
document.getElementById("timer");

if(!timer) return;

setInterval(()=>{

studySeconds++;

let h =
Math.floor(studySeconds/3600);

let m =
Math.floor((studySeconds%3600)/60);

let s =
studySeconds%60;

timer.innerText =
String(h).padStart(2,'0')
+ ":"
+ String(m).padStart(2,'0')
+ ":"
+ String(s).padStart(2,'0');

},1000);

}

window.onload = function(){

startTimer();

};