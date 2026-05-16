import { useEffect, useState } from 'react';
import { reportApi } from '../api/services';

export const ReportsPage = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    reportApi.getAll().then(({ data }) => setReports(data.data));
  }, []);

  return (
    <div className="panel p-5">
      <h3 className="font-display text-xl font-semibold">Reports & Downloads</h3>
      <div className="mt-4 grid gap-4">
        {reports.map((report) => (
          <div key={report.id} className="panel-soft flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold">{report.title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{report.summary}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">{report.type} · {report.period}</p>
            </div>
            <a className="button-primary" href={report.downloadUrl}>
              Download Report
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
