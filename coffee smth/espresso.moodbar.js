function checkZodiac() {
  const fill = document.querySelector(".mood-fill");
  const label = document.querySelector(".mood-label");
  const result = document.getElementById("zodiac-result");
  const birthInput = document.getElementById("birthdate").value;

  if (!birthInput) {
    result.textContent = "Please enter your birth date 💫";
    return;
  }

  // Reset animation state
  fill.style.width = "0%";
  label.textContent = ""; // Start blank
  result.textContent = "";

  // Start bar fill after a moment
  setTimeout(() => {
    label.textContent = "Mood Rising...";
    fill.style.transition = "width 4s ease-out";
    fill.style.width = "100%";
  }, 200);

  // When animation completes, show result + change label
  setTimeout(() => {
    label.textContent = "Mood Unlocked ✨";

    const date = new Date(birthInput);
    const day = date.getDate();
    const month = date.getMonth() + 1;

    const zodiacSigns = [
      { sign: "Capricorn", from: [12, 22], to: [1, 19], espresso: "Deep & intense like a classic ristretto." },
      { sign: "Aquarius", from: [1, 20], to: [2, 18], espresso: "Bold with a twist — you're a lavender espresso lover." },
      { sign: "Pisces", from: [2, 19], to: [3, 20], espresso: "Dreamy and smooth — try a honey iced espresso." },
      { sign: "Aries", from: [3, 21], to: [4, 19], espresso: "Fiery and sharp — your vibe is espresso on-the-rocks." },
      { sign: "Taurus", from: [4, 20], to: [5, 20], espresso: "You like it creamy — affogato all the way. Your zodiac’s got ‘That’s That Me’ espresso energy!" },
      { sign: "Gemini", from: [5, 21], to: [6, 20], espresso: "Double shot for a double personality." },
      { sign: "Cancer", from: [6, 21], to: [7, 22], espresso: "Sentimental — caramel espresso macchiato is your jam." },
      { sign: "Leo", from: [7, 23], to: [8, 22], espresso: "Royal & bold — gold-dusted espresso energy." },
      { sign: "Virgo", from: [8, 23], to: [9, 22], espresso: "Precise and minimal — straight-up espresso, no fuss." },
      { sign: "Libra", from: [9, 23], to: [10, 22], espresso: "Aesthetic & balanced — iced espresso with oat milk." },
      { sign: "Scorpio", from: [10, 23], to: [11, 21], espresso: "Mysterious — dark espresso with a whisper of mocha." },
      { sign: "Sagittarius", from: [11, 22], to: [12, 21], espresso: "Adventure in a cup — chili mocha espresso for the win." }
    ];

    let zodiac = "";
    zodiacSigns.forEach(z => {
      const [fromMonth, fromDay] = z.from;
      const [toMonth, toDay] = z.to;
      const isMatch =
        (month === fromMonth && day >= fromDay) ||
        (month === toMonth && day <= toDay);
      if (isMatch) {
        zodiac = `${z.sign} ☕ ${z.espresso}`;
      }
    });

    result.textContent = zodiac
      ? `You're a ${zodiac}`
      : "Hmm, couldn't find your espresso vibe. Try again!";
  }, 4200); // Shows result & label AFTER the animation
}


    
