export const PluginSources = {
  GOOGLE: 'GOOGLE',
  HARDCOVER: 'HARDCOVER',
} as const;

export type PluginSource = typeof PluginSources[keyof typeof PluginSources];