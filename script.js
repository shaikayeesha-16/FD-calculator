document.addEventListener("DOMContentLoaded", function () {
    const investmentInput = document.getElementById("investment");
    const interestRateInput = document.getElementById("interest-rate");
    const timePeriodInput = document.getElementById("time-period");

    investmentInput.addEventListener("input", function () {
        updateInvestmentValue(this.value);
    });

    interestRateInput.addEventListener("input", function () {
        updateInterestRateValue(this.value);
    });

    timePeriodInput.addEventListener("input", function () {
        updateTimePeriodValue(this.value);
    });

    function updateInvestmentValue(value) {
        document.getElementById("investment-value").innerText =
            parseFloat(value).toLocaleString("en-IN");
    }

    function updateInterestRateValue(value) {
        document.getElementById("interest-rate-value").innerText =
            parseFloat(value).toFixed(1) + "%";
    }

    function updateTimePeriodValue(value) {
        document.getElementById("time-period-value").innerText = value;
    }
});

// Make calculator globally accessible
function calculator() {
    const p = parseFloat(document.getElementById("investment").value);
    const r = parseFloat(document.getElementById("interest-rate").value);
    const t = parseFloat(document.getElementById("time-period").value);

    const n = 4; // Quarterly compounding

    const total = p * Math.pow((1 + (r / (100 * n))), (n * t));
    const interest = total - p;

    document.getElementById("invested-amount").innerText =
        p.toLocaleString("en-IN");

    document.getElementById("estimated-returns").innerText =
        interest.toFixed(2).toLocaleString("en-IN");

    document.getElementById("total-value").innerText =
        total.toFixed(2).toLocaleString("en-IN");
}