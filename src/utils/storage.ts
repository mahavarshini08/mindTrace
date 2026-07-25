export const storageService = {
  getString: (key: string) => globalThis.__MINDTRACE_STORAGE__?.[key] ?? null,
  setString: (key: string, value: string) => {
    globalThis.__MINDTRACE_STORAGE__ = {...(globalThis.__MINDTRACE_STORAGE__ || {}), [key]: value};
  },
  getNumber: (key: string) => Number(globalThis.__MINDTRACE_STORAGE__?.[key] ?? 0),
  setNumber: (key: string, value: number) => {
    globalThis.__MINDTRACE_STORAGE__ = {...(globalThis.__MINDTRACE_STORAGE__ || {}), [key]: String(value)};
  },
  delete: (key: string) => {
    delete globalThis.__MINDTRACE_STORAGE__?.[key];
  },
};

// TODO: Replace this mock storage adapter with MMKV or AsyncStorage when the app is wired to a real persistence layer.
declare global {
  var __MINDTRACE_STORAGE__: Record<string, string> | undefined;
}
