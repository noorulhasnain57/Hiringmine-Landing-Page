const searchForm = document.getElementById("jobSearchForm");
const searchInput = document.getElementById("jobSearch");
const jobItems = [...document.querySelectorAll(".job-item")];
const noJobsMessage = document.getElementById("noJobs");

function filterJobs(query) {
  const searchTerm = query.trim().toLowerCase();
  let visibleJobs = 0;

  jobItems.forEach((job) => {
    const searchableText = job.dataset.search.toLowerCase();
    const matches = searchableText.includes(searchTerm);

    job.classList.toggle("d-none", !matches);
    if (matches) visibleJobs += 1;
  });

  noJobsMessage.classList.toggle("d-none", visibleJobs > 0);
  document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterJobs(searchInput.value);
});

document.querySelectorAll(".skill-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    searchInput.value = chip.textContent;
    filterJobs(chip.textContent);
  });
});

document.getElementById("assistantForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const question = document.getElementById("assistantQuestion");
  const reply = document.getElementById("assistantReply");

  if (!question.value.trim()) return;

  reply.textContent =
    "Demo assistant: try searching by a job title or skill above.";
  question.value = "";
});