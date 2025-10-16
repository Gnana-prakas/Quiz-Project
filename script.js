
let logicalBtn = document.getElementById("logical");
let verbalBtn = document.getElementById("verbal");
let quantitativeBtn = document.getElementById("quantitative");

if (logicalBtn) logicalBtn.addEventListener("click", () => window.location.href = "logical.html");
if (verbalBtn) verbalBtn.addEventListener("click", () => window.location.href = "verbal.html");
if (quantitativeBtn) quantitativeBtn.addEventListener("click", () => window.location.href = "quantitative.html");


let submitBtn = document.getElementById("submitBtn");
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    let answers = [];
    let correct = [];

    if (document.title === "Logical Reasoning") {
      correct = [
        "Delhi","HTML","a","5","Blue","3","True","Monday","Square","Dog"
      ];
    } else if (document.title === "Verbal Ability") {
      correct = [
        "Receive","Joyful","Modern","Quick","Beautiful",
        "Anger","Always","Yes","Strong","Friend"
      ];
    } else if (document.title === "Quantitative") {
      correct = [
        "8","24","7","15","50",
        "12","6","100","9","3"
      ];
    }

    for (let i = 1; i <= 10; i++) {
      let selected = document.querySelector(`input[name="q${i}"]:checked`);
      answers.push(selected ? selected.value : "");
    }

    let score = 0;
    for (let i = 0; i < correct.length; i++) {
      if (answers[i] === correct[i]) score++;
    }

    let form = document.getElementById("quizForm");
    if (form) form.remove();


    let scoreDiv = document.getElementById("scoreDisplay");
    scoreDiv.textContent = `Your Score: ${score} / ${correct.length}`;
    scoreDiv.style.fontSize = "40px";
    scoreDiv.style.color = "darkgreen";
    scoreDiv.style.textAlign = "center";
    scoreDiv.style.marginTop = "100px";
  });
}
