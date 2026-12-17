const studentsContainer = document.getElementById("students-container");


// Create an HTML element containing text
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    element.className = className;
    element.textContent = text;

    return element;
}


// Display one student
function displayStudent(student) {

    const card = document.createElement("div");
    card.className = "student-card";

    // Student image
    const image = document.createElement("img");
    image.className = "student-image";

    image.src = student.image || studentsContainer.dataset.defaultImage;
    image.alt = student.name;

    // Use the default image if an uploaded image cannot load
    image.onerror = function () {
        image.onerror = null;
        image.src = studentsContainer.dataset.defaultImage;
    };

    card.appendChild(image);

    // Student information
    card.appendChild(
        createElement("h2", "", student.name)
    );

    card.appendChild(
        createElement("p", "", `ID: ${student.id}`)
    );

    card.appendChild(
        createElement("p", "", `Age: ${student.age}`)
    );

    card.appendChild(
        createElement("p", "", `Email: ${student.email}`)
    );

    card.appendChild(
        createElement("p", "", `Date joined: ${student.date_joined}`)
    );


    // Courses
    const courseSection = document.createElement("div");

    courseSection.appendChild(
        createElement("p", "", "Courses:")
    );

    const courseList = document.createElement("div");
    courseList.className = "course-list";

    if (student.courses.length > 0) {

        student.courses.forEach(function (courseId) {

            const badge = createElement(
                "span",
                "course-badge",
                `Course #${courseId}`
            );

            courseList.appendChild(badge);
        });

    } else {

        courseList.textContent = "No courses";

    }

    courseSection.appendChild(courseList);
    card.appendChild(courseSection);


    // Document
    if (student.document) {

        const documentLink = document.createElement("a");

        documentLink.href = student.document;
        documentLink.textContent = "View document";
        documentLink.target = "_blank";
        documentLink.rel = "noopener noreferrer";

        card.appendChild(documentLink);

    } else {

        card.appendChild(
            createElement("p", "", "Document: None")
        );

    }


    studentsContainer.appendChild(card);
}


const API_URL = "/students_api/students/";
const PAGE_SIZE = 5;

let nextURL = null;
let previousURL = null;
let currentPage = 1;

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const paginationInfo = document.getElementById("pagination-info");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

let currentSearch = "";



async function loadStudents(url, pageNumber) {

    try {

        const accessToken = sessionStorage.getItem("access_token");

        if (!accessToken) {
            window.location.href = "/students/jwt-login/";
            return;
        }

        const response = await fetch(url, {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        });

        // Handle authentication errors
        if (response.status === 401 || response.status === 403) {

            studentsContainer.innerHTML = "";

            studentsContainer.appendChild(
                createElement(
                    "p",
                    "error-message",
                    "Your session has expired or you are not logged in. Please log in again and refresh this page."
                )
            );

            paginationInfo.textContent = "Authentication required";

            previousButton.disabled = true;
            nextButton.disabled = true;

            return;
        }

        // Handle other API errors
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Clear students from the previous page
        studentsContainer.innerHTML = "";

        // Display students from the current API response
        data.results.forEach(function (student) {
            displayStudent(student);
        });

        // Save pagination URLs
        nextURL = data.next;
        previousURL = data.previous;

        currentPage = pageNumber;

        // Calculate total pages
        const totalPages = Math.ceil(data.count / PAGE_SIZE);

        // Calculate displayed student range
        const start = data.count === 0
            ? 0
            : (currentPage - 1) * PAGE_SIZE + 1;

        const end = start + data.results.length - 1;

        paginationInfo.textContent =
            `Showing ${start}-${end} of ${data.count} students | Page ${currentPage} of ${totalPages}`;

        previousButton.disabled = !previousURL;
        nextButton.disabled = !nextURL;

        if (data.results.length === 0) {
            studentsContainer.textContent = "No students found.";
        }

    } catch (error) {

        studentsContainer.innerHTML = "";

        studentsContainer.appendChild(
            createElement(
                "p",
                "error-message",
                `Could not load students: ${error.message}`
            )
        );

        paginationInfo.textContent = "Unable to load students";

        nextURL = null;
        previousURL = null;
        previousButton.disabled = true;
        nextButton.disabled = true;

        console.error(error);
    }
}



// Next button
nextButton.addEventListener("click", function () {

    if (nextURL) {
        loadStudents(
            buildAPIUrl(currentSearch, currentPage + 1),
            currentPage + 1
        );
    }

});


// Previous button
previousButton.addEventListener("click", function () {

    if (previousURL) {
        loadStudents(
            buildAPIUrl(currentSearch, currentPage - 1),
            currentPage - 1
        );
    }

});


function buildAPIUrl(searchTerm = "", page = 1) {

    const params = new URLSearchParams();

    params.set("page_size", PAGE_SIZE);
    params.set("page", page);

    if (searchTerm) {
        params.set("search", searchTerm);
    }

    return `${API_URL}?${params.toString()}`;
}

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    currentSearch = searchInput.value.trim();

    loadStudents(buildAPIUrl(currentSearch), 1);

});


// Load the first page
loadStudents(buildAPIUrl(), 1);