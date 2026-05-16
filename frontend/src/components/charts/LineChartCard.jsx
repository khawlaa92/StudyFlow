import { Line } from 'react-chartjs-2';
import { baseChartOptions } from '../../utils/chartConfig';

export const LineChartCard = ({ title, labels, values }) => (
  <div className="panel p-5">
    <div className="mb-5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
    </div>
    <Line
      options={baseChartOptions}
      data={{
        labels,
        datasets: [
          {
            label: 'Attendance',
            data: values,
            borderColor: '#00d1b2',
            backgroundColor: 'rgba(0, 209, 178, 0.18)',
            tension: 0.35,
            fill: true,
          },
        ],
      }}
    />
  </div>
);
