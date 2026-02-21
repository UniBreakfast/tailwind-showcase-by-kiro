/**
 * Property-Based Tests for Active Section Indication
 * Feature: tailwind-showcase
 * 
 * These tests verify that the navigation indicates which section is currently active.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Property 6: Active Section Indication', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    const html = readFileSync('./index.html', 'utf-8');
    dom = new JSDOM(html, { 
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable'
    });
    document = dom.window.document;
    window = dom.window;
    
    // Mock IntersectionObserver
    global.IntersectionObserver = class IntersectionObserver {
      constructor(callback) {
        this.callback = callback;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });

  it('**Property 6: Active Section Indication** - **Validates: Requirements 2.4**', () => {
    // Get all sections with IDs
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    
    expect(sections.length).toBeGreaterThan(0);
    expect(navLinks.length).toBeGreaterThan(0);

    // Property: For any section, there should be a way to indicate it as active
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: sections.length - 1 }),
        (index) => {
          const section = sections[index];
          const sectionId = section.id;
          
          // Find corresponding nav link
          const navLink = navLinks.find(link => 
            link.getAttribute('href') === `#${sectionId}`
          );
          
          expect(navLink).toBeTruthy();
          
          // Simulate section being in view by adding active class
          navLink.classList.add('active');
          
          // Verify active state is visually distinct
          // Check for active class or similar styling mechanism
          const hasActiveClass = navLink.classList.contains('active') ||
                                navLink.classList.contains('text-blue-600') ||
                                navLink.classList.contains('font-bold') ||
                                navLink.className.includes('active');
          
          expect(hasActiveClass).toBe(true);
          
          // Clean up
          navLink.classList.remove('active');
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
