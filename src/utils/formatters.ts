export function safeText(value: string) {
  return value.trim() === "" ? "-" : value;
}
