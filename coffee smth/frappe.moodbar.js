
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
      { sign: "Capricorn", from: [12, 22], to: [1, 19], espresso: "Vintage soul — you love traditional frappes with a twist." },
      { sign: "Aquarius", from: [1, 20], to: [2, 18], espresso: "Iced frappe innovator — almond milk and sea salt foam? Yes." },
      { sign: "Pisces", from: [2, 19], to: [3, 20], espresso: "Dreamy soul — vanilla frappe with cocoa sprinkles is your love language." },
      { sign: "Aries", from: [3, 21], to: [4, 19], espresso: "Bold and loud — double shot frappe with caramel punch." },
      { sign: "Taurus", from: [4, 20], to: [5, 20], espresso: "Cozy comfort — hazelnut frappe is your go-to aesthetic." },
      { sign: "Gemini", from: [5, 21], to: [6, 20], espresso: "Dual vibes — mocha frappe in the morning, mint in the evening." },
      { sign: "Cancer", from: [6, 21], to: [7, 22], espresso: "Sweet soul — you love frappe with whipped cream and warm cinnamon notes." },
      { sign: "Leo", from: [7, 23], to: [8, 22], espresso: "The royalty — frappe with golden swirls and bold presence." },
      { sign: "Virgo", from: [8, 23], to: [9, 22], espresso: "Clean and classic — a neat vanilla frappe, no mess, no drama." },
      { sign: "Libra", from: [9, 23], to: [10, 22], espresso: "Balanced babe — frappe with the perfect ratio of ice to sweet." },
      { sign: "Scorpio", from: [10, 23], to: [11, 21], espresso: "Deep and intense — dark mocha frappe with a mystery kick." },
      { sign: "Sagittarius", from: [11, 22], to: [12, 21], espresso: "Wanderlust frappe — coconut cold brew with adventure in a sip." }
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
      : "Hmm, couldn't find your frappe vibe. Try again!";
  }, 4200);
}
