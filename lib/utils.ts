import { NextRequest } from 'next/server';
export function getCurrentTime(req: NextRequest): number {
  if (process.env.TEST_MODE === '1') {
    const testNow = req.headers.get('x-test-now-ms');
    if (testNow) return parseInt(testNow, 10);
  }
  return Date.now();
}