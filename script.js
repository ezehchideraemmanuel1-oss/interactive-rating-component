<script>
let selectedRating = "";

const ratingButtons = document.querySelectorAll(".rating-btn");
const submitBtn = document.getElementById("submit");
const ratingState = document.getElementById("rating-state");
const thankYouState = document.getElementById("thank-you-state");
const result = document.getElementById("result");

ratingButtons.forEach(button  {
  button.addEventListener("click", () => {
    selectedRating = button.textContent;
  })
});

submitBtn.addEventListener("click", () => {
  if (selectedRating !== "") {
    result.textContent = `You selected ${selectedRating} out of 5`;

    ratingState.style.display = "none";
    thankYouState.style.display = "block";
  }
});
ratingButtons.forEach(button => {
  button.addEventListener("click", () => {
    ratingButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    selectedRating = button.textContent;
  });
});function rate(number) {
    letstar = document.getElementById("star");

    star.textContent = "⭐".repeat(number);
}
let selectedRating = 0;

function rate(number) {
    selectedRating = number;
    document.getElementById("starDisplay").textContent =
        "⭐".repeat(number);
}

function submitRating() {
    if (selectedRating === 0) {
        alert("Please select a rating first!");
    } else {
        alert("Thank you! You rated us " + selectedRating + "/5");
    }
}
</script>