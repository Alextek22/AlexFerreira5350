// LW 12 

// 1.a, 1.b, 1.c
let skills = [
  { name: "HTML", status: "Completed", xp: 50 },
  { name: "CSS", status: "Completed", xp: 60 },
  { name: "JavaScript", status: "In Progress", xp: 70 },
  { name: "Git", status: "Completed", xp: 40 },
  { name: "MATLAB", status: "In Progress", xp: 60 },
  { name: "Bootstrap", status: "Planned", xp: 40 }
];

// Complementary 1.b, 1.c
let savedSkills = localStorage.getItem("lw12Skills");
if (savedSkills) {
  skills = JSON.parse(savedSkills);
}

// 6.a - Function 1: render skill cards
function renderSkills() {
  // 1.d
  let plannedBox = document.getElementById("planned-cards");
  let progressBox = document.getElementById("in-progress-cards");
  let completedBox = document.getElementById("completed-cards");

  plannedBox.innerHTML = "";
  progressBox.innerHTML = "";
  completedBox.innerHTML = "";

  for (let i = 0; i < skills.length; i++) {
    let s = skills[i];
    let card = document.createElement("div");
    card.className = "skill-card";

    // 1.e & 2.a
    card.innerHTML =
      "<p><strong>" + s.name + "</strong></p>" +
      "<p>" + s.xp + " XP</p>" +
      "<select onchange='changeStatus(" + i + ", this.value)'>" +
      "<option value='Planned'" + (s.status === "Planned" ? " selected" : "") + ">Planned</option>" +
      "<option value='In Progress'" + (s.status === "In Progress" ? " selected" : "") + ">In Progress</option>" +
      "<option value='Completed'" + (s.status === "Completed" ? " selected" : "") + ">Completed</option>" +
      "</select>";

    // 2.b
    if (s.status === "Planned") {
      plannedBox.appendChild(card);
    } else if (s.status === "In Progress") {
      progressBox.appendChild(card);
    } else if (s.status === "Completed") {
      completedBox.appendChild(card);
    }
  }
}

// 2.c, 2.d, 3.a-d, 4.a-c, 5.a-b 
function updateProgress() {
  let totalXp = 0;
  let completedCount = 0;

  for (let i = 0; i < skills.length; i++) {
    if (skills[i].status === "Completed") {
      totalXp = totalXp + skills[i].xp;
      completedCount++;
    }
  }

  let level = 1;
  let rank = "Beginner";
  let minXp = 0;
  let nextXp = 50;

  if (totalXp >= 300) {
    level = 4;
    rank = "Professional";
    minXp = 300;
    nextXp = 300;
  } else if (totalXp >= 150) {
    level = 3;
    rank = "Specialist";
    minXp = 150;
    nextXp = 300;
  } else if (totalXp >= 50) {
    level = 2;
    rank = "Trainee";
    minXp = 50;
    nextXp = 150;
  }

  document.getElementById("totalXp").textContent = totalXp;
  document.getElementById("levelValue").textContent = level;
  document.getElementById("rankValue").textContent = rank;

  let bar = document.getElementById("xpProgress");
  if (level === 4) {
    bar.max = 100;
    bar.value = 100;
  } else {
    bar.min = minXp;
    bar.max = nextXp;
    bar.value = totalXp;
  }

  let totalCount = skills.length;
  let percent = 0;
  if (totalCount > 0) {
    percent = Math.round((completedCount / totalCount) * 100);
  }

  document.getElementById("totalSkills").textContent = totalCount;
  document.getElementById("completedSkills").textContent = completedCount;
  document.getElementById("completedPercent").textContent = percent;
}

// 2.a-d, 7, Complementary 1.a - Function 3: change status and save
function changeStatus(index, newStatus) {
  skills[index].status = newStatus;
  localStorage.setItem("lw12Skills", JSON.stringify(skills));
  renderSkills();
  updateProgress();
}

renderSkills();
updateProgress();