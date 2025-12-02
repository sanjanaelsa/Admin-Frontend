import { OrderItem } from './order-item';

describe('OrderItem', () => {
  it('should create an instance', () => {
    expect(new OrderItem(1, '1234567890', 'Product Name', '10', '100', '1000', '10', '100', '10', '1')).toBeTruthy();
  });
});
