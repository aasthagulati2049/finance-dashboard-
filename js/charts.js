/*
  FinTrack - Charting Engine
  Renders SVG sparklines and initializes Chart.js instances.
*/

// --- Renders lightweight SVG Sparklines ---
export const renderSparkline = (containerId, dataPoints, color) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  const width = container.clientWidth || 120;
  const height = 40;
  
  const max = Math.max(...dataPoints);
  const min = Math.min(...dataPoints);
  const range = max - min === 0 ? 1 : max - min;

  const points = dataPoints.map((val, idx) => {
    const x = (idx / (dataPoints.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");

  const colorHex = color === 'green' ? '#10B981' : color === 'red' ? '#EF4444' : '#3B82F6';

  container.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <polyline fill="none" stroke="${colorHex}" stroke-width="2" points="${points}" />
    </svg>
  `;
};

// --- Renders Dashboard Page Charts ---
export const renderDashboardCharts = (state) => {
  const incomeCtx = document.getElementById('incomeBarChartCanvas');
  const budgetCtx = document.getElementById('budgetDonutChartCanvas');
  
  // Clean old charts if exist
  if (window.incomeBarChartInstance) window.incomeBarChartInstance.destroy();
  if (window.budgetDonutChartInstance) window.budgetDonutChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#94A3B8' : '#6B7280';
  const gridColor = isDark ? '#334155' : '#F3F4F6';

  if (incomeCtx) {
    window.incomeBarChartInstance = new Chart(incomeCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Fixed Income',
            data: [120000, 120000, 120000, 120000, 120000, 150000],
            backgroundColor: '#3B82F6',
            borderRadius: 4
          },
          {
            label: 'Variable Income',
            data: [15000, 28000, 0, 45000, 12000, 32500],
            backgroundColor: '#10B981',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: textColor, font: { family: 'Inter', size: 11 } }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor }
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor }
          }
        }
      }
    });
  }

  if (budgetCtx) {
    const categories = Object.keys(state.budgets);
    const spentData = Object.values(state.budgets).map(b => b.spent);
    const colors = Object.values(state.budgets).map(b => b.color);

    window.budgetDonutChartInstance = new Chart(budgetCtx, {
      type: 'doughnut',
      data: {
        labels: categories,
        datasets: [{
          data: spentData,
          backgroundColor: colors,
          borderWidth: isDark ? 2 : 1,
          borderColor: isDark ? '#1E293B' : '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: { color: textColor, font: { family: 'Inter', size: 11 } }
          }
        },
        cutout: '70%'
      }
    });
  }
};

// --- Renders Analytics Page Charts ---
export const renderAnalyticsCharts = (state) => {
  const lineCtx = document.getElementById('analyticsLineChartCanvas');
  const barCtx = document.getElementById('analyticsBarChartCanvas');
  const donutCtx = document.getElementById('analyticsDonutChartCanvas');

  if (window.analyticsLineChartInstance) window.analyticsLineChartInstance.destroy();
  if (window.analyticsBarChartInstance) window.analyticsBarChartInstance.destroy();
  if (window.analyticsDonutChartInstance) window.analyticsDonutChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#94A3B8' : '#6B7280';
  const gridColor = isDark ? '#334155' : '#F3F4F6';

  if (lineCtx) {
    window.analyticsLineChartInstance = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: ['Jun 21', 'Jun 22', 'Jun 23', 'Jun 24', 'Jun 25', 'Jun 26', 'Jun 27'],
        datasets: [
          {
            label: 'Income',
            data: [15000, 28000, 18000, 3000, 150000, 12000, 4500],
            borderColor: '#10B981',
            backgroundColor: 'transparent',
            tension: 0.3,
            borderWidth: 2
          },
          {
            label: 'Expenses',
            data: [8000, 1200, 6300, 1200, 1800, 7000, 450],
            borderColor: '#3B82F6',
            backgroundColor: 'transparent',
            tension: 0.3,
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor }
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor }
          }
        }
      }
    });
  }

  if (barCtx) {
    window.analyticsBarChartInstance = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Fixed Inflow', 'Variable Inflow'],
        datasets: [{
          label: 'Amount (₹)',
          data: [150000, 32500],
          backgroundColor: ['#3B82F6', '#10B981'],
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: textColor } },
          y: { grid: { color: gridColor }, ticks: { color: textColor } }
        }
      }
    });
  }

  if (donutCtx) {
    const categories = Object.keys(state.budgets);
    const spentData = Object.values(state.budgets).map(b => b.spent);
    const colors = Object.values(state.budgets).map(b => b.color);

    window.analyticsDonutChartInstance = new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: categories,
        datasets: [{
          data: spentData,
          backgroundColor: colors,
          borderWidth: isDark ? 2 : 1,
          borderColor: isDark ? '#1E293B' : '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: { color: textColor, font: { family: 'Inter', size: 11 } }
          }
        },
        cutout: '70%'
      }
    });
  }
};
