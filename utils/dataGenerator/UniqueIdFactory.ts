export function createUniqueId() {
  return `${Date.now()}${Math.floor(Math.random() * 10000)}`;
}
