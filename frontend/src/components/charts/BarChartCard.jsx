import { Bar } from 'react-chartjs-2';
import { baseChartOptions } from '../../utils/chartConfig';

export const BarChartCard = ({ title, labels, values }) => (
  <div className="panel p-5">
    <h3 className="mb-5 font-display text-lg font-semibold">{title}</h3>
    <Bar
      options={baseChartOptions}
      data={{
        labels,
        datasets: [
          {
            label: 'Present students',
            data: values,
            backgroundColor: ['#00d1b2', '#0ea5e9', '#ffd166', '#ff7a59'],
            borderRadius: 16,
          },
        ],
      }}
    />
  </div>
);
