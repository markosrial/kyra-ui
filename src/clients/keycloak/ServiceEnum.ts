export const Service = {
  KYRA_XXX: 'kyra-xxx-service',
  KYRA_YYY: 'kyra-yyy-service',
} as const;

export type Service = typeof Service[keyof typeof Service];