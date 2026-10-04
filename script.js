/* ================= HOME BUTTON ================= */

const homeBtn = document.getElementById("homeBtn");

homeBtn.addEventListener("click", function(event) {

    event.preventDefault();

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });

});


/* ================= PROJECT MENU ================= */

const projectBtn = document.getElementById("projectBtn");

const projectOptions =
    document.getElementById("projectOptions");

const addProjectBtn =
    document.getElementById("addProjectBtn");

const projectFile =
    document.getElementById("projectFile");


/* PROJECT BUTTON */

projectBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    projectOptions.classList.toggle("show");

});


/* ADD PROJECT */

addProjectBtn.addEventListener("click", function() {

    projectFile.click();

});


/* FILE SELECT */

projectFile.addEventListener("change", function() {

    if (projectFile.files.length > 0) {

        let fileNames = "";

        for (let i = 0; i < projectFile.files.length; i++) {

            fileNames +=
                projectFile.files[i].name + "\n";

        }

        alert(
            "Project Selected:\n\n" +
            fileNames
        );

        projectOptions.classList.remove("show");
    }

});


/* OUTSIDE CLICK */

document.addEventListener("click", function(event) {

    if (!event.target.closest(".project-menu")) {

        projectOptions.classList.remove("show");

    }

});

/* ================= LOGIN SYSTEM ================= */

const loginBtn = document.getElementById("loginBtn");

const loginModal = document.getElementById("loginModal");

const closeLogin = document.getElementById("closeLogin");

const phoneStep = document.getElementById("phoneStep");

const otpStep = document.getElementById("otpStep");

const mobileNumber = document.getElementById("mobileNumber");

const otpInput = document.getElementById("otpInput");

const sendOtpBtn = document.getElementById("sendOtpBtn");

const verifyOtpBtn = document.getElementById("verifyOtpBtn");

const backBtn = document.getElementById("backBtn");

const phoneError = document.getElementById("phoneError");

const otpMessage = document.getElementById("otpMessage");


/* OPEN LOGIN */

loginBtn.addEventListener("click", function() {

    loginModal.classList.add("show");

    phoneStep.classList.remove("hidden");

    otpStep.classList.add("hidden");

});


/* CLOSE LOGIN */

closeLogin.addEventListener("click", function() {

    loginModal.classList.remove("show");

});


/* SEND OTP */

sendOtpBtn.addEventListener("click", function() {

    const number = mobileNumber.value.trim();

    phoneError.textContent = "";

    if (!/^[6-9]\d{9}$/.test(number)) {

        phoneError.textContent =
            "Please enter a valid 10-digit mobile number.";

        return;

    }

    /*
       Demo OTP system.

       Real SMS OTP ke liye backend/Firebase
       connection yahan lagana hoga.
    */

    phoneStep.classList.add("hidden");

    otpStep.classList.remove("hidden");

    otpInput.focus();

});


/* VERIFY OTP */

verifyOtpBtn.addEventListener("click", function() {

    const otp = otpInput.value.trim();

    otpMessage.textContent = "";

    if (!/^\d{6}$/.test(otp)) {

        otpMessage.textContent =
            "Please enter a valid 6-digit OTP.";

        return;

    }

    /*
       Yahan real OTP verification
       backend ke through hogi.
    */

    alert("OTP verification request sent.");

});


/* CHANGE NUMBER */

backBtn.addEventListener("click", function() {

    otpStep.classList.add("hidden");

    phoneStep.classList.remove("hidden");

    otpInput.value = "";

    otpMessage.textContent = "";

});