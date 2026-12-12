import { useEffect, useState } from 'react';

const ZONE = 'Asia/Jerusalem';

function formatNow() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: ZONE,
    timeZoneName: 'short',
  }).format(new Date());
}

export default function LocalTime() {
  const [now, setNow] = useState(formatNow);

  useEffect(() => {
    const id = window.setInterval(() => setNow(formatNow()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="local-time">
      <span className="local-time__prompt" aria-hidden="true">
        $
      </span>
      <span>date</span>
      <span className="local-time__value">{now}</span>
    </p>
  );
}
