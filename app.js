const answers = [
    "Yes ✅",
    "No ❌",
    "Maybe 🤔",
    "Definitely 👍",
    "Not Sure 😅",
    "Try Again 🔄",
    "Absolutely! 🎉",
    "Never 🙅",
    "Of Course 😎",
    "Doubtful 😐"
];

function shakeBall() {
    const question = document.getElementById("question").value.trim();
    const ball = document.getElementById("ball");

    if (question === "") {
        ball.textContent = "❓ Ask something!";
        return;
    }

    // Add shake animation
    ball.classList.add("shake");

    // After animation, show random answer
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * answers.length);
        ball.textContent = answers[randomIndex];
        ball.classList.remove("shake");
    }, 500); // 0.5 second animation
}