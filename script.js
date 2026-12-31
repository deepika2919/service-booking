
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    let isValid = true;

    if (name === "") {
        alert("Please enter your name");
        isValid = false;
    }

    else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email");
        isValid = false;
    }

    else if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number");
        isValid = false;
    }

    else if (service === "") {
        alert("Please select a service");
        isValid = false;
    }

    else if (date === "") {
        alert("Please select a booking date");
        isValid = false;
    }

    else if (new Date(date + "T00:00:00") < new Date(new Date().toDateString())) {
        alert("Booking date cannot be in the past");
        isValid = false;
    }

    else if (time === "") {
        alert("Please select a booking time");
        isValid = false;
    }

    if (isValid) {
        alert("Booking submitted successfully!");
        form.reset();
    }

});
