import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Cards Section', () => {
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
     * **Validates: Requirements 12.4, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the cards section, the example block should 
     * contain a class indicator element that displays the Tailwind classes being demonstrated.
     */
    it('should display Tailwind classes for all cards example blocks (Property 1)', () => {
      // Get all example blocks in the cards section
      const cardsSection = document.getElementById('cards');
      expect(cardsSection).not.toBeNull();
      
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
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
            expect(classContent).toMatch(/[\w-]+/);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Cards Section Structure', () => {
    it('should have cards section with correct ID', () => {
      const cardsSection = document.getElementById('cards');
      expect(cardsSection).not.toBeNull();
      expect(cardsSection.tagName).toBe('SECTION');
    });

    it('should have section title and description', () => {
      const cardsSection = document.getElementById('cards');
      const title = cardsSection.querySelector('h2');
      const description = cardsSection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Cards');
      expect(description).not.toBeNull();
    });

    it('should have multiple example blocks in cards section', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = cardsSection.querySelectorAll('.example-block');
      
      // Cards section should have examples for:
      // Basic Card Layout, Cards with Images, Card Grid Layouts, Card Hover Effects
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('Basic Card Layout Examples (Requirement 12.1)', () => {
    it('should have basic card layout examples', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      // Find the basic card layout example
      const basicCardExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Basic Card Layout')
      );
      
      expect(basicCardExample).not.toBeNull();
    });

    it('should have cards with header, content, and footer sections', () => {
      const cardsSection = document.getElementById('cards');
      const cards = cardsSection.querySelectorAll('.bg-white.dark\\:bg-gray-800.rounded-lg.shadow-md');
      
      expect(cards.length).toBeGreaterThan(0);
      
      // Check first card has header, content, and footer structure
      const firstCard = cards[0];
      const sections = firstCard.children;
      
      // Should have at least 3 sections (header, content, footer)
      expect(sections.length).toBeGreaterThanOrEqual(3);
    });

    it('should have card headers with proper styling', () => {
      const cardsSection = document.getElementById('cards');
      const cardHeaders = cardsSection.querySelectorAll('.border-b.border-gray-200');
      
      expect(cardHeaders.length).toBeGreaterThan(0);
      
      // Headers should contain h4 elements
      cardHeaders.forEach(header => {
        const heading = header.querySelector('h4');
        if (heading) {
          expect(heading.textContent.length).toBeGreaterThan(0);
        }
      });
    });

    it('should have card footers with proper styling', () => {
      const cardsSection = document.getElementById('cards');
      const cardFooters = cardsSection.querySelectorAll('.bg-gray-50.dark\\:bg-gray-700.border-t');
      
      expect(cardFooters.length).toBeGreaterThan(0);
    });
  });

  describe('Cards with Images Examples (Requirement 12.2)', () => {
    it('should have cards with images example', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      // Find the cards with images example
      const imageCardExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Cards with Images')
      );
      
      expect(imageCardExample).not.toBeNull();
    });

    it('should have cards with image areas at the top', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const imageCardExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Cards with Images')
      );
      
      if (imageCardExample) {
        // Look for gradient backgrounds used as image placeholders
        const imageAreas = imageCardExample.querySelectorAll('.bg-gradient-to-br');
        expect(imageAreas.length).toBeGreaterThan(0);
      }
    });

    it('should have horizontal card layout with side image', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const imageCardExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Cards with Images')
      );
      
      if (imageCardExample) {
        // Look for flex layout cards
        const horizontalCards = imageCardExample.querySelectorAll('.flex.flex-col.sm\\:flex-row');
        expect(horizontalCards.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Card Grid Layouts Examples (Requirement 12.1)', () => {
    it('should have card grid layouts example', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      // Find the card grid layouts example
      const gridExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Grid Layouts')
      );
      
      expect(gridExample).not.toBeNull();
    });

    it('should have 2-column grid layout', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const gridExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Grid Layouts')
      );
      
      if (gridExample) {
        const twoColGrid = gridExample.querySelector('.grid.grid-cols-1.md\\:grid-cols-2');
        expect(twoColGrid).not.toBeNull();
      }
    });

    it('should have 3-column grid layout', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const gridExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Grid Layouts')
      );
      
      if (gridExample) {
        const threeColGrid = gridExample.querySelector('.grid.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-3');
        expect(threeColGrid).not.toBeNull();
      }
    });

    it('should have 4-column grid layout', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const gridExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Grid Layouts')
      );
      
      if (gridExample) {
        const fourColGrid = gridExample.querySelector('.grid.grid-cols-2.md\\:grid-cols-4');
        expect(fourColGrid).not.toBeNull();
      }
    });
  });

  describe('Card Hover Effects Examples (Requirement 12.3)', () => {
    it('should have card hover effects example', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      // Find the card hover effects example
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      expect(hoverExample).not.toBeNull();
    });

    it('should have lift hover effect card', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        // Look for card with lift effect (shadow-xl and translate-y)
        const liftCard = hoverExample.querySelector('.hover\\:shadow-xl.hover\\:-translate-y-1');
        expect(liftCard).not.toBeNull();
      }
    });

    it('should have scale hover effect card', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        // Look for card with scale effect
        const scaleCard = hoverExample.querySelector('.hover\\:scale-105');
        expect(scaleCard).not.toBeNull();
      }
    });

    it('should have ring hover effect card', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        // Look for card with ring effect
        const ringCard = hoverExample.querySelector('.hover\\:ring-4');
        expect(ringCard).not.toBeNull();
      }
    });

    it('should have opacity hover effect card', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        // Look for card with opacity effect
        const opacityCard = hoverExample.querySelector('.hover\\:opacity-80');
        expect(opacityCard).not.toBeNull();
      }
    });

    it('should have combined hover effects card', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        // Look for card with multiple hover effects
        const combinedCard = hoverExample.querySelector('.hover\\:shadow-2xl.hover\\:-translate-y-2.hover\\:scale-105');
        expect(combinedCard).not.toBeNull();
      }
    });

    it('should have transition classes on hover effect cards', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        const cards = hoverExample.querySelectorAll('.bg-white.dark\\:bg-gray-800');
        
        // At least some cards should have transition classes
        const cardsWithTransition = Array.from(cards).filter(card => 
          card.className.includes('transition-')
        );
        
        expect(cardsWithTransition.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Example Block Structure', () => {
    it('should have consistent structure across all cards examples', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = cardsSection.querySelectorAll('.example-block');
      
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

  describe('Responsive Card Layouts', () => {
    it('should have responsive grid classes on card containers', () => {
      const cardsSection = document.getElementById('cards');
      const gridContainers = cardsSection.querySelectorAll('.grid');
      
      expect(gridContainers.length).toBeGreaterThan(0);
      
      gridContainers.forEach(grid => {
        const classes = grid.className;
        // Should have responsive breakpoint classes
        expect(classes).toMatch(/grid-cols-/);
      });
    });
  });

  describe('Card Accessibility', () => {
    it('should have proper heading hierarchy in cards', () => {
      const cardsSection = document.getElementById('cards');
      const cards = cardsSection.querySelectorAll('.bg-white.dark\\:bg-gray-800');
      
      cards.forEach(card => {
        const headings = card.querySelectorAll('h4, h5, h6');
        // Cards should have headings for structure
        if (headings.length > 0) {
          headings.forEach(heading => {
            expect(heading.textContent.trim().length).toBeGreaterThan(0);
          });
        }
      });
    });

    it('should have cursor-pointer on interactive cards', () => {
      const cardsSection = document.getElementById('cards');
      const exampleBlocks = Array.from(cardsSection.querySelectorAll('.example-block'));
      
      const hoverExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Card Hover Effects')
      );
      
      if (hoverExample) {
        const interactiveCards = hoverExample.querySelectorAll('.cursor-pointer');
        expect(interactiveCards.length).toBeGreaterThan(0);
      }
    });
  });
});
