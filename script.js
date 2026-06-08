const form = document.getElementById("reservationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){
    e.preventDefault();

    message.innerHTML =
    "✅ Your table reservation has been submitted successfully!";

    form.reset();
});