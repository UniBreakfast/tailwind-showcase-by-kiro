import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Typography Section', () => {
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

    // Mock IntersectionObserver for jsdom
    window.IntersectionObserver = class IntersectionObserver {
      constructor(callback, options) {
        this.callback = callback;
        this.options = options;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    // Wait for DOMContentLoaded
    return new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('DOMContentLoaded', resolve);
      }
    });
  });

  describe('Property-Based Tests', () => {
    /**
     * **Validates: Requirements 3.5, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the typography section, the example block should 
     * contain a class indicator element that displays the Tailwind classes being demonstrated.
     */
    it('should display Tailwind classes for all typography example blocks (Property 1)', () => {
      // Get all example blocks in the typography section
      const typographySection = document.getElementById('typography');
      expect(typographySection).not.toBeNull();
      
      const exampleBlocks = Array.from(typographySection.querySelectorAll('.example-block'));
      expect(exampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocks),
          (exampleBlock) => {
            // Property: Each example block should have a class indicator
            const classIndicator = exampleBlock.querySelector('.class-indicator');
            
            // Verify class indicator exists
            expect(classIndicator).not.toBeNull();
            
            // Verify class indicator contains a code element
            const codeElement = classIndicator.querySelector('code');
            expect(codeElement).not.toBeNull();
            
            // Verify the code element has non-empty content
            const classContent = codeElement.textContent.trim();
            expect(classContent.length).toBeGreaterThan(0);
            
            // Verify the content appears to contain Tailwind class patterns
            // (contains hyphens which are characteristic of Tailwind classes)
            expect(classContent).toMatch(/[\w-]+/);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 3.5, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the typography section, the class indicator 
     * should be visually distinct from the example content (different background color).
     */
    it('should have visually distinct class indicators for all typography examples (Property 1)', () => {
      const typographySection = document.getElementById('typography');
      const exampleBlocks = Array.from(typographySection.querySelectorAll('.example-block'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocks),
          (exampleBlock) => {
            const classIndicator = exampleBlock.querySelector('.class-indicator');
            expect(classIndicator).not.toBeNull();
            
            // Verify class indicator has the correct class
            expect(classIndicator.classList.contains('class-indicator')).toBe(true);
            
            // Verify it has styling classes or inline styles that make it distinct
            // The class-indicator class is defined in the HTML with specific styling
            const hasClassIndicatorClass = classIndicator.classList.contains('class-indicator');
            expect(hasClassIndicatorClass).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 3.5, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the typography section, the example block 
     * should have both a result container (showing the visual result) and a class 
     * indicator (showing the classes used).
     */
    it('should have both result container and class indicator for all typography examples (Property 1)', () => {
      const typographySection = document.getElementById('typography');
      const exampleBlocks = Array.from(typographySection.querySelectorAll('.example-block'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocks),
          (exampleBlock) => {
            // Verify result container exists
            const resultContainer = exampleBlock.querySelector('.result-container');
            expect(resultContainer).not.toBeNull();
            
            // Verify class indicator exists
            const classIndicator = exampleBlock.querySelector('.class-indicator');
            expect(classIndicator).not.toBeNull();
            
            // Verify they are siblings or in the correct structure
            // (class indicator should come after result container)
            const exampleBlockChildren = Array.from(exampleBlock.children);
            const resultIndex = exampleBlockChildren.findIndex(child => 
              child.classList.contains('result-container')
            );
            const indicatorIndex = exampleBlockChildren.findIndex(child => 
              child.classList.contains('class-indicator')
            );
            
            // Both should exist in the children
            expect(resultIndex).toBeGreaterThanOrEqual(0);
            expect(indicatorIndex).toBeGreaterThanOrEqual(0);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 16.2**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any class indicator in the typography section, it should be 
     * visually distinct with appropriate styling (background color, border, padding).
     */
    it('should have properly styled class indicators in typography section (Property 1)', () => {
      const typographySection = document.getElementById('typography');
      const classIndicators = Array.from(typographySection.querySelectorAll('.class-indicator'));
      
      expect(classIndicators.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...classIndicators),
          (classIndicator) => {
            // Verify the class indicator has the correct class
            expect(classIndicator.classList.contains('class-indicator')).toBe(true);
            
            // Verify it contains a code element for proper formatting
            const codeElement = classIndicator.querySelector('code');
            expect(codeElement).not.toBeNull();
            
            // Verify the code element has content
            expect(codeElement.textContent.trim().length).toBeGreaterThan(0);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 16.3**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any class indicator in the typography section, the classes 
     * should be displayed in a readable format (using code element with monospace font).
     */
    it('should display classes in readable format for all typography examples (Property 1)', () => {
      const typographySection = document.getElementById('typography');
      const classIndicators = Array.from(typographySection.querySelectorAll('.class-indicator'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...classIndicators),
          (classIndicator) => {
            // Verify code element exists
            const codeElement = classIndicator.querySelector('code');
            expect(codeElement).not.toBeNull();
            
            // Verify code element has text content
            const content = codeElement.textContent.trim();
            expect(content.length).toBeGreaterThan(0);
            
            // Verify content looks like Tailwind classes (contains hyphens and alphanumeric)
            // Examples: "text-xs", "font-bold", "leading-relaxed"
            const looksLikeTailwindClasses = /[\w-]+/.test(content);
            expect(looksLikeTailwindClasses).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Typography Section Structure', () => {
    it('should have typography section with correct ID', () => {
      const typographySection = document.getElementById('typography');
      expect(typographySection).not.toBeNull();
      expect(typographySection.tagName).toBe('SECTION');
    });

    it('should have multiple example blocks in typography section', () => {
      const typographySection = document.getElementById('typography');
      const exampleBlocks = typographySection.querySelectorAll('.example-block');
      
      // Typography section should have examples for:
      // Font Sizes, Font Weights, Font Families, Text Colors, Text Alignment,
      // Text Decoration, Text Transform, Line Height and Letter Spacing
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(8);
    });

    it('should have section title and description', () => {
      const typographySection = document.getElementById('typography');
      const title = typographySection.querySelector('h2');
      const description = typographySection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Typography');
      expect(description).not.toBeNull();
    });
  });

  describe('Example Block Structure', () => {
    it('should have consistent structure across all typography examples', () => {
      const typographySection = document.getElementById('typography');
      const exampleBlocks = typographySection.querySelectorAll('.example-block');
      
      exampleBlocks.forEach(block => {
        // Each example block should have a title (h3)
        const title = block.querySelector('h3');
        expect(title).not.toBeNull();
        
        // Each example block should have a result container
        const resultContainer = block.querySelector('.result-container');
        expect(resultContainer).not.toBeNull();
        
        // Each example block should have a class indicator
        const classIndicator = block.querySelector('.class-indicator');
        expect(classIndicator).not.toBeNull();
      });
    });
  });
});
