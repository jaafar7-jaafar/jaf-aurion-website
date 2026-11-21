import { useEffect, useState } from 'react';

/** Live local time (updates every 30s). */
export default function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  return <>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</>;
}
