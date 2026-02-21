// ===== INITIAL DATA =====
let totalBudget = 5000;
let transactions = [
  { category: "🍛 Food", amount: 1800 },
  { category: "🚕 Travel", amount: 700 },
  { category: "🎬 Entertainment", amount: 500 },
  { category: "🛍️ Shopping", amount: 300 },
  { category: "💡 Utilities", amount: 200 }
];

// ===== ELEMENTS =====
const totalSpentEl = document.querySelector(".summary .card:nth-child(1) .amount");
const remainingEl = document.querySelector(".summary .card:nth-child(2) .amount");
const transactionEl = document.querySelector(".summary .card:nth-child(3) .amount");
const avgEl = document.querySelector(".summary .card:nth-child(4) .amount");

const addBtn = document.querySelector("button");
const amountInput = document.querySelector("input[type='number']");
const categorySelect = document.querySelector("select");
const descInput = document.querySelector("input[type='text']");
const transactionList = document.querySelector(".transactions ul");

// ===== CHART BELOW TRANSACTIONS =====
const chartContainer = document.createElement("div");
chartContainer.style.marginTop = "20px";

const title = document.createElement("h2");
title.textContent = "MONTHLY REPORT ";
title.style.textAlign = "center";

const canvas = document.createElement("canvas");
canvas.height = 220;

chartContainer.appendChild(title);
chartContainer.appendChild(canvas);
document.querySelector(".transactions").appendChild(chartContainer);

const ctx = canvas.getContext("2d");

// ===== COLORS =====
const colors = ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50", "#9C27B0"];

// ===== FUNCTIONS =====
function calculateTotal() {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

function updateUI() {
  let totalSpent = calculateTotal();

  totalSpentEl.textContent = `₹${totalSpent}`;
  remainingEl.textContent = `₹${totalBudget - totalSpent}`;
  transactionEl.textContent = transactions.length;

  let avg = Math.round(totalSpent / 20);
  avgEl.textContent = `₹${avg}`;

  renderTransactions();
  drawChart();
}

// ===== RENDER =====
function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((t, index) => {
    const li = document.createElement("li");

    // Basic layout
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.padding = "10px";
    li.style.margin = "5px 0";
    li.style.background = "#f9f9f9";
    li.style.borderRadius = "8px";
    li.style.transition = "0.3s";

    const left = document.createElement("span");
    left.textContent = t.category;

    const amount = document.createElement("span");
    amount.textContent = `-₹${t.amount}`;
    amount.style.marginLeft = "10px";

    const actions = document.createElement("div");

    // ===== EDIT BUTTON =====
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.background = "#36A2EB";
    editBtn.style.color = "#fff";
    editBtn.style.border = "none";
    editBtn.style.padding = "5px 10px";
    editBtn.style.marginRight = "5px";
    editBtn.style.borderRadius = "5px";
    editBtn.style.cursor = "pointer";

    // Hover
    editBtn.onmouseover = () => (editBtn.style.background = "#1e88e5");
    editBtn.onmouseout = () => (editBtn.style.background = "#36A2EB");

    // ===== DELETE BUTTON =====
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#FF4D4D";
    deleteBtn.style.color = "#fff";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.borderRadius = "5px";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.onmouseover = () => (deleteBtn.style.background = "#d32f2f");
    deleteBtn.onmouseout = () => (deleteBtn.style.background = "#FF4D4D");

    // DELETE ACTION
    deleteBtn.addEventListener("click", () => {
      li.style.transform = "translateX(-20px)";
      li.style.opacity = "0";

      setTimeout(() => {
        transactions.splice(index, 1);
        updateUI();
      }, 300);
    });

    // EDIT ACTION
    editBtn.addEventListener("click", () => {
      let newAmount = prompt("Enter new amount:", t.amount);
      if (newAmount && newAmount > 0) {
        t.amount = parseInt(newAmount);
        updateUI();
      }
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(amount);
    li.appendChild(actions);

    transactionList.appendChild(li);
  });
}

// ===== ADD EXPENSE =====
addBtn.addEventListener("click", () => {
  let amount = parseInt(amountInput.value);
  let category = categorySelect.value;

  if (!amount || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  // Button animation
  addBtn.style.transform = "scale(0.9)";
  setTimeout(() => (addBtn.style.transform = "scale(1)"), 150);

  transactions.unshift({ category, amount });

  updateUI();

  amountInput.value = "";
  descInput.value = "";
});

// ===== PIE CHART =====
function drawChart() {
  let data = {};

  transactions.forEach(t => {
    data[t.category] = (data[t.category] || 0) + t.amount;
  });

  let categories = Object.keys(data);
  let values = Object.values(data);

  let total = values.reduce((a, b) => a + b, 0);

  let start = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  categories.forEach((cat, i) => {
    let slice = (values[i] / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(110, 100);
    ctx.arc(110, 100, 80, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();

    // Labels
    ctx.fillStyle = "#000";
    ctx.font = "12px Arial";

    let mid = start + slice / 2;
    let x = 110 + Math.cos(mid) * 60;
    let y = 100 + Math.sin(mid) * 60;

    ctx.fillText(cat, x - 20, y);

    start += slice;
  });
}

// ===== INIT =====
updateUI();