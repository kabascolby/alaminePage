import { describe, it, expect } from 'vitest';
import { TEXTS } from '../constants';
import { Language } from '../types';

describe('Content & Translations', () => {
  it('TEXTS should have both English and French', () => {
    expect(TEXTS[Language.EN]).toBeDefined();
    expect(TEXTS[Language.FR]).toBeDefined();
  });

  it('should have all required navigation labels', () => {
    const requiredLabels = ['nav.home', 'nav.who_we_are', 'nav.what_we_do', 'nav.contact'];
    requiredLabels.forEach(label => {
      expect(TEXTS[Language.EN][label]).toBeDefined();
      expect(TEXTS[Language.FR][label]).toBeDefined();
    });
  });

  it('should have hero content for all slides', () => {
    const heroLabels = ['hero.slide1.title', 'hero.slide1.subtitle', 'hero.slide2.title', 'hero.slide2.subtitle', 'hero.slide3.title', 'hero.slide3.subtitle'];
    heroLabels.forEach(label => {
      expect(TEXTS[Language.EN][label]).toBeDefined();
      expect(TEXTS[Language.EN][label].length).toBeGreaterThan(0);
    });
  });

  it('should have all service descriptions', () => {
    const services = ['workplace', 'it', 'cloud', 'cyber', 'edu', 'energy'];
    services.forEach(service => {
      expect(TEXTS[Language.EN][`serv.${service}.title`]).toBeDefined();
      expect(TEXTS[Language.EN][`serv.${service}.desc`]).toBeDefined();
    });
  });

  it('should have all contact form labels', () => {
    const formLabels = ['contact.form.name', 'contact.form.email', 'contact.form.message', 'contact.form.submit'];
    formLabels.forEach(label => {
      expect(TEXTS[Language.EN][label]).toBeDefined();
      expect(TEXTS[Language.FR][label]).toBeDefined();
    });
  });

  it('should have footer content', () => {
    expect(TEXTS[Language.EN]['footer.rights']).toBeDefined();
    expect(TEXTS[Language.EN]['footer.loc.us']).toBeDefined();
    expect(TEXTS[Language.EN]['footer.loc.gn']).toBeDefined();
  });

  it('English and French should have same number of keys', () => {
    const enKeys = Object.keys(TEXTS[Language.EN]);
    const frKeys = Object.keys(TEXTS[Language.FR]);
    expect(enKeys.length).toBe(frKeys.length);
  });

  it('all text content should be non-empty strings', () => {
    Object.values(TEXTS[Language.EN]).forEach(text => {
      expect(typeof text).toBe('string');
      expect(text.length).toBeGreaterThan(0);
    });
  });
});
