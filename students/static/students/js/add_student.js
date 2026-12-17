
const addStudentForm = document.getElementById("add-student-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

addStudentForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const accessToken = sessionStorage.getItem("access_token");

    if (!accessToken) {
        window.location.href = "/students/jwt-login/";
        return;
    }

    // Collect all form fields, including uploaded files
    const formData = new FormData(addStudentForm);

    submitButton.disabled = true;
    formMessage.textContent = "Adding student...";

    try {

        const response = await apiFetch("/students_api/students/", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {

        const errors = Object.entries(data)
            .map(([field, messages]) => {
                if (typeof messages === "object" && messages !== null) {
                    messages = JSON.stringify(messages);
                }

                return `${field}: ${messages}`;
            })
            .join("\n");

            throw new Error(errors || "Unable to add student.");
        }

        formMessage.textContent = "Student added successfully!";

        addStudentForm.reset();

        // Return to Student Directory
        setTimeout(() => {
            window.location.href = "/students/students-api-page/";
        }, 1000);

    } catch (error) {

        formMessage.textContent = error.message;

    } finally {

        submitButton.disabled = false;

    }

});
