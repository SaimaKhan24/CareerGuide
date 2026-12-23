
/* =========================================
   AI CAREER GUIDE
   Refined Main JavaScript
========================================= */


/* =========================================
   1. CAREER DATABASE
========================================= */

const careerForm = document.getElementById("careerForm");

const careerData = [
    {
        name: "Software Developer",
        keywords: ["java", "programming", "coding", "c++", "python"],
        description: "Develops software applications and programs.",
        skills: ["Java", "Problem Solving", "Data Structures"]
    },
    {
        name: "Web Developer",
        keywords: ["html", "css", "javascript", "web", "design"],
        description: "Creates and maintains websites.",
        skills: ["HTML", "CSS", "JavaScript"]
    },
    {
        name: "Data Analyst",
        keywords: ["data", "statistics", "python", "excel", "numbers"],
        description: "Studies data to find useful information.",
        skills: ["Python", "SQL", "Statistics"]
    },
    {
        name: "UI/UX Designer",
        keywords: ["design", "creativity", "art", "user interface"],
        description: "Designs websites and apps that are easy to use.",
        skills: ["Figma", "Creativity", "User Research"]
    },
    {
        name: "Cybersecurity Analyst",
        keywords: ["security", "network", "ethical hacking", "cyber"],
        description: "Helps protect computer systems and networks.",
        skills: ["Networking", "Security Basics", "Linux"]
    },
    {
        name: "AI/ML Engineer",
        keywords: ["ai", "machine learning", "python", "mathematics"],
        description: "Builds systems that learn from data.",
        skills: ["Python", "Machine Learning", "Mathematics"]
    },
    {
        name: "Cloud Engineer",
        keywords: ["cloud", "network", "aws", "servers"],
        description: "Works with cloud-based systems and services.",
        skills: ["Cloud Computing", "Networking", "Linux"]
    }
];


/* =========================================
   2. CAREER PREFERENCES
========================================= */

const careerPreferences = {
    "Software Developer": {
        activity: ["coding"],
        workStyle: ["analytical", "technical", "problem-solving"],
        priority: ["innovation", "growth", "stability"]
    },

    "Web Developer": {
        activity: ["coding", "design"],
        workStyle: ["creative", "technical", "problem-solving"],
        priority: ["creativity", "innovation", "growth"]
    },

    "Data Analyst": {
        activity: ["data"],
        workStyle: ["analytical", "research", "problem-solving"],
        priority: ["growth", "stability", "impact"]
    },

    "UI/UX Designer": {
        activity: ["design"],
        workStyle: ["creative", "research"],
        priority: ["creativity", "innovation", "impact"]
    },

    "Cybersecurity Analyst": {
        activity: ["security"],
        workStyle: ["analytical", "technical", "problem-solving"],
        priority: ["stability", "growth", "impact"]
    },

    "AI/ML Engineer": {
        activity: ["ai", "coding", "data"],
        workStyle: ["analytical", "research", "technical"],
        priority: ["innovation", "growth", "impact"]
    },

    "Cloud Engineer": {
        activity: ["cloud"],
        workStyle: ["technical", "analytical", "problem-solving"],
        priority: ["stability", "growth", "innovation"]
    }
};


/* =========================================
   3. CAREER DETAILS
========================================= */

const careerDetails = {
    "Software Developer": {
        roles: [
            "Software Engineer",
            "Backend Developer",
            "Application Developer"
        ],
        tools: ["Java", "Python", "Git", "VS Code"]
    },

    "Web Developer": {
        roles: [
            "Frontend Developer",
            "Backend Developer",
            "Full Stack Developer"
        ],
        tools: ["HTML", "CSS", "JavaScript", "React"]
    },

    "Data Analyst": {
        roles: [
            "Data Analyst",
            "Business Analyst",
            "Reporting Analyst"
        ],
        tools: ["Python", "Excel", "SQL", "Power BI"]
    },

    "UI/UX Designer": {
        roles: [
            "UI Designer",
            "UX Designer",
            "Product Designer"
        ],
        tools: ["Figma", "Adobe XD", "FigJam"]
    },

    "Cybersecurity Analyst": {
        roles: [
            "Security Analyst",
            "SOC Analyst",
            "Security Consultant"
        ],
        tools: ["Linux", "Networking Tools", "Security Frameworks"]
    },

    "AI/ML Engineer": {
        roles: [
            "Machine Learning Engineer",
            "AI Developer",
            "ML Research Assistant"
        ],
        tools: ["Python", "TensorFlow", "Scikit-learn"]
    },

    "Cloud Engineer": {
        roles: [
            "Cloud Engineer",
            "Cloud Administrator",
            "DevOps Engineer"
        ],
        tools: ["AWS", "Azure", "Linux", "Docker"]
    }
};


/* =========================================
   4. HELPER FUNCTIONS
========================================= */

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent = value;
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


function getStudentSkills() {
    const skillsInput = getElement("skills");

    if (!skillsInput) return [];

    return skillsInput.value
        .toLowerCase()
        .split(/[,;\n]+/)
        .map(skill => skill.trim())
        .filter(Boolean);
}

// Normalize text before matching.
function normalizeMatchText(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/[^a-z0-9+#]+/g, " ")
        .trim()
        .replace(/\s+/g, " ");
}

// Check complete words or phrases instead of partial words.
function matchesTerm(text, term) {
    const normalizedText = normalizeMatchText(text);
    const normalizedTerm = normalizeMatchText(term);

    if (!normalizedText || !normalizedTerm) return false;

    return (` ${normalizedText} `).includes(` ${normalizedTerm} `);
}

// Alternative names for commonly used skills.
const skillAliases = {
    "javascript": ["js"],
    "html": ["html5"],
    "css": ["css3"],
    "data structures": ["dsa"],
    "problem solving": ["logical thinking", "problem-solving"],
    "machine learning": ["ml"],
    "user research": ["ux research"],
    "cloud computing": ["cloud technology"],
    "networking": ["computer networks"],
    "mathematics": ["math"],
    "statistics": ["statistical analysis"],
    "security basics": ["cybersecurity basics"]
};

// Match a required skill with its accepted alternatives.
function hasSkill(studentSkills, requiredSkill) {
    const alternatives = skillAliases[requiredSkill.toLowerCase()] || [];

    return [requiredSkill, ...alternatives].some(term =>
        studentSkills.some(studentSkill =>
            matchesTerm(studentSkill, term)
        )
    );
}

// Related interest phrases.
const interestAliases = {
    "coding": ["programming", "software development", "app development"],
    "design": ["visual design", "creative design", "user interface"],
    "data": ["data analysis", "analytics", "working with data"],
    "security": ["cybersecurity", "protecting systems"],
    "cloud": ["cloud computing", "cloud technology"],
    "ai": ["artificial intelligence", "machine learning"],
    "web": ["website development", "websites"]
};

function hasInterest(studentInterests, keyword) {
    const alternatives = interestAliases[keyword.toLowerCase()] || [];

    return [keyword, ...alternatives].some(term =>
        matchesTerm(studentInterests, term)
    );
}


function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Could not save information:", error);
    }
}

function readFromStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch (error) {
        console.error("Could not load saved information:", error);
        return null;
    }
}


/* =========================================
   5. IMPROVED HYBRID CAREER ASSESSMENT
========================================= */

if (careerForm) {

    careerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = getElement("name").value.trim();
        const education = getElement("education").value.trim();

        const skillsInput = getElement("skills").value;
        const interestsInput = getElement("interests").value;

        const studentSkills = getStudentSkills();

        const activity = getElement("activity").value;
        const workStyle = getElement("workStyle").value;
        const priority = getElement("priority").value;

        // Validate student information.
        if (!name || !education || !skillsInput.trim() ||
            !interestsInput.trim() || !activity ||
            !workStyle || !priority) {

            alert("Please complete all assessment fields.");
            return;
        }

        const studentProfile = {
            name,
            education,
            skills: skillsInput,
            interests: interestsInput,
            activity,
            workStyle,
            priority,
            assessmentDate: new Date().toLocaleDateString()
        };

        saveToStorage("studentProfile", studentProfile);

        // Calculate compatibility for every career.
        const recommendations = careerData.map(career => {

            const preferences = careerPreferences[career.name];

            // 1. SKILL MATCH — 40%
            const matchedSkills = career.skills.filter(skill =>
                hasSkill(studentSkills, skill)
            );

            const skillScore = Math.round(
                (matchedSkills.length / career.skills.length) * 40
            );

            // 2. INTEREST MATCH — 20%
            const matchedInterests = career.keywords.filter(keyword =>
                hasInterest(interestsInput, keyword)
            );

            const interestScore = Math.round(
                (matchedInterests.length / career.keywords.length) * 20
            );

            // 3. ACTIVITY MATCH — 20%
            const activityScore =
                preferences.activity.includes(activity) ? 20 : 0;

            // 4. WORK STYLE MATCH — 15%
            const workStyleScore =
                preferences.workStyle.includes(workStyle) ? 15 : 0;

            // 5. CAREER PRIORITY MATCH — 5%
            const priorityScore =
                preferences.priority.includes(priority) ? 5 : 0;

            // Final compatibility score.
            const score = Math.min(
                100,
                skillScore +
                interestScore +
                activityScore +
                workStyleScore +
                priorityScore
            );

            // Explain why the career matches.
            const reasons = [];

            if (matchedSkills.length) {
                reasons.push(
                    "Matching skills: " + matchedSkills.join(", ")
                );
            }

            if (matchedInterests.length) {
                reasons.push(
                    "Related interests: " + matchedInterests.join(", ")
                );
            }

            const questionnaireReasons = [];

            if (activityScore) {
                questionnaireReasons.push("Preferred activity");
            }

            if (workStyleScore) {
                questionnaireReasons.push("Preferred work style");
            }

            if (priorityScore) {
                questionnaireReasons.push("Career priority");
            }

            return {
                ...career,

                score,

                reasons,
                questionnaireReasons,

                matchedSkills,
                matchedInterests,

                skillScore,
                interestScore,
                activityScore,
                workStyleScore,
                priorityScore
            };

        });

        // Rank by total score.
        // Use skill and interest scores to break ties.
        recommendations.sort((a, b) =>
            b.score - a.score ||
            b.skillScore - a.skillScore ||
            b.interestScore - a.interestScore
        );

        // Save the updated results.
        saveToStorage("careerRecommendations", recommendations);


// Save this assessment in the student's history.
const storedHistory = readFromStorage("assessmentHistory");
let assessmentHistory = Array.isArray(storedHistory) ? storedHistory : [];

const assessmentRecord = {
    id: Date.now(),
    date: new Date().toLocaleString(),

    studentName: name,
    education: education,

    skills: skillsInput,
    interests: interestsInput,

    activity: activity,
    workStyle: workStyle,
    priority: priority,

    topCareer: recommendations[0]?.name || "Not available",
    topCareerScore: recommendations[0]?.score || 0,

    recommendations: recommendations
};

// Add the newest assessment at the beginning
assessmentHistory.unshift(assessmentRecord);

// Keep the latest 20 assessments
assessmentHistory = assessmentHistory.slice(0, 20);

saveToStorage("assessmentHistory", assessmentHistory);
        displayAssessmentHistory();

        // Update dashboard and recommendation cards.
        updateDashboard(studentProfile, recommendations);

        displayRecommendations(name, recommendations);

    });

}


/* =========================================
   6. DASHBOARD
========================================= */


/* =========================================
   ASSESSMENT HISTORY DISPLAY
========================================= */

function displayAssessmentHistory() {
    const historyList = getElement("assessmentHistoryList");
    const historyCount = getElement("historyCount");

    if (!historyList || !historyCount) return;

    const storedHistory = readFromStorage("assessmentHistory");
    const history = Array.isArray(storedHistory) ? storedHistory : [];

    historyCount.textContent =
        `${history.length} Assessment${history.length === 1 ? "" : "s"}`;

    if (history.length === 0) {
        historyList.innerHTML = `
            <p class="history-empty">
                Your completed assessments will appear here.
            </p>
        `;
        return;
    }

    historyList.innerHTML = history.map((record, index) => {
        const assessment = record || {};
        const score = Math.min(
            100,
            Math.max(0, Number(assessment.topCareerScore) || 0)
        );

        return `
            <div class="history-item">
                <div class="history-number">${index + 1}</div>

                <div class="history-details">
                    <h4>${escapeHTML(assessment.topCareer || "Not available")}</h4>
                    <p>${escapeHTML(assessment.date || "Date unavailable")}</p>
                </div>

                <div class="history-score">
                    <strong>${score}%</strong>
                    <span>Match</span>
                </div>
            </div>
        `;
    }).join("");
}


function updateDashboard(profile, recommendations) {

    setText("studentName", "Welcome, " + profile.name + "!");
    setText("studentEducation", profile.education);
    setText("dashboardInterests", profile.interests);
    setText(
        "dashboardWorkStyle",
        profile.workStyle.replace("-", " ")
    );
    setText("lastAssessment", profile.assessmentDate);

    setText("careerCount", recommendations.length);

    setText(
        "topCareer",
        recommendations.length
            ? recommendations[0].name
            : "Not Available"
    );

}

/* =========================================
   7. PERSONALIZED CAREER RECOMMENDATIONS
========================================= */

function displayRecommendations(name, recommendations, scroll = true) {

    const results = getElement("results");

    if (!results) return;

    if (!recommendations || recommendations.length === 0) {
        results.innerHTML = `
            <div class="no-results">
                <h3>Hello ${escapeHTML(name)}!</h3>
                <p>No recommendations are available yet. Try completing the assessment again.</p>
            </div>
        `;
        return;
    }

    results.innerHTML = `
        <h3>Hello ${escapeHTML(name)}!</h3>

        <h4>Your Career Recommendations</h4>

        <p>
            Explore these career paths based on your skills,
            interests and preferences.
        </p>

        ${recommendations.map((career, index) => {

            const matchLevel =
                career.score >= 75 ? "Strong Match" :
                career.score >= 50 ? "Good Match" :
                "Exploring";

            const nextSkills = career.skills.filter(skill =>
                !(career.matchedSkills || []).includes(skill)
            );

            return `
                <div class="career-card ${index === 0 ? "top-match" : ""}"
                     data-career="${escapeHTML(career.name)}">

                    ${index === 0
                        ? '<span class="top-match-label">✦ TOP CAREER MATCH</span>'
                        : ''
                    }

                    <div class="career-match-level">
                        ${matchLevel}
                    </div>

                    <h3>${escapeHTML(career.name)}</h3>

                    <div class="match-heading">
                        <span>Career compatibility</span>
                        <strong>${career.score}%</strong>
                    </div>

                    <div class="match-track">
                        <div class="match-fill"
                             style="width:${career.score}%">
                        </div>
                    </div>

                    <p>${escapeHTML(career.description)}</p>

                    <div class="career-insight">
                        <h4>Why this career matches</h4>

                        <p>
                            ${(career.reasons || []).length
                                ? career.reasons.map(escapeHTML).join("; ")
                                : "This career is suggested based on your questionnaire preferences."
                            }
                        </p>

                        <p>
                            <b>Preference alignment:</b>
                            ${(career.questionnaireReasons || []).length
                                ? career.questionnaireReasons.map(escapeHTML).join(", ")
                                : "There is room to explore your preferences further."
                            }
                        </p>
                    </div>

                    <div class="score-breakdown">
                        <h4>Your compatibility breakdown</h4>

                        <p>Skills: ${career.skillScore}/40</p>
                        <p>Interests: ${career.interestScore}/20</p>
                        <p>Activity: ${career.activityScore}/20</p>
                        <p>Work style: ${career.workStyleScore}/15</p>
                        <p>Career priority: ${career.priorityScore}/5</p>
                    </div>

                    <div class="career-next-skills">
                        <h4>Skills to explore next</h4>

                        <p>
                            ${nextSkills.length
                                ? nextSkills.map(escapeHTML).join(", ")
                                : "You matched all the skills listed in this career profile!"
                            }
                        </p>
                    </div>

                    <button type="button"
                            class="explore-career-btn"
                            onclick="showCareerDetails('${career.name}', this)">
                        Explore Career
                    </button>

                </div>
            `;
        }).join("")}
    `;

    if (scroll) {
        results.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

/* =========================================
   8. EXPLORE CAREER DETAILS
========================================= */

function showCareerDetails(careerName, button) {

    const career = careerDetails[careerName];
    const card = button.closest(".career-card");

    if (!career || !card) return;

    const currentDetails = card.querySelector(".career-details");

    // Close the selected details if already open.

    if (currentDetails) {
        currentDetails.remove();
        button.textContent = "Explore Career";
        return;
    }

    // Close details in other cards.

    document.querySelectorAll(".career-card").forEach(otherCard => {

        const details = otherCard.querySelector(".career-details");

        if (details) {
            details.remove();

            const otherButton =
                otherCard.querySelector(".explore-career-btn");

            if (otherButton) {
                otherButton.textContent = "Explore Career";
            }
        }

    });

    const detailsSection = document.createElement("div");

    detailsSection.className = "career-details";

    detailsSection.innerHTML = `

        <div class="career-details-heading">
            <span>YOUR CAREER EXPLORATION</span>
            <h3>${escapeHTML(careerName)}</h3>
            <p>Explore the opportunities and skills in this field.</p>
        </div>

        <div class="career-detail-block">
            <h4>Possible Job Roles</h4>
            <ul>
                ${career.roles.map(role =>
                    `<li>${escapeHTML(role)}</li>`
                ).join("")}
            </ul>
        </div>

        <div class="career-detail-block">
            <h4>Tools to Learn</h4>
            <p>${career.tools.map(escapeHTML).join(", ")}</p>
        </div>

        <div class="career-detail-block">
            <h4>Skill Gap Analysis</h4>
            <p>Compare your current skills with the skills required.</p>

            <button type="button"
                    onclick="analyzeSkills('${careerName}', this)">
                Analyze My Skills
            </button>

            <div class="skill-analysis"></div>
        </div>

        <div class="career-details-footer">
            <button type="button" onclick="closeCareerDetails(this)">
                Close Details
            </button>
        </div>

    `;

    card.appendChild(detailsSection);
    button.textContent = "Close Details";

    detailsSection.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* =========================================
   9. CAREER SKILL GAP ANALYSIS
========================================= */

function analyzeSkills(careerName, button) {

    const studentCareer = careerData.find(item =>
        item.name === careerName
    );

    if (!studentCareer || !button) return;

    const analysis = button.parentElement.querySelector(
        ".skill-analysis"
    );

    if (!analysis) return;

    const studentSkills = getStudentSkills();
    const requiredSkills = studentCareer.skills || [];

    // Use the common skill matching function
    const knownSkills = requiredSkills.filter(skill =>
        hasSkill(studentSkills, skill)
    );

    const missingSkills = requiredSkills.filter(skill =>
        !hasSkill(studentSkills, skill)
    );

    const percentage = requiredSkills.length
        ? Math.round(
            (knownSkills.length / requiredSkills.length) * 100
        )
        : 0;

    let readinessMessage = "";

    if (percentage === 100) {
        readinessMessage =
            "Excellent! You match all the skills listed for this career.";
    } else if (percentage >= 60) {
        readinessMessage =
            "Good progress! Focus on developing your remaining skills.";
    } else if (percentage >= 30) {
        readinessMessage =
            "You have a starting foundation. Keep building your skills step by step.";
    } else {
        readinessMessage =
            "This is your starting point. Begin with the fundamental skills.";
    }

    analysis.innerHTML = `

        <div class="skill-analysis-result">

            <h5>Skills You Already Have (${knownSkills.length})</h5>

            <p>
                ${knownSkills.length
                    ? knownSkills.map(escapeHTML).join(", ")
                    : "No matching skills found yet."
                }
            </p>

            <h5>Skills You Can Develop (${missingSkills.length})</h5>

            <p>
                ${missingSkills.length
                    ? missingSkills.map(escapeHTML).join(", ")
                    : "You have all the listed skills!"
                }
            </p>

            <h5>Your Skill Readiness</h5>

            <strong>${percentage}%</strong>

            <div class="match-track">
                <div
                    class="match-fill"
                    style="width: ${percentage}%">
                </div>
            </div>

            <div class="skill-readiness-message">
                ${escapeHTML(readinessMessage)}
            </div>

            ${missingSkills.length ? `
                <div class="skill-focus">
                    <h5>Your Next Learning Focus</h5>
                    <p>
                        Start exploring:
                        ${missingSkills.slice(0, 3)
                            .map(escapeHTML).join(", ")}
                    </p>
                </div>
            ` : ""}

        </div>

    `;

}


/* =========================================
   10. CAREER ASSISTANT CHATBOT
========================================= */

function sendMessage() {

    const input = getElement("userMessage");
    const chatMessages = getElement("chatMessages");

    if (!input || !chatMessages) return;

    const message = input.value.trim();

    if (!message) return;

    const userBubble = document.createElement("div");

    userBubble.className = "user-message";
    userBubble.textContent = message;

    chatMessages.appendChild(userBubble);

    const question = message.toLowerCase();

    let reply;

    if (question.includes("software")) {
        reply = "Software developers create applications and programs. Start with programming, data structures and practical projects.";
    }
    else if (question.includes("data")) {
        reply = "Data analysts work with information to find useful insights. Learn Python, SQL, Excel and data visualization.";
    }
    else if (question.includes("ai") || question.includes("machine learning")) {
        reply = "AI is an exciting field! Start with Python, mathematics, statistics and machine learning fundamentals.";
    }
    else if (question.includes("web")) {
        reply = "Web development involves creating websites. Start with HTML, CSS and JavaScript, then explore React.";
    }
    else if (question.includes("design") || question.includes("ui") || question.includes("ux")) {
        reply = "UI/UX design focuses on creating useful and easy-to-use digital experiences. Explore Figma, wireframing and user research.";
    }
    else if (question.includes("cyber")) {
        reply = "Cybersecurity focuses on protecting systems and networks. Start with networking, Linux and security fundamentals.";
    }
    else if (question.includes("cloud")) {
        reply = "Cloud engineers work with online infrastructure and services. Explore networking, Linux and cloud platforms.";
    }
    else if (question.includes("skill")) {
        reply = "Identify your interests, learn relevant technical skills and build practical projects to improve your abilities.";
    }
    else if (question.includes("career")) {
        reply = "Choosing a career depends on your interests, skills and goals. Explore different fields before making a decision.";
    }
    else if (/\\b(hello|hi)\\b/.test(question)) {
        reply = "Hello! Welcome to your Career Assistant. What career would you like to explore today?";
    }
    else {
        reply = "That's an interesting question! Try asking me about software development, AI, data analysis, web development, design or career skills.";
    }

    input.value = "";

    const botBubble = document.createElement("div");

    botBubble.className = "bot-message";
    botBubble.textContent = reply;

    chatMessages.appendChild(botBubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;

}


/* =========================================
   11. CHATBOT ENTER KEY
========================================= */

const chatInput = getElement("userMessage");

if (chatInput) {

    chatInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }

    });

}


/* =========================================
   12. LOAD SAVED PROFILE
========================================= */

window.addEventListener("load", function() {

    const savedProfile = readFromStorage("studentProfile");
    const savedCareers = readFromStorage("careerRecommendations");

    if (savedProfile) {

        setText("studentName", "Welcome, " + savedProfile.name + "!");

        setText(
            "studentEducation",
            savedProfile.education || "Not added yet"
        );

        setText(
            "dashboardInterests",
            savedProfile.interests || "Not added yet"
        );

        setText(
            "dashboardWorkStyle",
            savedProfile.workStyle
                ? savedProfile.workStyle.replace("-", " ")
                : "Not selected yet"
        );

        setText(
            "lastAssessment",
            savedProfile.assessmentDate || "Not available"
        );

        // Restore assessment form values.

        const fields = [
            "name",
            "education",
            "skills",
            "interests",
            "activity",
            "workStyle",
            "priority"
        ];

        fields.forEach(field => {

            const element = getElement(field);

            if (element) {
                element.value = savedProfile[field] || "";
            }

        });

    }

    if (savedCareers && savedCareers.length > 0) {

        setText("careerCount", savedCareers.length);
        setText("topCareer", savedCareers[0].name);

        if (savedProfile) {
            displayRecommendations(
                savedProfile.name,
                savedCareers,
                false
            );
        }

    }

    displayAssessmentHistory();

});


/* =========================================
   13. STANDALONE SKILL GAP ANALYSIS
========================================= */

function checkSkillGap() {

    const skillsInput = getElement("skills");
    const careerSelect = getElement("careerSelect");
    const result = getElement("skillGapResult");

    if (!skillsInput || !careerSelect || !result) return;

    const career = careerSelect.value;
    const studentSkills = getStudentSkills();

    // Keep the existing detailed skill requirements
    const requiredSkills = {

        "Software Developer": [
            { label: "Java", match: "Java" },
            { label: "Python", match: "Python" },
            { label: "DSA", match: "Data Structures" },
            { label: "Problem Solving", match: "Problem Solving" }
        ],

        "Data Analyst": [
            { label: "Python", match: "Python" },
            { label: "SQL", match: "SQL" },
            { label: "Excel", match: "Excel" },
            { label: "Statistics", match: "Statistics" }
        ],

        "AI/ML Engineer": [
            { label: "Python", match: "Python" },
            { label: "Mathematics", match: "Mathematics" },
            { label: "Machine Learning", match: "Machine Learning" },
            { label: "Statistics", match: "Statistics" }
        ],

        "Web Developer": [
            { label: "HTML", match: "HTML" },
            { label: "CSS", match: "CSS" },
            { label: "JavaScript", match: "JavaScript" },
            { label: "React", match: "React" }
        ],

        "UI/UX Designer": [
            { label: "Figma", match: "Figma" },
            { label: "Wireframing", match: "Wireframing" },
            { label: "Prototyping", match: "Prototyping" },
            { label: "User Research", match: "User Research" }
        ],

        "Cybersecurity Analyst": [
            { label: "Networking", match: "Networking" },
            { label: "Linux", match: "Linux" },
            { label: "Security Basics", match: "Security Basics" }
        ],

        "Cloud Engineer": [
            { label: "AWS", match: "AWS" },
            { label: "Azure", match: "Azure" },
            { label: "Linux", match: "Linux" },
            { label: "Networking", match: "Networking" }
        ]

    };

    const selectedSkills = requiredSkills[career];

    if (!selectedSkills) {
        result.innerHTML = "<p>Please select a valid career.</p>";
        return;
    }

    // Consistent matching through hasSkill()
    const known = selectedSkills.filter(item =>
        hasSkill(studentSkills, item.match)
    );

    const missing = selectedSkills.filter(item =>
        !hasSkill(studentSkills, item.match)
    );

    const percentage = Math.round(
        (known.length / selectedSkills.length) * 100
    );

    result.innerHTML = `

        <div class="skill-report">

            <span class="report-label">
                YOUR PERSONAL SKILL REPORT
            </span>

            <h3>${escapeHTML(career)}</h3>

            <div class="skill-score">
                <strong>${percentage}%</strong>
                <span>of listed skills matched</span>
            </div>

            <div class="skill-progress">
                <div style="width: ${percentage}%"></div>
            </div>

            <div class="skill-report-columns">

                <div>
                    <h4>✓ Skills You Have (${known.length})</h4>

                    ${known.length
                        ? known.map(item =>
                            `<p>✓ ${escapeHTML(item.label)}</p>`
                          ).join("")
                        : "<p>No matching skills yet.</p>"
                    }
                </div>

                <div>
                    <h4>Skills to Develop (${missing.length})</h4>

                    ${missing.length
                        ? missing.map(item =>
                            `<p>+ ${escapeHTML(item.label)}</p>`
                          ).join("")
                        : "<p>All listed skills matched!</p>"
                    }
                </div>

            </div>

            ${missing.length ? `
                <div class="report-note">
                    <strong>Suggested next focus:</strong>
                    ${missing.slice(0, 3)
                        .map(item => escapeHTML(item.label))
                        .join(", ")}
                </div>
            ` : `
                <div class="report-note">
                    Great progress! You match all the listed skills.
                </div>
            `}

        </div>

    `;

}


/* =========================================
   14. INTERACTIVE PERSONALIZED LEARNING PLAN
========================================= */

const learningPlans = {

    "Software Developer": [
        "Learn Java or Python basics",
        "Study Object-Oriented Programming",
        "Learn Data Structures and Algorithms",
        "Understand databases and SQL",
        "Build a Student Management System"
    ],

    "Data Analyst": [
        "Learn Python basics",
        "Learn Excel",
        "Study Statistics",
        "Learn SQL",
        "Build a Data Analysis Dashboard"
    ],

    "AI/ML Engineer": [
        "Learn Python",
        "Study Mathematics and Statistics",
        "Learn NumPy and Pandas",
        "Understand Machine Learning",
        "Build a Prediction Model"
    ],

    "Web Developer": [
        "Learn HTML",
        "Learn CSS",
        "Study JavaScript",
        "Learn React",
        "Build a Personal Portfolio Website"
    ],

    "UI/UX Designer": [
        "Learn design principles",
        "Study colour and typography",
        "Learn Figma",
        "Practice wireframing and prototyping",
        "Design a mobile application"
    ],

    "Cybersecurity Analyst": [
        "Learn computer networking",
        "Study Linux basics",
        "Understand operating systems",
        "Learn cybersecurity fundamentals",
        "Build a basic network security project"
    ],

    "Cloud Engineer": [
        "Learn networking basics",
        "Study Linux",
        "Understand cloud computing",
        "Explore AWS or Azure",
        "Deploy a simple web application"
    ]

};


// Generate and display the learning plan
function generateLearningPlan() {

    const careerSelect = getElement("planCareer");
    const result = getElement("learningPlanResult");

    if (!careerSelect || !result) return;

    const career = careerSelect.value;
    const plan = learningPlans[career];

    if (!plan) {
        result.innerHTML = "<p>Please select a career first.</p>";
        return;
    }

    const savedProgress = readFromStorage(
        "learningProgress"
    ) || {};

    const completedSteps = savedProgress[career] || [];

    const completedCount = completedSteps.length;
    const totalSteps = plan.length;

    const percentage = Math.round(
        (completedCount / totalSteps) * 100
    );

    result.innerHTML = `

        <div class="interactive-learning-plan">

            <div class="learning-plan-heading">

                <span class="report-label">
                    YOUR PERSONAL LEARNING ROADMAP
                </span>

                <h3>${escapeHTML(career)}</h3>

                <p>
                    Complete each step at your own pace.
                    Your progress will be saved automatically.
                </p>

            </div>

            <div class="learning-progress-summary">

                <div class="learning-progress-text">
                    <strong>Your Progress</strong>

                    <span id="learningProgressText">
                        ${completedCount} of ${totalSteps} completed
                    </span>
                </div>

                <div class="learning-progress-track">

                    <div
                        id="learningProgressFill"
                        style="width: ${percentage}%">
                    </div>

                </div>

                <strong id="learningProgressPercentage">
                    ${percentage}%
                </strong>

            </div>

            <div class="learning-steps">

                ${plan.map((step, index) => {

                    const isCompleted =
                        completedSteps.includes(index);

                    return `

                        <label class="learning-step
                            ${isCompleted ? "completed" : ""}">

                            <input
                                type="checkbox"
                                ${isCompleted ? "checked" : ""}
                                onchange="
                                    updateLearningProgress(
                                        ${index},
                                        this.checked
                                    )
                                "
                            >

                            <span class="learning-step-number">
                                ${index + 1}
                            </span>

                            <span class="learning-step-text">
                                ${escapeHTML(step)}
                            </span>

                        </label>

                    `;

                }).join("")}

            </div>

            <p class="learning-plan-note">
                ✦ Small consistent steps lead to meaningful progress.
            </p>

        </div>

    `;

}


// Save completed steps and refresh progress
function updateLearningProgress(stepIndex, isCompleted) {

    const careerSelect = getElement("planCareer");

    if (!careerSelect) return;

    const career = careerSelect.value;

    const storedProgress = readFromStorage("learningProgress");
    const savedProgress = storedProgress && typeof storedProgress === "object"
        ? storedProgress
        : {};

    let completedSteps = Array.isArray(savedProgress[career])
        ? savedProgress[career]
        : [];

    if (isCompleted) {

        if (!completedSteps.includes(stepIndex)) {
            completedSteps.push(stepIndex);
        }

    } else {

        completedSteps = completedSteps.filter(
            index => index !== stepIndex
        );

    }

    savedProgress[career] = completedSteps;

    saveToStorage("learningProgress", savedProgress);

    // Refresh the plan with updated progress
    generateLearningPlan();

}


/* =========================================
   15. CLOSE CAREER DETAILS
========================================= */

function closeCareerDetails(button) {

    const card = button.closest(".career-card");

    if (!card) return;

    const details = card.querySelector(".career-details");

    if (details) {
        details.remove();
    }

    const exploreButton =
        card.querySelector(".explore-career-btn");

    if (exploreButton) {
        exploreButton.textContent = "Explore Career";
    }

}

/* =========================================
   ACTIVE SIDEBAR SECTION HIGHLIGHT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    const sections = [
        "home",
        "dashboard",
        "assessment",
        "results",
        "skillGapSection",
        "learningPlanSection",
        "chatbot",
        "about"
    ];

    const observedSections = sections
        .map(id => document.getElementById(id))
        .filter(section => section);

    const observer = new IntersectionObserver(entries => {

        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                b.intersectionRatio - a.intersectionRatio
            );

        if (visibleSections.length > 0) {

            const activeId = visibleSections[0].target.id;

            sidebarLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${activeId}`
                );
            });
        }

    }, {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.15, 0.3, 0.5]
    });

    observedSections.forEach(section => observer.observe(section));

});
