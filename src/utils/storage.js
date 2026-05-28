export function loadStoredValue(key, fallback) {
  try {
    const storedValue = window.localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : fallback
  } catch {
    return fallback
  }
}

export function saveStoredValue(key, value) {
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key)
      return
    }

    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage may be unavailable in private or restricted browser modes.
  }
}
