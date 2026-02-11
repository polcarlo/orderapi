export class IdGenerator {
  private static counter = 0;
  
  static generateOrderId(): string {
    this.counter++;
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    return `ord_${timestamp}_${random}_${this.counter.toString().padStart(4, '0')}`;
  }

  static resetCounter(): void {
    this.counter = 0;
  }
}