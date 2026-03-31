import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function ComparisonChart({ results }) {
  const labels = results.map((r) => r.name);
  const scores = results.map((r) => r.score);
  const maxAbs = Math.max(...scores.map(Math.abs), 1);

  const backgroundColors = scores.map((s) =>
    s > 0
      ? `rgba(52, 211, 153, ${0.4 + (s / maxAbs) * 0.5})`
      : s < 0
      ? `rgba(248, 113, 113, ${0.4 + (Math.abs(s) / maxAbs) * 0.5})`
      : 'rgba(100, 116, 139, 0.5)'
  );
  const borderColors = scores.map((s) =>
    s > 0 ? '#34d399' : s < 0 ? '#f87171' : '#64748b'
  );

  const data = {
    labels,
    datasets: [
      {
        label: 'Score',
        data: scores,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` Score: ${ctx.parsed.x > 0 ? '+' : ''}${ctx.parsed.x}`,
        },
        backgroundColor: '#1a1d27',
        borderColor: '#2d3148',
        borderWidth: 1,
        titleColor: '#f1f5f9',
        bodyColor: '#cbd5e1',
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(45,49,72,0.6)' },
        ticks: { color: '#64748b', font: { size: 12 } },
        border: { display: false },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: '#cbd5e1',
          font: { size: 13, weight: '500' },
        },
        border: { display: false },
      },
    },
    animation: { duration: 700, easing: 'easeOutQuart' },
  };

  const height = Math.max(220, results.length * 64);

  return (
    <div style={{ height }}>
      <Bar data={data} options={options} />
    </div>
  );
}
