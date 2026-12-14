

function startCountdown() {
  let duration = 120; 
  const countdown = document.getElementById('countdown');
  countdown.innerHTML = '⏳ Brewing: ' + duration + 's';

  const timer = setInterval(() => {
    duration--;
    countdown.innerHTML = '⏳ Brewing: ' + duration + 's';
    if (duration <= 0) {
      clearInterval(timer);
      countdown.innerHTML = '✅ Your latte is ready!';
    }
  }, 1000);
}


function startBar() {
  const bar = document.getElementById("bar");

  // Clear previous animation
  bar.innerHTML = '';
  bar.style.display = 'block';

  // Create animated filler div
  const filler = document.createElement("div");
  filler.classList.add("filler");

  // Add fun text overlay
  const text = document.createElement("div");
  text.classList.add("bar-text");
  text.innerText = "Brewing... ☕✨";

  bar.appendChild(filler);
  bar.appendChild(text);

  // Reset the bar after animation ends (5 sec)
  setTimeout(() => {
    text.innerText = "Done! Sip it up ⚡";
    filler.style.backgroundColor = "#81c784"; // light green for success vibe
  }, 5000);
}
