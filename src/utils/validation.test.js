import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePhone,
  validateDate,
  validateTime,
  validateGuests,
  validateFirstName,
  validateLastName,
  validateOccasion,
  validateForm,
} from '../utils/validation';

describe('Email Validation', () => {
  it('should validate correct email addresses', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('user.name@domain.co.uk')).toBe(true);
  });

  it('should reject invalid email addresses', () => {
    expect(validateEmail('invalid.email')).toBe(false);
    expect(validateEmail('test@')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
  });
});

describe('Phone Validation', () => {
  it('should validate correct phone numbers', () => {
    expect(validatePhone('123-456-7890')).toBe(true);
    expect(validatePhone('(123) 456-7890')).toBe(true);
    expect(validatePhone('1234567890')).toBe(true);
  });

  it('should reject invalid phone numbers', () => {
    expect(validatePhone('123')).toBe(false);
    expect(validatePhone('abc-def-ghij')).toBe(false);
  });
});

describe('Date Validation', () => {
  it('should validate future dates', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];
    expect(validateDate(dateString)).toBe(true);
  });

  it('should reject past dates', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    const dateString = pastDate.toISOString().split('T')[0];
    expect(validateDate(dateString)).toBe(false);
  });

  it("should accept today's date", () => {
    const today = new Date().toISOString().split('T')[0];
    expect(validateDate(today)).toBe(true);
  });
});

describe('Time Validation', () => {
  it('should validate correct time format', () => {
    expect(validateTime('14:30')).toBe(true);
    expect(validateTime('09:15')).toBe(true);
    expect(validateTime('23:59')).toBe(true);
  });

  it('should reject invalid time format', () => {
    expect(validateTime('25:00')).toBe(false);
    expect(validateTime('14:60')).toBe(false);
    expect(validateTime('14')).toBe(false);
    expect(validateTime('')).toBe(false);
  });
});

describe('Guests Validation', () => {
  it('should validate correct guest count', () => {
    expect(validateGuests('1')).toBe(true);
    expect(validateGuests('10')).toBe(true);
    expect(validateGuests('20')).toBe(true);
  });

  it('should reject invalid guest count', () => {
    expect(validateGuests('0')).toBe(false);
    expect(validateGuests('21')).toBe(false);
    expect(validateGuests('-5')).toBe(false);
    expect(validateGuests('abc')).toBe(false);
  });
});

describe('Name Validation', () => {
  it('should validate first names correctly', () => {
    expect(validateFirstName('John')).toBe(true);
    expect(validateFirstName('Jo')).toBe(true);
  });

  it('should reject invalid first names', () => {
    expect(validateFirstName('J')).toBe(false);
    expect(validateFirstName('')).toBe(false);
    expect(validateFirstName('  ')).toBe(false);
  });

  it('should validate last names correctly', () => {
    expect(validateLastName('Smith')).toBe(true);
    expect(validateLastName('Do')).toBe(true);
  });

  it('should reject invalid last names', () => {
    expect(validateLastName('S')).toBe(false);
    expect(validateLastName('')).toBe(false);
  });
});

describe('Occasion Validation', () => {
  it('should validate selected occasions', () => {
    expect(validateOccasion('Birthday')).toBe(true);
    expect(validateOccasion('Anniversary')).toBe(true);
  });

  it('should reject empty occasions', () => {
    expect(validateOccasion('')).toBe(false);
  });
});

describe('Form Validation - Page 1', () => {
  it('should validate complete and correct page 1 data', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    const formData = {
      date: dateString,
      time: '18:00',
      guests: '4',
      occasion: 'Birthday',
    };

    const errors = validateForm(formData, 1);
    expect(Object.keys(errors).length).toBe(0);
  });

  it('should return errors for invalid page 1 data', () => {
    const formData = {
      date: '',
      time: '',
      guests: '',
      occasion: '',
    };

    const errors = validateForm(formData, 1);
    expect(errors.date).toBeDefined();
    expect(errors.time).toBeDefined();
    expect(errors.guests).toBeDefined();
    expect(errors.occasion).toBeDefined();
  });

  it('should validate only page 1 fields on page 1', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    const formData = {
      date: dateString,
      time: '18:00',
      guests: '4',
      occasion: 'Birthday',
      firstName: '', // Page 2 field - should not be validated
      lastName: '',
      email: '',
      phone: '',
    };

    const errors = validateForm(formData, 1);
    expect(errors.firstName).toBeUndefined();
    expect(errors.lastName).toBeUndefined();
    expect(errors.email).toBeUndefined();
    expect(errors.phone).toBeUndefined();
  });
});

describe('Form Validation - Page 2', () => {
  it('should validate complete and correct page 2 data', () => {
    const formData = {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@example.com',
      phone: '123-456-7890',
    };

    const errors = validateForm(formData, 2);
    expect(Object.keys(errors).length).toBe(0);
  });

  it('should return errors for invalid page 2 data', () => {
    const formData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    };

    const errors = validateForm(formData, 2);
    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });

  it('should validate only page 2 fields on page 2', () => {
    const formData = {
      date: '', // Page 1 field - should not be validated
      time: '',
      guests: '',
      occasion: '',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@example.com',
      phone: '123-456-7890',
    };

    const errors = validateForm(formData, 2);
    expect(errors.date).toBeUndefined();
    expect(errors.time).toBeUndefined();
    expect(errors.guests).toBeUndefined();
    expect(errors.occasion).toBeUndefined();
  });
});
