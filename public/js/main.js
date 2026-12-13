// Purpose: Frontend interactivity and fetch() calls to our Express API 

//1. Detect which page is currently loaded (Skills, Jobs, Portfolio, or Networking)
//2. Skills Page: Call GET /api/skills -> render cards -> listen for "Mark as Practiced" click -> send PATCH /api/skills/:id/practice and flip button to "Completed"
//3. Jobs Page: Listen for search form submit -> call GET /api/jobs?search=... -> render jobs or show error 
//4. Portfolio Page: Listen for form submit -> send POST /api/portfolio -> render summary or show error 
//5. Networking Page: Add click listeners to "Copy Template" buttons 

// 1. DETECT WHICH PAGE IS LOADED

const skillsContainer = document.getElementById("skills-container");
const jobSearchForm = document.getElementById("job-search-form");
const portfolioForm = document.getElementById("portfolio-form");
const copyButtons = document.querySelectorAll(".copy-btn");


// 2. FOUNDATIONAL SKILLS PAGE

// Check if the skills page is loaded
if (skillsContainer) {

    const skillsStatus = document.getElementById("skills-status");
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Get skills from the API
    async function getSkills(category = "") {

        skillsStatus.textContent = "Loading skills...";

        try {

            let url = "/api/skills";

            // Check if a category was selected
            if (category !== "") {
                url = `/api/skills?category=${category}`;
            }

            const response = await fetch(url);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to load skills.");
            }

            // Display the skills
            renderSkills(data.skills);

            skillsStatus.textContent = "";

        } catch (error) {
            skillsStatus.textContent = error.message;
        }
    }


    // Create a card for each skill
    function renderSkills(skills) {

        // Clear previous results
        skillsContainer.innerHTML = "";

        skills.forEach(skill => {

            const card = document.createElement("div");
            card.className = "card";

            // Add the skill title
            const title = document.createElement("h3");
            title.textContent = skill.title;

            // Add the category
            const category = document.createElement("p");
            category.textContent = skill.category;

            // Add the description
            const description = document.createElement("p");
            description.textContent = skill.description;

            card.appendChild(title);
            card.appendChild(category);
            card.appendChild(description);

            // Create links for each learning resource
            skill.resources.forEach(resource => {

                const link = document.createElement("a");
                link.href = resource.url;
                link.textContent = resource.title;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                const resourceItem = document.createElement("p");
                resourceItem.appendChild(link);

                card.appendChild(resourceItem);
            });

            // Create the practice button
            const button = document.createElement("button");
            button.className = "btn";

            // Check if the skill has already been practiced
            if (skill.practiced) {
                button.textContent = "Completed";
                button.disabled = true;
            } else {
                button.textContent = "Mark as Practiced";
            }

            // Listen for the practice button click
            button.addEventListener("click", async function() {

                try {

                    const response = await fetch(
                        `/api/skills/${skill.id}/practice`,
                        {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                practiced: true
                            })
                        }
                    );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Unable to update skill.");
            }
                    button.textContent = "Completed";
                    button.disabled = true;

                } catch (error) {
                    skillsStatus.textContent = error.message;
                }
            });

            card.appendChild(button);
            skillsContainer.appendChild(card);
        });
    }


    // Listen for the user to select a category
    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            const category = button.dataset.category;

            getSkills(category);
        });
    });

    // Display all skills when the page loads
    getSkills();
}


// 3. JOB SEARCH PAGE

// Check if the job search page is loaded
if (jobSearchForm) {

    const jobStatus = document.getElementById("job-status");
    const jobsContainer = document.getElementById("jobs-container");

    // Listen for the search form to be submitted
    jobSearchForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Get the user's search input
        const search = document.getElementById("job-query").value.trim();

        // Clear previous search results
        jobsContainer.innerHTML = "";

        // Check if the user entered a search
        if (search.length < 2) {
            jobStatus.textContent = "Enter at least 2 characters.";
            return;
        }

        jobStatus.textContent = "Searching for jobs...";

        try {

            // Send the search request to the API
            const response = await fetch(
                `/api/jobs?search=${encodeURIComponent(search)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to retrieve jobs.");
            }

            // Check if any jobs were found
            if (data.jobs.length === 0) {

                jobStatus.textContent = "No jobs found.";

            } else {

                jobStatus.textContent = `${data.jobs.length} jobs found.`;

                renderJobs(data.jobs);
            }

        } catch (error) {
            jobStatus.textContent = error.message;
        }
    });


    // Create a card for each job
    function renderJobs(jobs) {

        jobs.forEach(job => {

            const card = document.createElement("div");
            card.className = "card";

            // Add the job title
            const title = document.createElement("h3");
            title.textContent = job.title;

            // Add the company name
            const company = document.createElement("p");
            company.textContent = job.company;

            // Add the job location
            const location = document.createElement("p");
            location.textContent = job.location;

            // Add the link to the job
            const link = document.createElement("a");
            link.href = job.url;
            link.textContent = "View Job";
            link.className = "btn";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            // Add the information to the card
            card.appendChild(title);
            card.appendChild(company);
            card.appendChild(location);
            card.appendChild(link);

            // Display the card on the page
            jobsContainer.appendChild(card);
        });
    }
}


// 4. PORTFOLIO BUILDER PAGE

// Check if the portfolio page is loaded
if (portfolioForm) {

    const portfolioError = document.getElementById("portfolio-error");
    const summaryOutput = document.getElementById("summary-output");

    // Listen for the form to be submitted
    portfolioForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Clear previous errors and results
        portfolioError.textContent = "";
        summaryOutput.innerHTML = "";

        // Collect the user's information
        const name = document.getElementById("dev-name").value.trim();
        const roleGoal = document.getElementById("role-goal").value.trim();
        const skills = document.getElementById("skills-list").value;
        const projectLink = document.getElementById("project-link").value.trim();

        // Convert the skills into an array
        const skillsArray = skills.split(",");

        // Remove extra spaces
        const trimmedSkills = skillsArray.map(skill => skill.trim());

        // Remove empty skills from the array
        const completedSkills = trimmedSkills.filter(skill => skill !== "");

        // Check that the required information was entered
        if (!name || !roleGoal || completedSkills.length === 0 || !projectLink) {

            portfolioError.textContent = "Please complete all fields.";
            return;
        }

        // Create an object with the user's information
        const portfolio = {
            name: name,
            roleGoal: roleGoal,
            completedSkills: completedSkills,
            projectLink: projectLink
        };

        try {

            // Send the portfolio information to the API
            const response = await fetch("/api/portfolio", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(portfolio)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to create portfolio summary.");
            }

            // Display the completed summary
            renderSummary(data.summary);

        } catch (error) {
            portfolioError.textContent = error.message;
        }
    });


    // Create a card to display the portfolio summary
    function renderSummary(summary) {

        const card = document.createElement("div");
        card.className = "card";

        // Display the user's name
        const name = document.createElement("h2");
        name.textContent = summary.name;

        // Display the user's target role
        const role = document.createElement("p");
        role.textContent = `Target Role: ${summary.roleGoal}`;

        // Create a list of completed skills
        const skillsTitle = document.createElement("h3");
        skillsTitle.textContent = "Completed Skills";

        const skillsList = document.createElement("ul");

        summary.completedSkills.forEach(skill => {

            const item = document.createElement("li");
            item.textContent = skill;

            skillsList.appendChild(item);
        });

        // Display the user's project link
        const project = document.createElement("a");
        project.href = summary.projectLink;
        project.textContent = "View Project";
        project.target = "_blank";
        project.rel = "noopener noreferrer";

        // Display the date the summary was created
        const date = document.createElement("p");
        date.textContent = `Created: ${summary.createdDate}`;

        // Add the information to the card
        card.appendChild(name);
        card.appendChild(role);
        card.appendChild(skillsTitle);
        card.appendChild(skillsList);
        card.appendChild(project);
        card.appendChild(date);

        // Display the summary on the page
        summaryOutput.appendChild(card);
    }
}


// 5. NETWORKING PAGE

// Listen for the user to click a Copy Template button
copyButtons.forEach(button => {

    button.addEventListener("click", async function() {

        // Get the template associated with the button
        const template = button.dataset.template;

        try {

            // Copy the template to the user's clipboard
            await navigator.clipboard.writeText(template);

            button.textContent = "Copied!";

        } catch (error) {
            button.textContent = "Unable to Copy";
        }
    });
});