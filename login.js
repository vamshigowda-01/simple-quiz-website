function login() {
    const email = document.getElementById("email").value;
    const error = document.getElementById("error");

    if (email === "") {
        error.textContent = "Please enter your email";
    } else if (!email.includes("@")) {
        error.textContent = "Enter a valid email address";
    } else {
        // save email
        localStorage.setItem("userEmail", email);

        // go to quiz page
        window.location.href = "index.html";
    }
}
