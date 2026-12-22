import { describe, it, expect } from 'vitest';
import {
  sanitizeInput,
  sanitizePhoneInput,
  sanitizePhoneDigits,
  parsePhoneAndCountryCode,
  validateEmail,
  validatePhone,
  validateResumeFile,
  EnquiryFormSchema,
  MAX_FILE_SIZE_BYTES,
} from '../validation';

describe('validation utilities', () => {
  describe('sanitizeInput', () => {
    it('trims whitespace and strips HTML/XSS tags', () => {
      expect(sanitizeInput('  hello world  ')).toBe('hello world');
      expect(sanitizeInput('<script>alert(1)</script>KNOOVIQ')).toBe('KNOOVIQ');
      expect(sanitizeInput('<img src=x onerror=alert(1)>Safe')).toBe('Safe');
      expect(sanitizeInput('')).toBe('');
    });
  });

  describe('sanitizePhoneInput & sanitizePhoneDigits', () => {
    it('keeps leading + and strips non-digits', () => {
      expect(sanitizePhoneInput(' +91 98926-46003 ')).toBe('+919892646003');
      expect(sanitizePhoneInput('(022) 1234-5678')).toBe('02212345678');
      expect(sanitizePhoneInput('')).toBe('');
    });

    it('truncates digits to maxDigits', () => {
      expect(sanitizePhoneDigits('98926-46003-999', 10)).toBe('9892646003');
      expect(sanitizePhoneDigits('', 10)).toBe('');
    });
  });

  describe('parsePhoneAndCountryCode', () => {
    it('extracts known country code and local number', () => {
      expect(parsePhoneAndCountryCode('+91 9892646003')).toEqual({
        countryCode: '+91',
        phoneNumber: '9892646003',
        fullNumber: '+91 9892646003',
      });
    });

    it('handles unknown + country code and empty input', () => {
      expect(parsePhoneAndCountryCode('+351 912345678')).toEqual({
        countryCode: '+351',
        phoneNumber: '912345678',
        fullNumber: '+351 912345678',
      });
      expect(parsePhoneAndCountryCode('')).toEqual({
        countryCode: '+91',
        phoneNumber: '',
        fullNumber: '',
      });
    });

    it('falls back to default country code when none provided', () => {
      expect(parsePhoneAndCountryCode('9892646003', '+91')).toEqual({
        countryCode: '+91',
        phoneNumber: '9892646003',
        fullNumber: '+91 9892646003',
      });
    });
  });

  describe('validateEmail', () => {
    it('accepts valid business emails', () => {
      expect(validateEmail('contact@knooviq.com')).toBeNull();
      expect(validateEmail('alex.smith+erp@enterprise.co.in')).toBeNull();
    });

    it('rejects empty, overlong, malformed, or consecutive-dot emails', () => {
      expect(validateEmail('')).toBe('Email address is required.');
      expect(validateEmail('   ')).toBe('Email address is required.');
      expect(validateEmail(`${'a'.repeat(110)}@company.com`)).toBe(
        'Email cannot exceed 120 characters.'
      );
      expect(validateEmail('not-an-email')).toMatch(/valid email address/i);
      expect(validateEmail('user@localhost')).toMatch(/valid email address/i);
      expect(validateEmail('bad..email@company.com')).toMatch(/valid email address/i);
    });
  });

  describe('validatePhone', () => {
    it('validates Indian mobile numbers including 11-digit trunk 0', () => {
      expect(validatePhone('9892646003', '+91')).toBeNull();
      expect(validatePhone('+91 09892646003')).toBeNull();
      expect(validatePhone('5892646003', '+91')).toMatch(/starting with 6, 7, 8, or 9/i);
      expect(validatePhone('989264600', '+91')).toMatch(/exactly 10 digits/i);
      expect(validatePhone('98926460030', '+91')).toMatch(/exactly 10 digits/i);
      expect(validatePhone('+91')).toBe('Phone number is required.');
    });

    it('validates international phone numbers (7-15 digits)', () => {
      expect(validatePhone('+1 4155551234')).toBeNull();
      expect(validatePhone('+65 61234567')).toBeNull();
      expect(validatePhone('+1 123456')).toMatch(/between 7 and 15 digits/i);
      expect(validatePhone('+1 1234567890123456')).toMatch(/between 7 and 15 digits/i);
    });
  });

  describe('validateResumeFile', () => {
    it('accepts valid PDF and DOCX files within 5MB', () => {
      const pdf = new File(['%PDF-1.4'], 'resume.pdf', { type: 'application/pdf' });
      const docx = new File(['docx'], 'cv.docx', {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });
      expect(validateResumeFile(pdf)).toEqual({ isValid: true });
      expect(validateResumeFile(docx)).toEqual({ isValid: true });
    });

    it('rejects empty 0-byte, oversized, wrong-extension, and wrong-MIME files', () => {
      const empty = new File([], 'empty.pdf', { type: 'application/pdf' });
      expect(validateResumeFile(empty)).toEqual({
        isValid: false,
        error: 'The selected file is empty.',
      });

      const big = new File(['x'], 'big.pdf', { type: 'application/pdf' });
      Object.defineProperty(big, 'size', { value: MAX_FILE_SIZE_BYTES + 1 });
      expect(validateResumeFile(big).isValid).toBe(false);

      const txt = new File(['hello'], 'resume.txt', { type: 'text/plain' });
      expect(validateResumeFile(txt).isValid).toBe(false);

      const badMime = new File(['hello'], 'resume.pdf', { type: 'image/png' });
      expect(validateResumeFile(badMime).isValid).toBe(false);
    });
  });

  describe('EnquiryFormSchema', () => {
    const validPayload = {
      fullName: '  <b>Aarav Mehta</b>  ',
      company: 'KNOOVIQ',
      email: 'aarav@knooviq.com',
      phone: '+91 9892646003',
      service: 'SAP S/4HANA',
      message: 'Need migration roadmap',
      honeypot: '',
    };

    it('sanitizes and accepts valid payloads', () => {
      const parsed = EnquiryFormSchema.safeParse(validPayload);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.fullName).toBe('Aarav Mehta');
      }
    });

    it('rejects whitespace-only or empty-HTML fullName, >500 words, and non-empty honeypot', () => {
      expect(
        EnquiryFormSchema.safeParse({ ...validPayload, fullName: '   ' }).success
      ).toBe(false);
      expect(
        EnquiryFormSchema.safeParse({ ...validPayload, fullName: '<b>A</b>' }).success
      ).toBe(false);
      expect(
        EnquiryFormSchema.safeParse({
          ...validPayload,
          message: Array(501).fill('word').join(' '),
        }).success
      ).toBe(false);
      expect(
        EnquiryFormSchema.safeParse({ ...validPayload, honeypot: 'bot' }).success
      ).toBe(false);
    });
  });
});
