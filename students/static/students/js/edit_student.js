
const editStudentForm = document.getElementById("edit-student-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

// Get student ID from the URL
const studentId = window.location.pathname.split("/")[3];

const API_URL = `/students_api/students/${studentId}/`;

// Load existing student details
async function loadStudent() {
    try {
        const response = await apiFetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load student details.");
        }

        const student = await response.json();

        document.getElementById("name").value = student.name;
        document.getElementById("age").value = student.age;
        document.getElementById("email").value = student.email;

    } catch (error) {
        console.error(error);
        formMessage.textContent = error.message;
    }
}


// Update student details
editStudentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    try {
        const formData = new FormData(editStudentForm);

        // Don't send empty file fields
        if (formData.get("image").size === 0) {
            formData.delete("image");
        }

        if (formData.get("document").size === 0) {
            formData.delete("document");
        }

        const response = await apiFetch(API_URL, {
            method: "PATCH",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        formMessage.textContent = "Student updated successfully!";
        formMessage.style.color = "green";

    } catch (error) {
        console.error(error);
        formMessage.textContent = error.message;
        formMessage.style.color = "red";
    }
});


// Load student when the page opens
loadStudent();
