let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;

loadExpenses();

function addExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const date = document.getElementById("date").value;

  if (!title || !amount || !date) return alert("Fill all fields!");

  const expense = {
    id: Date.now(),
    title,
    amount: Number(amount),
    date
  };

  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  clearForm();
  loadExpenses();
}

function loadExpenses() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let total = 0;

  expenses.forEach(e => {
    total += e.amount;

    list.innerHTML += `
      <li>
        <div>
          <b>${e.title}</b> - ₹${e.amount} <br>
          <small>${e.date}</small>
        </div>

        <div class="action-btns">
          <button onclick="editExpense(${e.id})">Edit</button>
          <button onclick="deleteExpense(${e.id})">Delete</button>
        </div>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  loadExpenses();
}

function editExpense(id) {
  const exp = expenses.find(e => e.id === id);

  document.getElementById("title").value = exp.title;
  document.getElementById("amount").value = exp.amount;
  document.getElementById("date").value = exp.date;

  editId = id;

  document.getElementById("addBtn").style.display = "none";
  document.getElementById("editBtn").style.display = "block";
}

function updateExpense() {
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const date = document.getElementById("date").value;

  const index = expenses.findIndex(e => e.id === editId);

  expenses[index].title = title;
  expenses[index].amount = Number(amount);
  expenses[index].date = date;

  localStorage.setItem("expenses", JSON.stringify(expenses));

  clearForm();

  document.getElementById("addBtn").style.display = "block";
  document.getElementById("editBtn").style.display = "none";

  loadExpenses();
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("date").value = "";
}
