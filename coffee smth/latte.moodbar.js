function revealMood() {
  const fill = document.querySelector(".mood-fill");
  const label = document.querySelector(".mood-label");
  const result = document.getElementById("zodiac-result");
  const birthInput = document.getElementById("birthdate").value;

  if (!birthInput) {
    result.textContent = "Please enter your birth date 💫";
    return;
  }

  // Restart animation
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
      { sign: "Capricorn", from: [12, 22], to: [1, 19], espresso: "Classic and wise — you sip vintage lattes in silence." },
      { sign: "Aquarius", from: [1, 20], to: [2, 18], espresso: "Unique and cool — lavender honey iced latte for the soul." },
      { sign: "Pisces", from: [2, 19], to: [3, 20], espresso: "Dreamy and mellow — matcha-latte fusion with soft jazz vibes." },
      { sign: "Aries", from: [3, 21], to: [4, 19], espresso: "Bold and bossy — you like your latte spiced with cinnamon fire." },
      { sign: "Taurus", from: [4, 20], to: [5, 20], espresso: "You're all about comfort — caramel vanilla latte, slow sips only. And yes, you share vibes with Sabrina — golden and grounded." },
      { sign: "Gemini", from: [5, 21], to: [6, 20], espresso: "Two moods, one cup — iced mocha latte with a twist." },
      { sign: "Cancer", from: [6, 21], to: [7, 22], espresso: "Soft and sentimental — rose-cardamom latte to match your heart." },
      { sign: "Leo", from: [7, 23], to: [8, 22], espresso: "Luxurious — golden-dusted crème brûlée latte is your thing." },
      { sign: "Virgo", from: [8, 23], to: [9, 22], espresso: "Clean and classy — a perfectly brewed vanilla latte, every time." },
      { sign: "Libra", from: [9, 23], to: [10, 22], espresso: "Aesthetic queen — oat milk rose latte in a vintage porcelain cup." },
      { sign: "Scorpio", from: [10, 23], to: [11, 21], espresso: "Mysterious and intense — dark cocoa latte with a shot of intrigue." },
      { sign: "Sagittarius", from: [11, 22], to: [12, 21], espresso: "Free-spirited — gingerbread latte on a balcony in Italy kinda mood." }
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
      : "Hmm, couldn't find your latte destiny. Try again!";
  }, 4200);
}

