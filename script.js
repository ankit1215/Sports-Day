// Initial score object
let scores = {
  red: 0,
  blue: 0,
  green: 0,
  yellow: 0
};

/* ---------------- OPENING CEREMONY ---------------- */

function OpeningCeremony(nextEvent) {
  let count = 1;
  const interval = setInterval(() => {
    console.log(`Sports Day Starting in ${count}...`);
    count++;

    if (count > 3) {
      clearInterval(interval);
      console.log("Let the games begin!");
      console.log("Initial Scores:", scores);
      nextEvent(scores, LongJump);
    }
  }, 1000);
}

/* ---------------- 100M RACE ---------------- */

function Race100M(scoreObj, nextEvent) {
  setTimeout(() => {
    console.log("100M Race Started");

    let times = {
      red: Math.random() * 6 + 10,
      blue: Math.random() * 6 + 10,
      green: Math.random() * 6 + 10,
      yellow: Math.random() * 6 + 10
    };

    let sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);

    scoreObj[sorted[0][0]] += 50;
    scoreObj[sorted[1][0]] += 25;

    console.log("Race Times:", times);
    console.log("Updated Scores after Race:", scoreObj);

    nextEvent(scoreObj, HighJump);
  }, 3000);
}

/* ---------------- LONG JUMP ---------------- */

function LongJump(scoreObj, nextEvent) {
  setTimeout(() => {
    console.log("Long Jump Event");

    const colors = ["red", "blue", "green", "yellow"];
    const selected = colors[Math.floor(Math.random() * colors.length)];

    scoreObj[selected] += 150;

    console.log(`Long Jump Winner: ${selected}`);
    console.log("Updated Scores after Long Jump:", scoreObj);

    nextEvent(scoreObj, AwardCeremony);
  }, 2000);
}

/* ---------------- HIGH JUMP ---------------- */

function HighJump(scoreObj, nextEvent) {
  console.log("High Jump Event");

  const userColor = prompt(
    "Which color won the High Jump? (red, blue, green, yellow)"
  );

  if (scoreObj.hasOwnProperty(userColor)) {
    scoreObj[userColor] += 100;
    console.log(`High Jump Winner: ${userColor}`);
  } else {
    console.log("Invalid input. No points awarded.");
  }

  console.log("Updated Scores after High Jump:", scoreObj);
  nextEvent(scoreObj);
}

/* ---------------- AWARD CEREMONY ---------------- */

function AwardCeremony(scoreObj) {
  console.log("Award Ceremony");
  console.log("Final Scores:", scoreObj);

  const sortedScores = Object.entries(scoreObj).sort(
    (a, b) => b[1] - a[1]
  );

  console.log(`1st Place: ${sortedScores[0][0]} (${sortedScores[0][1]} pts)`);
  console.log(`2nd Place: ${sortedScores[1][0]} (${sortedScores[1][1]} pts)`);
  console.log(`3rd Place: ${sortedScores[2][0]} (${sortedScores[2][1]} pts)`);
}

/* ---------------- START EVENT ---------------- */

OpeningCeremony(Race100M);
