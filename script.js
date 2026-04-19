let donutChart;
let lineChart;

// Initialize charts
window.onload = function () {

    const ctx1 = document.getElementById("donut");

    donutChart = new Chart(ctx1, {
        type: "doughnut",
        data: {
            labels: ["Delay", "On Time"],
            datasets: [{
                data: [50, 50],
                backgroundColor: ["red", "green"]
            }]
        }
    });

    const ctx2 = document.getElementById("lineChart");

    lineChart = new Chart(ctx2, {
        type: "line",
        data: {
            labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
            datasets: [{
                label: "Delay %",
                data: [20,40,60,50,70,65,80],
                borderColor: "cyan"
            }]
        }
    });
};

// Prediction logic
function predict() {

    let distance = document.getElementById("distance").value;
    let weather = document.getElementById("weather").value;
    let traffic = document.getElementById("traffic").value;
    let shipment = document.getElementById("shipment").value;

    let prob = (distance * 0.01) + (weather * 0.3) + (traffic * 0.4);

    if (shipment == 1) prob -= 0.2;

    prob = Math.min(Math.max(prob, 0), 1);

    let delay = prob * 100;
    let ontime = 100 - delay;

    donutChart.data.datasets[0].data = [delay, ontime];
    donutChart.update();

    document.getElementById("resultText").innerText =
        delay > 50 ? "⚠ Delay Expected" : "✅ On Time";
}