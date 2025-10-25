let a = parseFloat(prompt("Enter side a:"));
let b = parseFloat(prompt("Enter side b:"));
let c = parseFloat(prompt("Enter side c:"));

let type = "";

if (a === b && b === c) {
  type = "Equilateral triangle";
} else if (a === b || b === c || a === c) {
  type = "Isosceles triangle";
} else {
  type = "Scalene triangle";
}

document.getElementById("result").innerHTML = `Triangle type: ${type}`;
