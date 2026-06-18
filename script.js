let dangerNumber = null;
let currentMin = 1;
let currentMax = 100;
let gameOver = false;

function startGame() {
  const min = Number(document.getElementById("minInput").value);
  const max = Number(document.getElementById("maxInput").value);

  if (min >= max) {
    alert("กรุณากำหนดช่วงตัวเลขให้ถูกต้อง เช่น 1 ถึง 100");
    return;
  }

  currentMin = min;
  currentMax = max;
  dangerNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  gameOver = false;

  document.getElementById("gameArea").classList.remove("hidden");
  document.getElementById("historyList").innerHTML = "";
  document.getElementById("guessInput").value = "";

  updateRange();
  showMessage("เริ่มเกมแล้ว! เลือกตัวเลขได้เลย", "");
}

function makeGuess() {
  if (gameOver) {
    showMessage("เกมจบแล้ว กดเริ่มเกมใหม่เพื่อเล่นอีกครั้ง", "lose");
    return;
  }

  const guess = Number(document.getElementById("guessInput").value);

  if (!guess || guess < currentMin || guess > currentMax) {
    alert(`กรุณาเลือกตัวเลขระหว่าง ${currentMin} - ${currentMax}`);
    return;
  }

  if (guess === dangerNumber) {
    showMessage(`💥 เลข ${guess} คือเลขอันตราย! ผู้เล่นคนนี้แพ้ทันที`, "lose");
    addHistory(guess, "แพ้ทันที");
    gameOver = true;
    return;
  }

  if (guess < dangerNumber) {
    currentMin = guess + 1;
    showMessage(`เลข ${guess} น้อยกว่าเลขอันตราย`, "win");
    addHistory(guess, "น้อยกว่า");
  } else {
    currentMax = guess - 1;
    showMessage(`เลข ${guess} มากกว่าเลขอันตราย`, "win");
    addHistory(guess, "มากกว่า");
  }

  updateRange();
  document.getElementById("guessInput").value = "";

  if (currentMin === currentMax && currentMin === dangerNumber) {
    showMessage(`เหลือเลขเดียวคือ ${dangerNumber} คนต่อไปที่ตอบจะแพ้แน่นอน!`, "lose");
  }
}

function updateRange() {
  document.getElementById("rangeText").textContent = `${currentMin} - ${currentMax}`;
}

function showMessage(text, type) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.className = "message";
  if (type) message.classList.add(type);
}

function addHistory(number, result) {
  const li = document.createElement("li");
  li.textContent = `ตอบ ${number} → ${result}`;
  document.getElementById("historyList").appendChild(li);
}

function showAnswer() {
  if (dangerNumber === null) {
    alert("ยังไม่ได้เริ่มเกม");
  } else {
    alert(`เลขอันตรายคือ ${dangerNumber}`);
  }
}
