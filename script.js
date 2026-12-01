// =========================================================
// BUzz - Student Skill Swap JavaScript (Module 3)
// =========================================================

const skillProfiles = [
    {
        id: 1,
        name: "Abhay Pratap Singh Sengar",
        email: "S26CSEU1332@bennett.edu.in",
        avatar: "assets/abhay.jpg",
        teach: "C++ Algorithms & Competitive Logic",
        want: "Graphic Design & Posters",
        category: "Coding",
        level: "Intermediate"
    },
    {
        id: 2,
        name: "Shlok Parth",
        email: "S26CSEU1295@bennett.in",
        avatar: "assets/shlok.jpg",
        teach: "Python File Handling & Data Structures",
        want: "UI/UX Wireframing & Figma",
        category: "Coding",
        level: "Intermediate"
    },
    {
        id: 3,
        name: "Abhishek Singh",
        email: "S26CSEU1340@bennett.edu.in",
        avatar: "assets/abhishek.jpg",
        teach: "Engineering Mathematics & Linear Algebra",
        want: "JavaScript DOM & Events",
        category: "Academics",
        level: "Advanced"
    },
    {
        id: 4,
        name: "Arnav Gaur",
        email: "S26CSEU1324@bennett.edu.in",
        avatar: "assets/arnav.jpg",
        teach: "HTML5, CSS3 Flexbox & Responsive Layouts",
        want: "Acoustic Guitar Chords",
        category: "Design",
        level: "Intermediate"
    },
    {
        id: 5,
        name: "Abhinav Chauhan",
        email: "S26CSEU1326@bennett.edu.in",
        avatar: "assets/abhinav.jpg",
        teach: "Canva Infographics & Presentation Design",
        want: "Python Basics & Loops",
        category: "Design",
        level: "Intermediate"
    },
    {
        id: 6,
        name: "Rohan Verma",
        email: "rohan.sample@example.com",
        avatar: "assets/sample-1.svg",
        teach: "Acoustic Guitar & Fingerpicking",
        want: "Web Development Basics",
        category: "Music",
        level: "Beginner Friendly"
    },
    {
        id: 7,
        name: "Ananya Sharma",
        email: "ananya.sample@example.com",
        avatar: "assets/sample-2.svg",
        teach: "Digital Logic & Verilog Fundamentals",
        want: "Public Speaking & Pitching",
        category: "Academics",
        level: "Intermediate"
    },
    {
        id: 8,
        name: "Kabir Mehta",
        email: "kabir.sample@example.com",
        avatar: "assets/sample-3.svg",
        teach: "Photography Composition & Photo Editing",
        want: "C++ Object-Oriented Programming",
        category: "Music",
        level: "Beginner Friendly"
    }
];

const skillsGrid = document.getElementById("skillsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const addSkillForm = document.getElementById("addSkillForm");
const formMessage = document.getElementById("formMessage");

const swapModal = document.getElementById("swapModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalPeerInfo = document.getElementById("modalPeerInfo");
const swapRequestForm = document.getElementById("swapRequestForm");

function renderSkillCards(profilesList) {
    skillsGrid.innerHTML = "";

    if (profilesList.length === 0) {
        skillsGrid.innerHTML = "<p>No matching skills found. Try another word or add yours below.</p>";
        return;
    }

    profilesList.forEach(function (student) {
        const card = document.createElement("article");
        card.className = "skill-card";

        card.innerHTML = `
            <div>
                <div class="card-header-row">
                    <span class="domain-badge">${student.category}</span>
                    <span class="level-text">${student.level}</span>
                </div>
                <div class="student-row">
                    <img src="${student.avatar}" alt="${student.name}" class="student-avatar">
                    <div class="student-details">
                        <h3>${student.name}</h3>
                        <p class="student-email">${student.email}</p>
                    </div>
                </div>
                <div class="skill-box">
                    <p><strong>Teaches:</strong> ${student.teach}</p>
                    <p><strong>Wants to Learn:</strong> ${student.want}</p>
                </div>
            </div>
            <button class="btn btn-secondary full-width" onclick="openSwapModal('${student.name}', '${student.teach}')">
                Request Skill Swap
            </button>
        `;

        skillsGrid.appendChild(card);
    });
}

function filterSkills() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredList = skillProfiles.filter(function (student) {
        const matchesSearch =
            student.teach.toLowerCase().includes(searchText) ||
            student.want.toLowerCase().includes(searchText) ||
            student.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" || student.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderSkillCards(filteredList);
}

searchInput.addEventListener("input", filterSkills);
categoryFilter.addEventListener("change", filterSkills);

addSkillForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const teach = document.getElementById("skillOffer").value.trim();
    const want = document.getElementById("skillWant").value.trim();
    const category = document.getElementById("skillCategory").value;
    const level = document.getElementById("experienceLevel").value;

    if (name === "" || email === "" || teach === "" || want === "" || category === "") {
        formMessage.textContent = "Fill all required (*) fields first.";
        formMessage.className = "form-message error-text";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent = "Enter a valid email ID.";
        formMessage.className = "form-message error-text";
        return;
    }

    const sampleIndex = (skillProfiles.length % 3) + 1;

    const newStudent = {
        id: skillProfiles.length + 1,
        name: name,
        email: email,
        avatar: `assets/sample-${sampleIndex}.svg`,
        teach: teach,
        want: want,
        category: category,
        level: level
    };

    skillProfiles.unshift(newStudent);
    renderSkillCards(skillProfiles);

    formMessage.textContent = "Added your card to our directory!";
    formMessage.className = "form-message success-text";
    addSkillForm.reset();
});

function openSwapModal(peerName, peerSkill) {
    modalPeerInfo.textContent = `Swap request for ${peerName} (${peerSkill}).`;
    swapModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", function () {
    swapModal.classList.add("hidden");
});

swapRequestForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const requester = document.getElementById("requesterName").value.trim();
    const offered = document.getElementById("offeredBack").value.trim();

    if (requester && offered) {
        alert(`Swap request sent! ${requester} offered "${offered}".`);
        swapRequestForm.reset();
        swapModal.classList.add("hidden");
    }
});

renderSkillCards(skillProfiles);
