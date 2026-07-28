document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); 

        
        const errorSpans = form.querySelectorAll(".error");
        errorSpans.forEach(span => span.textContent = "");

        let isValid = true;

        const nameField = form.querySelector("input[type='text']");
        const ageField = form.querySelector("input[type='number']");
        const genderField = form.querySelector("input[name='gender']:checked");
        const phoneField = form.querySelector("input[type='tel']");
        const emailField = form.querySelector("input[type='email']");
        const departmentField = form.querySelector("select");

        
        if (nameField.value.trim() === "") {
            showError(nameField, "Name is required.");
            isValid = false;
        }

        
        if (ageField.value.trim() === "" || ageField.value <= 0) {
            showError(ageField, "Enter a valid age.");
            isValid = false;
        }

        
        if (!genderField) {
            const genderInputs = form.querySelectorAll("input[name='gender']");
            showError(genderInputs[genderInputs.length - 1], "Select your gender.");
            isValid = false;
        }

        
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phoneField.value.trim())) {
            showError(phoneField, "Enter a valid 10-digit phone number.");
            isValid = false;
        }

        
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(emailField.value.trim())) {
            showError(emailField, "Enter a valid email address.");
            isValid = false;
        }

        
        if (departmentField.value === "") {
            showError(departmentField, "Please select a department.");
            isValid = false;
        }

        if (isValid) {
            alert("✅ Appointment booked successfully!");
            form.submit();
        }
    });

    
    function showError(inputElement, message) {
        let errorSpan = inputElement.parentNode.querySelector(".error");
        if (!errorSpan) {
            errorSpan = document.createElement("span");
            errorSpan.className = "error";
            errorSpan.style.color = "red";
            errorSpan.style.fontSize = "12px";
            inputElement.parentNode.appendChild(errorSpan);
        }
        errorSpan.textContent = message;
    }
});
