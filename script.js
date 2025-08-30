// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  html.setAttribute("data-theme", current === "light" ? "dark" : "light");
});

// KPI counters
document.querySelectorAll(".num").forEach(el => {
  let target = +el.dataset.target, count = 0;
  const step = target / 60;
  const interval = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(interval); }
    el.textContent = Math.floor(count);
  }, 30);
});

// Chart (trend)
const ctx = document.getElementById("trend").getContext("2d");
new Chart(ctx, {
  type: "line",
  data: { 
    labels:["Jan","Feb","Mar","Apr","May","Jun"],
    datasets:[{label:"CO₂e", data:[200,180,170,160,150,140], borderColor:"#2b9348"}]
  },
  options: { responsive:true, maintainAspectRatio:false }
});

// Pledge tracker
const pledges = document.querySelectorAll(".pledge");
const pledgeCount = document.getElementById("pledgeCount");
function updatePledge() {
  const checked = [...pledges].filter(p=>p.checked).length;
  pledgeCount.textContent = checked+" pledges";
}
pledges.forEach(p=>p.addEventListener("change",updatePledge));

// Calculator
document.getElementById("calcBtn").addEventListener("click", () => {
  const e = +document.getElementById("electricity").value * 0.82;
  const l = +document.getElementById("lpg").value * 3.0;
  const v = +document.getElementById("vehicleKm").value * 0.192;
  const w = +document.getElementById("wasteKg").value * 2.0;
  document.getElementById("calcResult").textContent = "CO₂e: " + (e+l+v+w).toFixed(1) + " kg";
});
document.getElementById("resetCalc").addEventListener("click", () => {
  ["electricity","lpg","vehicleKm","wasteKg"].forEach(id=>document.getElementById(id).value=0);
  document.getElementById("calcResult").textContent = "CO₂e: –";
});

// Print
document.getElementById("printBtn").addEventListener("click", () => window.print());

// Share
document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.share({ title:"Portfolio", url:location.href });
  } catch(e){ alert("Sharing not supported"); }
});

// Export
document.getElementById("exportJSON").addEventListener("click", () => {
  const data = { pledges:[...pledges].filter(p=>p.checked).map(p=>p.value) };
  const blob = new Blob([JSON.stringify(data,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "portfolio-data.json"; a.click();
});
