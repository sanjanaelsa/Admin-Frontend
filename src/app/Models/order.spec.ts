import { Order, Registration } from './order';

describe('Order', () => {
  it('should create an instance', () => {
    expect(new Order('1', '2021-01-01', '123 Main St, Anytown, USA', 'order123.pdf', 'Pending', 100, 1, new Registration(1, 'John', 'Doe', 'john.doe@example.com', 'Acme Inc', '123 Business Rd, Anytown, USA', 'Company User'))).toBeTruthy();
  });
});
