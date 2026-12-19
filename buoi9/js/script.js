const jobs_data = [];

const ul_jobs = document.getElementById("ul_jobs");
const ip_job = document.getElementById("ip_job");
const btn_add = document.getElementById("btn_add");

function renderJobs() {
    const list_li_job = jobs_data.map((job) => {
        return `
        <li id="${job.id}">
            <div style="${job.completed ? 'text-decoration: line-through;' : ''}">
                ${job.name}
            </div>
            <div>
                <i class="fa-solid fa-square-check" 
                   onclick="done(${job.id})"
                   style="${job.completed ? 'opacity: 0.4; pointer-events: none;' : 'cursor: pointer;'}">
                </i>
                <i class="fa-solid fa-delete-left" 
                   onclick="removeJob(${job.id})"
                   style="color: red; cursor: pointer;">
                </i>
            </div>
        </li>
        `;
    });
    ul_jobs.innerHTML = list_li_job.join("");
}

renderJobs();

function addJob() {
    const value = ip_job.value.trim();
    if (!value) return;

    jobs_data.push({
        id: Date.now(),
        name: value,
        completed: false,
    });
    ip_job.value = "";
    renderJobs();
}

function removeJob(idJob) {
    const index = jobs_data.findIndex((v) => v.id === idJob);
    if (index !== -1) {
        jobs_data.splice(index, 1);
        renderJobs();
    }
}

function done(idJob) {
    const index = jobs_data.findIndex((v) => v.id === idJob);
    if (index !== -1) {
        jobs_data[index].completed = true;
        renderJobs();
    }
}

btn_add.addEventListener("click", () => {
    addJob();
});

ip_job.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        addJob();
    }
});
