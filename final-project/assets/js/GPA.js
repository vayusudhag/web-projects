window.onload = () => {
  document.getElementById("c1").focus();
};

function gradeToPoints(g) {
  g = g.toUpperCase();
  const map = { A: 4, B: 3, C: 2, D: 1, F: 0 };
  return map[g] !== undefined ? map[g] : null;
}

function calculateGPA() {
  let credits = [],
    grades = [];

  for (let i = 1; i <= 5; i++) {
    let c = document.getElementById("c" + i).value.trim();
    let g = document.getElementById("g" + i).value.trim();

    if (c !== "" && g !== "") {
      let cp = parseFloat(c);
      let gp = gradeToPoints(g);

      if (isNaN(cp) || gp === null) {
        alert("Invalid input on course " + i);
        return;
      }

      credits.push(cp);
      grades.push(gp);
    }
  }

  if (credits.length < 2) {
    alert("Enter at least 2 valid courses.");
    return;
  }

  let total = 0,
    sumCredits = 0;
  for (let i = 0; i < credits.length; i++) {
    total += credits[i] * grades[i];
    sumCredits += credits[i];
  }

  let gpa = total / sumCredits;
  document.getElementById("result").value = gpa.toFixed(2);
}

function resetAll() {
  for (let i = 1; i <= 5; i++) {
    document.getElementById("c" + i).value = "";
    document.getElementById("g" + i).value = "";
  }
  document.getElementById("result").value = "";
  document.getElementById("c1").focus();
}
