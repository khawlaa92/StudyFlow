import { Doughnut } from 'react-chartjs-2';

export const PieChartCard = ({ title, labels, values }) => (
  <div className="panel p-5">
    <h3 className="mb-5 font-display text-lg font-semibold">{title}</h3>
    <Doughnut
      data={{
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: ['#00d1b2', '#ffd166', '#ff7a59'],
            borderWidth: 0,
          },
        ],
      }}
      options={{
        plugins: {
          legend: {
            labels: { color: '#94a3b8' },
          },
        },
      }}
    />
  </div>
);
