// Profile form elements
const profileForm = document.getElementById("profile-form");

const studentName = document.getElementById("student-name");
const studentCourse = document.getElementById("student-course");
const studentSemester = document.getElementById("student-semester");

const profileMessage = document.getElementById("profile-message");

// Saved profile elements
const savedProfile = document.getElementById("saved-profile");

const savedName = document.getElementById("saved-name");
const savedCourse = document.getElementById("saved-course");
const savedSemester = document.getElementById("saved-semester");


// Display saved profile information
function displayProfile() {

    const profile = PortalStorage.get("studentProfile");

    if (!profile) {
        return;
    }

    studentName.value = profile.name;
    studentCourse.value = profile.course;
    studentSemester.value = profile.semester;

    savedName.textContent = profile.name;
    savedCourse.textContent = profile.course;
    savedSemester.textContent = "Semester " + profile.semester;

    savedProfile.classList.remove("hidden");
}


// Save profile information
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const profile = {
        name: studentName.value.trim(),
        course: studentCourse.value.trim(),
        semester: studentSemester.value
    };

    if (!profile.name || !profile.course || !profile.semester) {

        profileMessage.textContent = "Please fill in all profile details.";

        return;
    }

    // Save profile in Local Storage
    PortalStorage.save("studentProfile", profile);

    // Update saved profile display
    displayProfile();

    profileMessage.textContent = "Profile saved successfully!";

});


// Load saved profile when page opens
displayProfile();