// Starting

const dailyTotalEl = document.getElementById("dailyTotal");
const monthlyTotalEl = document.getElementById("monthlyTotal");
const overallTotalEl = document.getElementById("overallTotal");

const dailyCountEl = document.getElementById("dailyCount");
const monthlyCountEl = document.getElementById("monthlyCount");

const avgDailyEl = document.getElementById("avgDaily");
const avgMonthlyEl = document.getElementById("avgMonthly");

const expenses = [
  {
    title: "Breakfast",
    amount: 120,
    type: "daily",
  },
  {
    title: "Lunch",
    amount: 250,
    type: "daily",
  },
  {
    title: "Bus Fare",
    amount: 80,
    type: "daily",
  },
  {
    title: "Mobile Recharge",
    amount: 399,
    type: "monthly",
  },
  {
    title: "Internet Bill",
    amount: 1200,
    type: "monthly",
  },
  {
    title: "Electricity Bill",
    amount: 1800,
    type: "monthly",
  },
  {
    title: "Groceries",
    amount: 950,
    type: "monthly",
  },
  {
    title: "Movie",
    amount: 500,
    type: "daily",
  },
  {
    title: "Snacks",
    amount: 150,
    type: "daily",
  },
  {
    title: "Gym Fee",
    amount: 1000,
    type: "monthly",
  },
];

function overallExpenses(expenses) {
  let dailyTotal = 0;
  let monthlyTotal = 0;
  let overallTotal = 0;
  let dailyCounts = 0;
  let monthlyCounts = 0;
  let highestExpense = 0;
  let highestExpenseTitle = "";

  for (const { title, amount, type } of expenses) {
    ///Overall Total
    overallTotal += amount;

    if (type === "daily") {
      dailyTotal += amount;
      dailyCounts++;
    }

    if (type === "monthly") {
      monthlyTotal += amount;
      monthlyCounts++;
    }

    if (amount > highestExpense) {
      highestExpense = amount;
      highestExpenseTitle = title;
    }
  }

  const avgDaily = dailyCounts > 0 ? dailyTotal / dailyCounts : 0;
  const avgMonthly = monthlyCounts > 0 ? monthlyTotal / monthlyCounts : 0;

  return {
    dailyTotal,
    monthlyTotal,
    overallTotal,
    dailyCounts,
    monthlyCounts,
    avgDaily,
    avgMonthly,
    highestExpenseTitle,
  };
}

// console.log(overallExpenses(expenses));

const result = overallExpenses(expenses);

dailyTotalEl.textContent = result.dailyTotal;
monthlyTotalEl.textContent = result.monthlyTotal;
overallTotalEl.textContent = result.overallTotal;

dailyCountEl.textContent = result.dailyCounts;
monthlyCountEl.textContent = result.monthlyCounts;
avgDailyEl.textContent = result.avgDaily.toFixed(2);
avgMonthlyEl.textContent = result.avgMonthly.toFixed(2);

//End
