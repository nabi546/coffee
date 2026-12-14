
function startCountdown() {
  let duration = 360; 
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
  const bar = document.getElementById('bar');
  bar.style.display = 'block';
  bar.style.animation = 'none';
  bar.offsetHeight; 
  bar.style.animation = 'fillBar 5s linear forwards';

  setTimeout(() => {
    document.getElementById('countdown').innerHTML = '✅ Your latte is ready!';
  }, 5000);
}
