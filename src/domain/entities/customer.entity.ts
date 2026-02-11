import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class Customer {
  @IsNotEmpty({ message: 'Customer name is required' })
  @IsString()
  @MinLength(2, { message: 'Customer name must be at least 2 characters' })
  name: string;

  @IsNotEmpty({ message: 'Customer email is required' })
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  validate(): string[] {
    const errors: string[] = [];
    
    if (!this.name || this.name.trim().length < 2) {
      errors.push('Customer name is required and must be at least 2 characters');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.email || !emailRegex.test(this.email)) {
      errors.push('Valid email is required');
    }
    
    return errors;
  }
}