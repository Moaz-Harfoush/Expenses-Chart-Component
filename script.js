fetch("data.json")
  .then(res => res.json())
  .then(data => {
    let container = document.querySelector(".chart-bars");
    let maxAmount = Math.max(...data.map(day => day.amount));

    data.forEach(item => {
    let column = document.createElement("div");
    column.className = "bar";

    column.style.height = `${item.amount * 3}px`;

    if (item.amount === maxAmount) {
        column.style.backgroundColor = "#76b5bc";
    }

      let tooltip = document.createElement("div");
      tooltip.className = "tooltip-box";
      tooltip.textContent = `$${item.amount}`;
      tooltip.style.display = "none"; 

      let day = document.createElement("span");
      day.textContent = item.day;

      column.addEventListener("mouseenter", () => {
        tooltip.style.display = "block";
      });

      column.addEventListener("mouseleave", () => {
        tooltip.style.display = "none";
      });

      column.appendChild(tooltip);
      column.appendChild(day);
      container.appendChild(column);
    });
});