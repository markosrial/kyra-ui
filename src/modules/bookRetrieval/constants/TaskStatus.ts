export type TaskStatus =
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELED'
  | 'REGISTERED'
  | 'UNKNOWN';

interface TaskStatusProps {
  key: TaskStatus;
  color: string;
  cancelable: boolean;
}

export const TaskStatuses = {
  IN_PROGRESS: {
    key: 'IN_PROGRESS',
    color: '#5c69ac',
    cancelable: true,
  },
  COMPLETED: {
    key: 'COMPLETED',
    color: '#4d9e66',
    cancelable: false,
  },
  FAILED: {
    key: 'FAILED',
    color: '#e64e57',
    cancelable: false,
  },
  CANCELED: {
    key: 'CANCELED',
    color: '#63687c',
    cancelable: false,
  },
  REGISTERED: {
    key: 'REGISTERED',
    color: '#5c69ac',
    cancelable: false,
  },
  UNKNOWN: {
    key: 'UNKNOWN',
    color: '#896459',
    cancelable: false,
  },
} as const satisfies Record<string, TaskStatusProps>;

export const getTaskStatus = (status: string) => {
  return (
    TaskStatuses[status as keyof typeof TaskStatuses] ??
    TaskStatuses.UNKNOWN
  );
};
