export const Service = {
  KYRA_CATALOG: 'kyra-catalog-service',
  // KYRA_YYY: 'kyra-yyy-service',
} as const;

export type Service = typeof Service[keyof typeof Service];