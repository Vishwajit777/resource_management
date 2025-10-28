export const reportWebVitals = (onPerfEntry?: (metric: { name: string; delta: number; id: string; }) => void) => {
  if (onPerfEntry && performance && performance.getEntriesByName) {
    performance.getEntriesByName('first-contentful-paint').forEach((entry) => {
      onPerfEntry({
        name: 'FCP',
        delta: entry.startTime,
        id: entry.name,
      });
    });

    performance.getEntriesByName('largest-contentful-paint').forEach((entry) => {
      onPerfEntry({
        name: 'LCP',
        delta: entry.startTime,
        id: entry.name,
      });
    });

    performance.getEntriesByName('cumulative-layout-shift').forEach((entry) => {
      onPerfEntry({
        name: 'CLS',
        delta: entry.value,
        id: entry.name,
      });
    });

    performance.getEntriesByName('time-to-first-byte').forEach((entry) => {
      onPerfEntry({
        name: 'TTFB',
        delta: entry.startTime,
        id: entry.name,
      });
    });
  }
};