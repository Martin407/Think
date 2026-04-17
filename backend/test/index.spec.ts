import { describe, it, expect } from 'vitest';
import worker from '../src/index';

describe('API Gateway Worker', () => {
  it('should respond to root requests', async () => {
    const request = new Request('http://localhost');
    const response = await worker.fetch(request, {} as any, {} as any);
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('API Gateway is running.');
  });
});
