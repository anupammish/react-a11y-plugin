export function isDev() {
  return typeof import.meta !== "undefined"
    ? !import.meta.env.PROD
    : process.env.NODE_ENV !== "production";
}
