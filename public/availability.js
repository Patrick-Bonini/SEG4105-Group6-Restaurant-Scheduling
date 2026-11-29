const form = document.querySelector("#availability");
const { employee, date, start, end } = form.elements;

form.addEventListener("input", () => {
  employee.setCustomValidity("");
  end.setCustomValidity("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!employee.value.trim()) {
    employee.setCustomValidity("Enter an employee name.");
  }
  if (end.value <= start.value) {
    end.setCustomValidity("Choose an end time after the start time on the same date.");
  }
  if (!form.reportValidity()) return;

  const item = document.createElement("li");
  item.textContent = employee.value.trim() + " · " + date.value + " · " + start.value + "–" + end.value;
  document.querySelector("#entries").append(item);
  document.querySelector("#empty").hidden = true;
  form.reset();
  employee.focus();
});
