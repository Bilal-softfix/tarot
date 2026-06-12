
import type { PasswordValidation } from '../types/auth.types';

export class ValidationService {
  validatePassword(password: string): PasswordValidation {
    return {
      minLength: password.length >= 8,
      upperCase: /[A-Z]/.test(password),
      lowerCase: /[a-z]/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      number: /\d/.test(password),
    };
  }

  isPasswordStrong(password: string): boolean {
    const checks = this.validatePassword(password);
    return Object.values(checks).every(Boolean);
  }

  getPasswordStrength(password: string): number {
    const checks = this.validatePassword(password);
    return Object.values(checks).filter(Boolean).length;
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  isValidPhone(phone: string): boolean {
    return /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''));
  }
}

export const validationService = new ValidationService();