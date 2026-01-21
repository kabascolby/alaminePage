import { describe, it, expect } from 'vitest';
import { TESTIMONIALS, CASE_STUDIES, PRICING, FAQ, TEAM, CONTACT_INFO } from '../data';
import { Language } from '../types';

describe('Data Integrity', () => {
  it('TESTIMONIALS should have entries for both languages', () => {
    expect(TESTIMONIALS[Language.EN]).toBeDefined();
    expect(TESTIMONIALS[Language.FR]).toBeDefined();
    expect(TESTIMONIALS[Language.EN].length).toBeGreaterThan(0);
    expect(TESTIMONIALS[Language.FR].length).toBeGreaterThan(0);
  });

  it('CASE_STUDIES should have matching English and French entries', () => {
    expect(CASE_STUDIES[Language.EN].length).toBe(CASE_STUDIES[Language.FR].length);
    expect(CASE_STUDIES[Language.EN].length).toBeGreaterThan(0);
  });

  it('PRICING should include all three service categories', () => {
    const enServices = PRICING[Language.EN].map(p => p.id);
    expect(enServices).toContain('it');
    expect(enServices).toContain('energy');
    expect(enServices).toContain('workplace');
  });

  it('PRICING tiers should have pricing information', () => {
    PRICING[Language.EN].forEach(service => {
      service.tiers.forEach(tier => {
        expect(tier.name).toBeDefined();
        expect(tier.price).toBeDefined();
        expect(tier.features).toBeDefined();
        expect(Array.isArray(tier.features)).toBe(true);
      });
    });
  });

  it('FAQ should have entries for both languages', () => {
    expect(FAQ[Language.EN].length).toBe(FAQ[Language.FR].length);
    expect(FAQ[Language.EN].length).toBeGreaterThanOrEqual(5);
  });

  it('FAQ entries should have id, question, and answer', () => {
    FAQ[Language.EN].forEach(faq => {
      expect(faq.id).toBeDefined();
      expect(faq.question).toBeDefined();
      expect(faq.answer).toBeDefined();
    });
  });

  it('TEAM should have entries for both languages', () => {
    expect(TEAM[Language.EN].length).toBeGreaterThan(0);
    expect(TEAM[Language.FR].length).toBe(TEAM[Language.EN].length);
  });

  it('TEAM members should have required fields', () => {
    TEAM[Language.EN].forEach(member => {
      expect(member.id).toBeDefined();
      expect(member.name).toBeDefined();
      expect(member.role).toBeDefined();
      expect(member.bio).toBeDefined();
      expect(member.image).toBeDefined();
    });
  });

  it('CONTACT_INFO should have US and Guinea locations', () => {
    expect(CONTACT_INFO.us).toBeDefined();
    expect(CONTACT_INFO.gn).toBeDefined();
    expect(CONTACT_INFO.us.phone).toBeDefined();
    expect(CONTACT_INFO.us.email).toBeDefined();
    expect(CONTACT_INFO.gn.phone).toBeDefined();
  });

  it('TESTIMONIALS should have rating and quote fields', () => {
    TESTIMONIALS[Language.EN].forEach(testimonial => {
      expect(testimonial.name).toBeDefined();
      expect(testimonial.title).toBeDefined();
      expect(testimonial.quote).toBeDefined();
      expect(testimonial.rating).toBeGreaterThanOrEqual(1);
      expect(testimonial.rating).toBeLessThanOrEqual(5);
    });
  });

  it('CASE_STUDIES should have all required metrics fields', () => {
    CASE_STUDIES[Language.EN].forEach(caseStudy => {
      expect(caseStudy.id).toBeDefined();
      expect(caseStudy.title).toBeDefined();
      expect(caseStudy.industry).toBeDefined();
      expect(caseStudy.challenge).toBeDefined();
      expect(caseStudy.solution).toBeDefined();
      expect(caseStudy.results).toBeDefined();
      expect(caseStudy.roi).toBeDefined();
    });
  });
});
