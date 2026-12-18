
function checkAnswer(answer) {
    const result = document.getElementById("result");

    if (answer === "no") {
        result.textContent = "Correct! Never share your OTP with anyone.";
        result.style.color = "green";
    } else {
        result.textContent = "Incorrect! Never share your OTP with unknown callers.";
        result.style.color = "red";
    }
}
