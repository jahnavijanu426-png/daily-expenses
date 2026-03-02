document.addEventListener("DOMContentLoaded", function () {

    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }

    const dateInput = document.getElementById("date");
    if (dateInput) {
        dateInput.value = new Date().toISOString().split("T")[0];
    }

    let expenseHistory = JSON.parse(localStorage.getItem("expenseHistory")) || [];

    let expenses = JSON.parse(localStorage.getItem("expenses")) || {
        Food: 0,
        Groceries: 0,
        Education: 0,
        Medicines: 0,
        Shopping: 0,
        Travel: 0,
        Rent: 0
    };

    let totalExpense = JSON.parse(localStorage.getItem("totalExpense")) || 0;

    document.getElementById("total").innerText =
        "Total Expense: ₹" + totalExpense;

    const ctx = document.getElementById("expenseChart").getContext("2d");

    const chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: [
                "Food",
                "Groceries",
                "Education",
                "Medicines",
                "Shopping",
                "Travel",
                "Rent"
            ],
            datasets: [{
                label: "Expenses (₹)",
                data: [
                    expenses.Food,
                    expenses.Groceries,
                    expenses.Education,
                    expenses.Medicines,
                    expenses.Shopping,
                    expenses.Travel,
                    expenses.Rent
                ],
                backgroundColor: [
                    "#4CAF50",
                    "#FFC107",
                    "#f321d0",
                    "#9C27B0",
                    "#FF5722",
                    "#03A9F4",
                    "#79486c"
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    function displayExpenses() {
        const list = document.getElementById("expenseList");
        list.innerHTML = "";

        expenseHistory.forEach(exp => {
            const li = document.createElement("li");
            li.textContent = `${exp.date} | ${exp.category} | ₹${exp.amount}`;
            list.appendChild(li);
        });
    }

    function calculateTotals() {
        const selectedDate = document.getElementById("date").value;

        let dailyTotal = 0;
        let monthlyTotal = 0;

        const selectedMonth = selectedDate.slice(0, 7);

        expenseHistory.forEach(exp => {
            if (exp.date === selectedDate) {
                dailyTotal += exp.amount;
            }
            if (exp.date.startsWith(selectedMonth)) {
                monthlyTotal += exp.amount;
            }
        });

        document.getElementById("dailyTotal").innerText =
            "Daily Total: ₹" + dailyTotal;

        document.getElementById("monthlyTotal").innerText =
            "Monthly Total: ₹" + monthlyTotal;
    }

    displayExpenses();
    calculateTotals();

    window.addExpense = function () {
        const amount = Number(document.getElementById("amount").value);
        const category = document.getElementById("category").value;
        const date = document.getElementById("date").value;

        if (amount <= 0 || date === "") {
            alert("Please enter valid date and amount");
            return;
        }

        expenses[category] += amount;
        totalExpense += amount;

        expenseHistory.push({ date, category, amount });

        localStorage.setItem("expenses", JSON.stringify(expenses));
        localStorage.setItem("totalExpense", JSON.stringify(totalExpense));
        localStorage.setItem("expenseHistory", JSON.stringify(expenseHistory));

        document.getElementById("total").innerText =
            "Total Expense: ₹" + totalExpense;

        chart.data.datasets[0].data = [
            expenses.Food,
            expenses.Groceries,
            expenses.Education,
            expenses.Medicines,
            expenses.Shopping,
            expenses.Travel,
            expenses.Rent
        ];

        chart.update();
        displayExpenses();
        calculateTotals();

        document.getElementById("amount").value = "";
    };

});

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.replace("login.html");
}