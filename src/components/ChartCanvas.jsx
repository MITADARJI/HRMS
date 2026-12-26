import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function ChartCanvas({ type = 'bar', data, options = {}, plugins = [], height = 240 }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const dataKey = JSON.stringify(data);
  const optsKey = JSON.stringify(options);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const { plugins: customPlugins = {}, ...restOptions } = options;

    chartRef.current = new Chart(canvas, {
      type,
      data,
      plugins,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...restOptions,
        plugins: {
          legend: {
            labels: {
              font: { family: 'Inter, sans-serif', size: 11.5 },
              color: '#475569',
              usePointStyle: true,
              boxWidth: 8,
            },
            ...(customPlugins.legend || {}),
          },
          tooltip: {
            backgroundColor: '#0f1d3f',
            titleFont: { family: 'Inter, sans-serif', size: 12, weight: '700' },
            bodyFont: { family: 'Inter, sans-serif', size: 12 },
            padding: 10,
            cornerRadius: 8,
            ...(customPlugins.tooltip || {}),
          },
          ...Object.fromEntries(
            Object.entries(customPlugins).filter(([k]) => k !== 'legend' && k !== 'tooltip')
          ),
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [type, dataKey, optsKey]);

  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
