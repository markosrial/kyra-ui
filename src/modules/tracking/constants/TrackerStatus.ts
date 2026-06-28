export type TrackerStatus = 'WANT_TO_READ' | 'READING' | 'DROPPED' | 'FINISHED' | 'UNKNOWN';

interface TrackerStatusProps {
  color: string;
  order: number;
}

export const TrackerStatuses = {
  WANT_TO_READ: {
    color: '#8f2d2d',
    order: 1,
  },
  READING: {
    color: '#5474b4',
    order: 2,
  },
  FINISHED: {
    color: '#0ca678',
    order: 3,
  },
  DROPPED: {
    color: '#63687c',
    order: 4,
  },
  UNKNOWN: {
    color: '#896459',
    order: 999,
  },
} as const satisfies Record<TrackerStatus, TrackerStatusProps>;

export const getTrackerStatus = (status: string) => {
  return TrackerStatuses[status as keyof typeof TrackerStatuses] ?? TrackerStatuses.UNKNOWN;
};
