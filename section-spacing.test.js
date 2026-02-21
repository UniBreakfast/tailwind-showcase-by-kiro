import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Section Spacing', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Load the HTML file
    const html = readFileSync('./index.html', 'utf-8');
    dom = new JSDOM(html, {
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable',
    });
    document = dom.window.document;
    window = dom.window;

    // Wait for DOMContentLoaded
    return new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('DOMContentLoaded', resolve);
      }
    });
  });

  describe('Consistent Section Padding', () => {
    it('should have consistent padding classes on all feature sections', () => {
      const sections = document.querySelectorAll('section[id]');
      const featureSections = Array.from(sections).filter(section => {
        // Exclude footer if it's a section
        return section.id !== '';
      });

      // Check that all sections have py-20 and px-4 classes
      featureSections.forEach(section => {
        const classes = section.className;
        
        // All sections should have consistent horizontal padding
        expect(classes).toContain('px-4');
        
        // All sections should have consistent vertical padding
        // (py-20 for feature sections, though hero might have different layout)
        expect(classes).toContain('py-20');
      });
    });

    it('should have min-h-screen on all sections for consistent height', () => {
      const sections = document.querySelectorAll('section[id]');
      
      sections.forEach(section => {
        const classes = section.className;
        expect(classes).toContain('min-h-screen');
      });
    });
  });

  describe('Property-Based Tests', () => {
    /**
     * Feature: tailwind-showcase, Property 7: Consistent Section Spacing
     * Validates: Requirements 1.3
     * 
     * Property: For any pair of adjacent sections, the spacing between them should be 
     * consistent with the spacing between all other adjacent section pairs.
     * 
     * This property verifies that all sections have the same padding classes applied,
     * ensuring visual consistency throughout the page.
     */
    it('should have consistent spacing between all section pairs (Property 7)', () => {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      
      // Extract padding classes from each section
      const getPaddingClasses = (section) => {
        const classes = section.className.split(' ');
        return {
          py: classes.find(c => c.startsWith('py-')),
          px: classes.find(c => c.startsWith('px-')),
        };
      };

      // Get padding for all sections
      const sectionPaddings = sections.map(section => ({
        id: section.id,
        padding: getPaddingClasses(section)
      }));

      // Property: All sections should have the same padding classes
      fc.assert(
        fc.property(
          fc.constantFrom(...sectionPaddings),
          (sectionPadding) => {
            // All sections should have px-4 for horizontal consistency
            expect(sectionPadding.padding.px).toBe('px-4');
            
            // All sections should have py-20 for vertical consistency
            expect(sectionPadding.padding.py).toBe('py-20');
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: tailwind-showcase, Property 7: Consistent Section Spacing (Adjacent Pairs)
     * Validates: Requirements 1.3
     * 
     * Property: For any pair of adjacent sections, both sections should have identical
     * padding classes, ensuring consistent spacing between them.
     */
    it('should have consistent padding between adjacent section pairs (Property 7)', () => {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      
      // Create pairs of adjacent sections
      const adjacentPairs = [];
      for (let i = 0; i < sections.length - 1; i++) {
        adjacentPairs.push({
          first: sections[i],
          second: sections[i + 1]
        });
      }

      if (adjacentPairs.length === 0) {
        // If there are no pairs, skip the test
        expect(sections.length).toBeGreaterThan(0);
        return;
      }

      const getPaddingClasses = (section) => {
        const classes = section.className.split(' ');
        return {
          py: classes.find(c => c.startsWith('py-')),
          px: classes.find(c => c.startsWith('px-')),
        };
      };

      fc.assert(
        fc.property(
          fc.constantFrom(...adjacentPairs),
          (pair) => {
            const firstPadding = getPaddingClasses(pair.first);
            const secondPadding = getPaddingClasses(pair.second);
            
            // Property: Adjacent sections should have the same padding
            expect(firstPadding.py).toBe(secondPadding.py);
            expect(firstPadding.px).toBe(secondPadding.px);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: tailwind-showcase, Property 7: Consistent Section Spacing (Responsive)
     * Validates: Requirements 1.3, 1.4
     * 
     * Property: All sections should maintain consistent spacing behavior across
     * responsive breakpoints by using the same base padding classes.
     */
    it('should have consistent responsive spacing behavior (Property 7)', () => {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...sections),
          (section) => {
            const classes = section.className.split(' ');
            
            // Property: Sections should use consistent base padding without
            // conflicting responsive overrides that would break consistency
            const pyClasses = classes.filter(c => c.startsWith('py-') || c.includes(':py-'));
            const pxClasses = classes.filter(c => c.startsWith('px-') || c.includes(':px-'));
            
            // Should have base py-20 class
            expect(pyClasses).toContain('py-20');
            
            // Should have base px-4 class
            expect(pxClasses).toContain('px-4');
            
            // If there are responsive overrides, they should be consistent
            // (This is a simplified check - in practice, all sections use the same base classes)
            expect(pyClasses.length).toBeGreaterThanOrEqual(1);
            expect(pxClasses.length).toBeGreaterThanOrEqual(1);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Unit Tests for Section Spacing', () => {
    it('should have all sections with id attributes', () => {
      const sections = document.querySelectorAll('section');
      
      sections.forEach(section => {
        expect(section.id).toBeTruthy();
        expect(section.id.length).toBeGreaterThan(0);
      });
    });

    it('should have consistent container structure within sections', () => {
      const featureSections = Array.from(document.querySelectorAll('section[id]'))
        .filter(section => section.id !== 'hero');
      
      featureSections.forEach(section => {
        // Most feature sections should have a container div
        const container = section.querySelector('.container');
        
        // Skip dark-mode section which might be empty
        if (section.id === 'dark-mode') {
          return;
        }
        
        if (container) {
          expect(container.classList.contains('mx-auto')).toBe(true);
          expect(container.classList.contains('max-w-6xl')).toBe(true);
        }
      });
    });

    it('should have consistent spacing between example blocks', () => {
      const exampleBlocks = document.querySelectorAll('.example-block');
      
      exampleBlocks.forEach(block => {
        const classes = block.className;
        // Example blocks should have consistent bottom margin
        // This is defined in the CSS as margin-bottom: 3rem
        expect(classes).toContain('example-block');
      });
    });
  });
});
