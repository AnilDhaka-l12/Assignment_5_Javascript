let num = parseInt(prompt("Enter a positive integer:"));
let table = "<table>";

for (let i = 1; i <= num; i++) {
  table += "<tr>";
  for (let j = 1; j <= num; j++) {
    table += `<td>${i * j}</td>`;
  }
  table += "</tr>";
}

table += "</table>";
document.getElementById("table-container").innerHTML = table;
