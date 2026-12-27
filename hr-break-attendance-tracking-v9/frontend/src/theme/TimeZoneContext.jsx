import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { persistTimeZone, readStoredZone, setActiveTimeZone, STORAGE_TIME_ZONE } from '../lib/timeZones';

const TimeZoneContext = createContext(null);

export function TimeZoneProvider({ children }) {
  const [zoneId, setZoneId] = useState(() => {
    const saved = readStoredZone();
    setActiveTimeZone(saved);
    return saved;
  });

  const setTimeZone = useCallback((id) => {
    const saved = persistTimeZone(id);
    setZoneId(saved);
  }, []);

  useEffect(() => {
    setActiveTimeZone(zoneId || STORAGE_TIME_ZONE);
  }, [zoneId]);

  const value = useMemo(() => ({
    zoneId,
    setTimeZone,
  }), [zoneId, setTimeZone]);

  return (
    <TimeZoneContext.Provider value={value}>
      {children}
    </TimeZoneContext.Provider>
  );
}

export function useViewTimeZone() {
  const context = useContext(TimeZoneContext);
  return context?.zoneId || STORAGE_TIME_ZONE;
}

export function useTimeZonePicker() {
  const context = useContext(TimeZoneContext);
  if (!context) {
    return { zoneId: STORAGE_TIME_ZONE, setTimeZone: persistTimeZone };
  }
  return context;
}
