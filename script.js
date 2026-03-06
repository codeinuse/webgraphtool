const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MIN_VALUE = 50;
const MAX_VALUE = 1000;

function buildDataTable() {
    const tbody = document.getElementById('data-body');
    MONTHS.forEach((month, i) => {
        const row = document.createElement('tr');
        row.innerHTML =
            `<td>${month}</td>` +
            `<td><input type="number" class="form-control income-input" ` +
                `data-month="${i}" min="${MIN_VALUE}" max="${MAX_VALUE}" step="1" value="0"></td>` +
            `<td><input type="number" class="form-control expense-input" ` +
                `data-month="${i}" min="${MIN_VALUE}" max="${MAX_VALUE}" step="1" value="0"></td>`;
        tbody.appendChild(row);
    });
}

function clampValue(input) {
    let v = parseInt(input.value, 10);
    if (isNaN(v) || v === 0) return;          // allow empty / zero while typing
    if (v < MIN_VALUE) v = MIN_VALUE;
    if (v > MAX_VALUE) v = MAX_VALUE;
    input.value = v;
}

function getValues(selector) {
    return Array.from(document.querySelectorAll(selector))
        .map(el => parseInt(el.value, 10) || 0);
}

function renderChart() {
    const incomeVals  = getValues('.income-input');
    const expenseVals = getValues('.expense-input');

    const incomeTrace = {
        x: MONTHS,
        y: incomeVals,
        name: 'Income',
        type: 'bar',
        marker: { color: '#198754' }
    };

    const expenseTrace = {
        x: MONTHS,
        y: expenseVals,
        name: 'Expense',
        type: 'bar',
        marker: { color: '#dc3545' }
    };

    const layout = {
        title: 'Monthly Income vs Expenses',
        barmode: 'group',
        xaxis: { title: 'Month' },
        yaxis: { title: 'Amount', rangemode: 'tozero' },
        legend: { orientation: 'h', y: -0.2 },
        margin: { t: 60 }
    };

    Plotly.newPlot('chart', [incomeTrace, expenseTrace], layout, { responsive: true });
}

function attachListeners() {
    document.querySelectorAll('.income-input, .expense-input').forEach(input => {
        input.addEventListener('input', () => {
            clampValue(input);
            renderChart();
        });
    });

    // Re-render when switching to the Chart tab so Plotly can size correctly
    document.getElementById('chart-tab').addEventListener('shown.bs.tab', () => {
        renderChart();
    });
}

window.addEventListener('DOMContentLoaded', () => {
    buildDataTable();
    attachListeners();
    renderChart();
});
