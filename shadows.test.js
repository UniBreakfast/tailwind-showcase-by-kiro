import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Shadows Section', () => {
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
     * **Validates: Requirements 13.4, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the shadows section, the example block should 
     * contain a class indicator element that displays the Tailwind classes being demonstrated.
     */
    it('should display Tailwind classes for all shadows example blocks (Property 1)', () => {
      // Get all example blocks in the shadows section
      const shadowsSection = document.getElementById('shadows');
      expect(shadowsSection).not.toBeNull();
      
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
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

  describe('Shadows Section Structure', () => {
    it('should have shadows section with correct ID', () => {
      const shadowsSection = document.getElementById('shadows');
      expect(shadowsSection).not.toBeNull();
      expect(shadowsSection.tagName).toBe('SECTION');
    });

    it('should have section title and description', () => {
      const shadowsSection = document.getElementById('shadows');
      const title = shadowsSection.querySelector('h2');
      const description = shadowsSection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Shadows');
      expect(description).not.toBeNull();
    });

    it('should have multiple example blocks in shadows section', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = shadowsSection.querySelectorAll('.example-block');
      
      // Shadows section should have examples for:
      // Box Shadow Scale, Drop Shadow Filter, Shadow Colors, Interactive Hover Shadows
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(4);
    });
  });

  describe('Box Shadow Examples (Requirement 13.1)', () => {
    it('should have box shadow scale example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      // Find the box shadow scale example
      const boxShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Box Shadow Scale')
      );
      
      expect(boxShadowExample).not.toBeNull();
    });

    it('should have shadow-sm example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowSm = shadowsSection.querySelector('.shadow-sm');
      expect(shadowSm).not.toBeNull();
    });

    it('should have shadow (default) example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const boxShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Box Shadow Scale')
      );
      
      if (boxShadowExample) {
        // Look for element with just 'shadow' class (not shadow-sm, shadow-md, etc.)
        const shadowElements = boxShadowExample.querySelectorAll('[class*="shadow"]');
        const defaultShadow = Array.from(shadowElements).find(el => 
          el.className.includes('shadow') && 
          !el.className.includes('shadow-sm') &&
          !el.className.includes('shadow-md') &&
          !el.className.includes('shadow-lg') &&
          !el.className.includes('shadow-xl') &&
          !el.className.includes('shadow-2xl') &&
          !el.className.includes('shadow-inner') &&
          !el.className.includes('shadow-none')
        );
        expect(defaultShadow).not.toBeNull();
      }
    });

    it('should have shadow-md example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowMd = shadowsSection.querySelector('.shadow-md');
      expect(shadowMd).not.toBeNull();
    });

    it('should have shadow-lg example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowLg = shadowsSection.querySelector('.shadow-lg');
      expect(shadowLg).not.toBeNull();
    });

    it('should have shadow-xl example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowXl = shadowsSection.querySelector('.shadow-xl');
      expect(shadowXl).not.toBeNull();
    });

    it('should have shadow-2xl example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadow2xl = shadowsSection.querySelector('.shadow-2xl');
      expect(shadow2xl).not.toBeNull();
    });

    it('should have shadow-inner example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowInner = shadowsSection.querySelector('.shadow-inner');
      expect(shadowInner).not.toBeNull();
    });

    it('should have shadow-none example', () => {
      const shadowsSection = document.getElementById('shadows');
      const shadowNone = shadowsSection.querySelector('.shadow-none');
      expect(shadowNone).not.toBeNull();
    });
  });

  describe('Drop Shadow Examples (Requirement 13.2)', () => {
    it('should have drop shadow filter example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      // Find the drop shadow example
      const dropShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Drop Shadow')
      );
      
      expect(dropShadowExample).not.toBeNull();
    });

    it('should have drop-shadow-sm example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadowSm = shadowsSection.querySelector('.drop-shadow-sm');
      expect(dropShadowSm).not.toBeNull();
    });

    it('should have drop-shadow (default) example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadow = shadowsSection.querySelector('.drop-shadow');
      expect(dropShadow).not.toBeNull();
    });

    it('should have drop-shadow-md example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadowMd = shadowsSection.querySelector('.drop-shadow-md');
      expect(dropShadowMd).not.toBeNull();
    });

    it('should have drop-shadow-lg example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadowLg = shadowsSection.querySelector('.drop-shadow-lg');
      expect(dropShadowLg).not.toBeNull();
    });

    it('should have drop-shadow-xl example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadowXl = shadowsSection.querySelector('.drop-shadow-xl');
      expect(dropShadowXl).not.toBeNull();
    });

    it('should have drop-shadow-2xl example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadow2xl = shadowsSection.querySelector('.drop-shadow-2xl');
      expect(dropShadow2xl).not.toBeNull();
    });

    it('should have drop-shadow-none example', () => {
      const shadowsSection = document.getElementById('shadows');
      const dropShadowNone = shadowsSection.querySelector('.drop-shadow-none');
      expect(dropShadowNone).not.toBeNull();
    });

    it('should have SVG icons in drop shadow examples', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const dropShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Drop Shadow')
      );
      
      if (dropShadowExample) {
        const svgIcons = dropShadowExample.querySelectorAll('svg');
        expect(svgIcons.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Shadow Color Examples (Requirement 13.3)', () => {
    it('should have shadow colors example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      // Find the shadow colors example
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      expect(shadowColorExample).not.toBeNull();
    });

    it('should have blue colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        // Look for elements with blue shadow color classes
        const blueShadow = shadowColorExample.querySelector('[class*="shadow-blue"]');
        expect(blueShadow).not.toBeNull();
      }
    });

    it('should have purple colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        const purpleShadow = shadowColorExample.querySelector('[class*="shadow-purple"]');
        expect(purpleShadow).not.toBeNull();
      }
    });

    it('should have pink colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        const pinkShadow = shadowColorExample.querySelector('[class*="shadow-pink"]');
        expect(pinkShadow).not.toBeNull();
      }
    });

    it('should have green colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        const greenShadow = shadowColorExample.querySelector('[class*="shadow-green"]');
        expect(greenShadow).not.toBeNull();
      }
    });

    it('should have red colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        const redShadow = shadowColorExample.querySelector('[class*="shadow-red"]');
        expect(redShadow).not.toBeNull();
      }
    });

    it('should have orange colored shadow example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        const orangeShadow = shadowColorExample.querySelector('[class*="shadow-orange"]');
        expect(orangeShadow).not.toBeNull();
      }
    });

    it('should demonstrate shadow opacity variations', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const shadowColorExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Shadow Colors')
      );
      
      if (shadowColorExample) {
        // Look for opacity variations in shadow classes (e.g., shadow-blue-500/50)
        const elementsWithShadow = shadowColorExample.querySelectorAll('[class*="shadow-"]');
        const hasOpacityVariation = Array.from(elementsWithShadow).some(el => 
          el.className.match(/shadow-\w+-\d+\/\d+/)
        );
        expect(hasOpacityVariation).toBe(true);
      }
    });
  });

  describe('Interactive Hover Shadow Examples (Requirement 13.4)', () => {
    it('should have interactive hover shadows example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      // Find the interactive hover shadows example
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      expect(hoverShadowExample).not.toBeNull();
    });

    it('should have shadow increase on hover example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        // Look for elements with hover:shadow classes
        const hoverShadow = hoverShadowExample.querySelector('[class*="hover:shadow"]');
        expect(hoverShadow).not.toBeNull();
      }
    });

    it('should have shadow with lift effect on hover', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        // Look for elements with both hover shadow and translate
        const liftEffect = hoverShadowExample.querySelector('[class*="hover:-translate-y"]');
        expect(liftEffect).not.toBeNull();
      }
    });

    it('should have color shadow on hover example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        // Look for elements with colored hover shadows
        const coloredHoverShadow = hoverShadowExample.querySelector('[class*="hover:shadow-blue"], [class*="hover:shadow-purple"], [class*="hover:shadow-pink"]');
        expect(coloredHoverShadow).not.toBeNull();
      }
    });

    it('should have shadow removal on hover example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        const shadowRemoval = hoverShadowExample.querySelector('.hover\\:shadow-none');
        expect(shadowRemoval).not.toBeNull();
      }
    });

    it('should have glow effect on hover example', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        // Look for elements with large colored shadows on hover (glow effect)
        const glowEffect = hoverShadowExample.querySelector('[class*="hover:shadow-2xl"][class*="hover:shadow-"]');
        expect(glowEffect).not.toBeNull();
      }
    });

    it('should have transition classes on hover shadow elements', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        const elementsWithHoverShadow = hoverShadowExample.querySelectorAll('[class*="hover:shadow"]');
        
        // Elements with hover shadows should have transition classes
        const elementsWithTransition = Array.from(elementsWithHoverShadow).filter(el => 
          el.className.includes('transition-')
        );
        
        expect(elementsWithTransition.length).toBeGreaterThan(0);
      }
    });

    it('should have button examples with shadow effects', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        const buttons = hoverShadowExample.querySelectorAll('button');
        expect(buttons.length).toBeGreaterThan(0);
        
        // Buttons should have shadow classes
        const buttonsWithShadow = Array.from(buttons).filter(btn => 
          btn.className.includes('shadow')
        );
        expect(buttonsWithShadow.length).toBeGreaterThan(0);
      }
    });
  });

  describe('Example Block Structure', () => {
    it('should have consistent structure across all shadows examples', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = shadowsSection.querySelectorAll('.example-block');
      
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

  describe('Responsive Shadow Layouts', () => {
    it('should have responsive grid classes on shadow example containers', () => {
      const shadowsSection = document.getElementById('shadows');
      const gridContainers = shadowsSection.querySelectorAll('.grid');
      
      expect(gridContainers.length).toBeGreaterThan(0);
      
      gridContainers.forEach(grid => {
        const classes = grid.className;
        // Should have responsive breakpoint classes
        expect(classes).toMatch(/grid-cols-/);
      });
    });
  });

  describe('Shadow Accessibility', () => {
    it('should have cursor-pointer on interactive shadow elements', () => {
      const shadowsSection = document.getElementById('shadows');
      const exampleBlocks = Array.from(shadowsSection.querySelectorAll('.example-block'));
      
      const hoverShadowExample = exampleBlocks.find(block => 
        block.querySelector('h3')?.textContent.includes('Interactive Hover')
      );
      
      if (hoverShadowExample) {
        const interactiveElements = hoverShadowExample.querySelectorAll('.cursor-pointer');
        expect(interactiveElements.length).toBeGreaterThan(0);
      }
    });
  });
});
