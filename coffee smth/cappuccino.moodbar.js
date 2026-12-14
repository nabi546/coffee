
function checkZodiac() {
  const fill = document.querySelector(".mood-fill");
  const label = document.querySelector(".mood-label");
  const result = document.getElementById("zodiac-result");
  const birthInput = document.getElementById("birthdate").value;

  if (!birthInput) {
    result.textContent = "Please enter your birth date 💫";
    return;
  }

  fill.style.width = "0%";
  label.textContent = "Mood Rising...";
  result.textContent = "";

  setTimeout(() => {
    fill.style.transition = "width 4s ease-out";
    fill.style.width = "100%";
  }, 100);

  setTimeout(() => {
    label.textContent = "Mood Unlocked ✨";

    const date = new Date(birthInput);
    const day = date.getDate();
    const month = date.getMonth() + 1;

    const zodiacSigns = [
      { sign: "Capricorn", from: [12, 22], to: [1, 19], espresso: "Classic & sturdy — like your morning flat white." },
      { sign: "Aquarius", from: [1, 20], to: [2, 18], espresso: "Unpredictably bold — cinnamon iced cappuccino for you." },
      { sign: "Pisces", from: [2, 19], to: [3, 20], espresso: "Gentle & sweet — vanilla cappuccino all the way." },
      { sign: "Aries", from: [3, 21], to: [4, 19], espresso: "Strong-willed — dry cappuccino with extra foam." },
      { sign: "Taurus", from: [4, 20], to: [5, 20], espresso: "Loyal & indulgent — double cinnamon cappuccino." },
      { sign: "Gemini", from: [5, 21], to: [6, 20], espresso: "Chatty & chill — cappuccino with a caramel twist." },
      { sign: "Cancer", from: [6, 21], to: [7, 22], espresso: "Nostalgic — warm vanilla almond milk cappuccino." },
      { sign: "Leo", from: [7, 23], to: [8, 22], espresso: "Regal & warm — gold foam cappuccino." },
      { sign: "Virgo", from: [8, 23], to: [9, 22], espresso: "Detail-oriented — nutmeg cappuccino, perfectly layered." },
      { sign: "Libra", from: [9, 23], to: [10, 22], espresso: "Balanced & beautiful — lavender honey cappuccino." },
      { sign: "Scorpio", from: [10, 23], to: [11, 21], espresso: "Intense — dark chocolate spiced cappuccino." },
      { sign: "Sagittarius", from: [11, 22], to: [12, 21], espresso: "Bold & bright — adventure in a cup: hazelnut cappuccino." }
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
      : "Hmm, couldn't find your cappuccino mood. Try again!";
  }, 4200);
}
