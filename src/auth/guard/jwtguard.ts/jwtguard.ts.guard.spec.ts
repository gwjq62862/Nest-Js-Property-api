import { JwtguardGuard } from './jwtguard.ts.guard';

describe('JwtguardGuard', () => {
  it('should be defined', () => {
    expect(new JwtguardGuard()).toBeDefined();
  });
});
