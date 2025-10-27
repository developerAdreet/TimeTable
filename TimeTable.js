// Description list for each subject
const descriptions = {
  "Core Java": "Revise the OOPs topics,Practice questions from Indiabix on all java topics.",
  "Web technologies": "HTML, CSS, JavaScript,BootStrap fundamentals for front-end development.",
  "SQL": "Revise queries, joins, constraints, and relational database with.",
  "Lunch break": "Time to recharge and relax before the next session 🍱",
  "Advanced java": "Cover Servlets, JSP, JDBC, and backend integration(Hiberante & Spring).",
  "Agile methodology": "Revise entire process.",
  "Git/maven/jenkins/aws": "DevOps essentials — version control, CI/CD, and cloud basics.",
  "Programming": "Learn,Revise,Practice => Problem-solving, logic building(topics:number system,star pattern,array,string)."
};

// Get popup elements
const popup = document.getElementById("popup");
const descText = document.getElementById("descText");
const closePopup = document.getElementById("closePopup");

// Add event listener for every subject cell
document.querySelectorAll("td").forEach(cell => {
  const subject = cell.textContent.trim();

  // If the subject name matches one in our list
  if (descriptions[subject]) {
    cell.style.cursor = "pointer"; // show clickable
    cell.addEventListener("click", () => {
      descText.textContent = descriptions[subject];
      popup.style.display = "block";
    });
  }
});

// Close button logic
closePopup.addEventListener("click", () => popup.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});
