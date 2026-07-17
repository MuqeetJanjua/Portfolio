/* Jest cannot resolve @vercel/analytics/react subpath in some setups; map via package.json */
export function Analytics() {
  return null;
}
