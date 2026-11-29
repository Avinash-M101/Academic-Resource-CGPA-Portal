# Academic Resource & CGPA Portal (AcademicHub)

AcademicHub is a student-focused web application designed to help students organize their academic resources and manage their academic information in one place.

The main goal of this project is to create a centralized platform where students can easily find study materials, previous year question papers, subject-wise learning resources, and other academic information.

Currently, AcademicHub is a frontend-based application, and it will be improved with additional features and technologies in future development.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Git
- GitHub

---

## Features

- **Student Dashboard:** Displays academic statistics and recently added resources.
- **Academic Resources:** Displays study materials dynamically.
- **Search Functionality:** Search resources by title and subject.
- **Category & Subject Filters:** Filter academic resources easily.
- **Bookmark System:** Save and manage favorite study materials.
- **Student Profile:** Save and view academic information.
- **SGPA Calculator:** Calculate SGPA using selected grades.
- **Overall CGPA Calculator:** Calculate the average of semester SGPAs.
- **LocalStorage:** Saves bookmarks and profile information in the browser.
- **Responsive Design:** Works on desktop, tablet, and mobile screens.

---

## Project Screenshots

### Dashboard

![Dashboard](screenshotsOfProject/dashboard.png)

### Academic Resources

![Academic Resources](screenshotsOfProject/resources.png)

### SGPA Calculator

![SGPA Calculator](screenshotsOfProject/sgpa-calculator.png)

### Overall CGPA Calculator

![Overall CGPA Calculator](screenshotsOfProject/overall-cgpa.png)

### Bookmarks

![Bookmarks](screenshotsOfProject/bookmarks.png)

### Student Profile

![Student Profile](screenshotsOfProject/profile.png)

---

## Project Structure

```text
AcademicHub/
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── app.js
│   ├── resources.js
│   ├── cgpa.js
│   ├── overall_cgpa.js
│   ├── storage.js
│   └── profile.js
│
├── screenshots/
│   └── PROJECT/
│       ├── dashboard.png
│       ├── resources.png
│       ├── sgpa-calculator.png
│       ├── overall-cgpa.png
│       ├── bookmarks.png
│       └── profile.png
│
├── index.html
│
└── README.md
```

---

## How to Run

Follow these steps to run AcademicHub on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/Avinash-M101/Academic-Resource-CGPA-Portal.git
```

### 2. Open the Project Folder

```bash
cd AcademicHub
```

### 3. Open the Project in VS Code

```bash
code .
```

### 4. Install Live Server

Install the Live Server extension in VS Code if it is not already installed.

### 5. Run the Application

- Open `index.html`.
- Right-click anywhere in the editor.
- Select **Open with Live Server**.

The application will open in your default web browser.

---

## Data Storage

AcademicHub currently uses browser LocalStorage to save student profile information and bookmarked resources.

- Profile information remains saved after refreshing the page.
- Bookmarked resources remain available in the same browser.
- No backend or database is currently implemented.

---

## Future Scope & Planned Improvements

AcademicHub is currently a frontend-based project. The long-term goal is to develop it into a complete academic resource platform where students can find their study materials and learning resources in one place.

The following improvements are planned for future development:

- **Backend Development:** Integrate a backend to manage student accounts, academic resources, and application data.

- **Database Integration:** Store study materials, student information, subjects, and other academic resources in a database.

- **Deployment:** Deploy the application so students can access it online from anywhere.

- **Centralized Study Materials:** Provide subject-wise notes, previous year question papers, assignments, and other study materials in one place.

- **Syllabus-Based Learning:** Organize resources according to university syllabus, subjects, chapters, and individual topics.

- **YouTube Learning Resources:** Provide selected YouTube channels, playlists, and video links for different subjects and topics.

- **Chapter-Wise Video Recommendations:** Provide relevant videos for each chapter and topic to help students follow their syllabus in a structured way.

- **Quality Learning Resources:** Focus on useful and relevant educational content from reliable learning channels and sources.

The ultimate vision is to make AcademicHub a centralized learning platform where students can search for a subject such as DBMS and find its notes, previous year papers, syllabus-based topics, and useful video lectures without having to search across multiple platforms.

---

## Project Status

**Currently Under Development**

The frontend and core features have been implemented and tested. Backend integration, database connectivity, deployment, and advanced academic resource management are planned for future development.

---

## Author

**AVINASH KUMAR**

Developed as a student web development project.