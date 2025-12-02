import { Activitylog } from './activitylog';

describe('Activitylog', () => {
  it('should create an instance', () => {
    expect(new Activitylog(1, 1, 'User', 123, 'CREATE', 'User created successfully', '2023-01-01T00:00:00Z')).toBeTruthy();
  });
});
