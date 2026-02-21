import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Spacing Section', () => {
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
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any spacing example (margin, padding, gap), the example should 
     * include a visual indicator that makes the spacing visible to the user.
     */
    it('should have visual indicators for all spacing examples (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      expect(spacingSection).not.toBeNull();
      
      // Get only spacing-related example blocks (margin, padding, gap, space-between)
      // Exclude width and height examples as they are sizing, not spacing
      const allExampleBlocks = Array.from(spacingSection.querySelectorAll('.example-block'));
      const spacingExampleBlocks = allExampleBlocks.filter(block => {
        const title = block.querySelector('h3');
        if (!title) return false;
        const titleText = title.textContent.toLowerCase();
        return titleText.includes('margin') || titleText.includes('padding') || 
               titleText.includes('gap') || titleText.includes('space');
      });
      
      expect(spacingExampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...spacingExampleBlocks),
          (exampleBlock) => {
            // Get the result container which should contain visual indicators
            const resultContainer = exampleBlock.querySelector('.result-container');
            expect(resultContainer).not.toBeNull();
            
            // Visual indicators for spacing are shown through:
            // 1. Colored backgrounds (bg-blue-100, bg-green-100, etc.) that show the spacing area
            // 2. Borders (border-2 border-*-500) that outline the spacing
            // 3. Explanatory text (text-xs text-gray-500) that describes what the visual shows
            
            // Check for colored background elements that serve as visual indicators
            const coloredIndicators = resultContainer.querySelectorAll(
              '[class*="bg-blue-"], [class*="bg-green-"], [class*="bg-purple-"], ' +
              '[class*="bg-red-"], [class*="bg-yellow-"], [class*="bg-orange-"], [class*="bg-pink-"], ' +
              '[class*="bg-indigo-"], [class*="bg-teal-"]'
            );
            
            // Check for border elements that outline spacing
            const borderedElements = resultContainer.querySelectorAll('[class*="border-"]');
            
            // Check for explanatory text that describes the visual indicator
            const explanatoryText = resultContainer.querySelectorAll('.text-xs');
            
            // Property: Each spacing example should have visual indicators
            // This means at least one of: colored backgrounds, borders, or explanatory text
            const hasColoredIndicators = coloredIndicators.length > 0;
            const hasBorderedElements = borderedElements.length > 0;
            const hasExplanatoryText = explanatoryText.length > 0;
            
            const hasVisualIndicators = hasColoredIndicators && hasBorderedElements && hasExplanatoryText;
            
            expect(hasVisualIndicators).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any spacing example, the visual indicator should use colored 
     * backgrounds to make the spacing area visible and distinguishable.
     */
    it('should use colored backgrounds as visual indicators for spacing (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Get only spacing-related example blocks
      const allExampleBlocks = Array.from(spacingSection.querySelectorAll('.example-block'));
      const spacingExampleBlocks = allExampleBlocks.filter(block => {
        const title = block.querySelector('h3');
        if (!title) return false;
        const titleText = title.textContent.toLowerCase();
        return titleText.includes('margin') || titleText.includes('padding') || 
               titleText.includes('gap') || titleText.includes('space');
      });
      
      fc.assert(
        fc.property(
          fc.constantFrom(...spacingExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for colored background elements (blue, green, purple, red, yellow, orange, pink, indigo, teal)
            // These colors are used to visually indicate the spacing areas
            const coloredIndicators = resultContainer.querySelectorAll(
              '[class*="bg-blue-"], [class*="bg-green-"], [class*="bg-purple-"], ' +
              '[class*="bg-red-"], [class*="bg-yellow-"], [class*="bg-orange-"], [class*="bg-pink-"], ' +
              '[class*="bg-indigo-"], [class*="bg-teal-"]'
            );
            
            // Property: Each spacing example should have at least one colored background indicator
            expect(coloredIndicators.length).toBeGreaterThan(0);
            
            // Verify that the colored elements are not just the main content
            // They should be wrapper/container elements that show the spacing
            const hasIndicatorColors = Array.from(coloredIndicators).some(el => {
              const classes = el.className;
              return classes.includes('bg-blue-') || classes.includes('bg-green-') ||
                     classes.includes('bg-purple-') || classes.includes('bg-red-') ||
                     classes.includes('bg-yellow-') || classes.includes('bg-orange-') ||
                     classes.includes('bg-pink-') || classes.includes('bg-indigo-') ||
                     classes.includes('bg-teal-');
            });
            
            expect(hasIndicatorColors).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any spacing example, the visual indicator should include 
     * explanatory text that describes what the visual indicator represents.
     */
    it('should include explanatory text for spacing visual indicators (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Get only spacing-related example blocks
      const allExampleBlocks = Array.from(spacingSection.querySelectorAll('.example-block'));
      const spacingExampleBlocks = allExampleBlocks.filter(block => {
        const title = block.querySelector('h3');
        if (!title) return false;
        const titleText = title.textContent.toLowerCase();
        return titleText.includes('margin') || titleText.includes('padding') || 
               titleText.includes('gap') || titleText.includes('space');
      });
      
      fc.assert(
        fc.property(
          fc.constantFrom(...spacingExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for explanatory text (small gray text that explains the visual)
            const explanatoryText = resultContainer.querySelectorAll('.text-xs');
            
            // Property: Each spacing example should have explanatory text
            expect(explanatoryText.length).toBeGreaterThan(0);
            
            // Verify the text contains spacing-related keywords
            const hasSpacingDescription = Array.from(explanatoryText).some(el => {
              const text = el.textContent.toLowerCase();
              return text.includes('margin') || text.includes('padding') || 
                     text.includes('gap') || text.includes('space') ||
                     text.includes('shows') || text.includes('area');
            });
            
            expect(hasSpacingDescription).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any spacing example, the visual indicator should use borders 
     * to outline and emphasize the spacing areas.
     */
    it('should use borders to outline spacing areas (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Get only spacing-related example blocks
      const allExampleBlocks = Array.from(spacingSection.querySelectorAll('.example-block'));
      const spacingExampleBlocks = allExampleBlocks.filter(block => {
        const title = block.querySelector('h3');
        if (!title) return false;
        const titleText = title.textContent.toLowerCase();
        return titleText.includes('margin') || titleText.includes('padding') || 
               titleText.includes('gap') || titleText.includes('space');
      });
      
      fc.assert(
        fc.property(
          fc.constantFrom(...spacingExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for bordered elements that outline the spacing
            const borderedElements = resultContainer.querySelectorAll('[class*="border-"]');
            
            // Property: Each spacing example should have bordered elements
            expect(borderedElements.length).toBeGreaterThan(0);
            
            // Verify that borders are used with specific colors to match the background indicators
            const hasColoredBorders = Array.from(borderedElements).some(el => {
              const classes = el.className;
              return classes.includes('border-blue-') || classes.includes('border-green-') ||
                     classes.includes('border-purple-') || classes.includes('border-red-') ||
                     classes.includes('border-yellow-') || classes.includes('border-orange-') ||
                     classes.includes('border-pink-') || classes.includes('border-indigo-') ||
                     classes.includes('border-teal-');
            });
            
            expect(hasColoredBorders).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any margin example, the visual indicator should show the margin 
     * space around the content element using a colored background wrapper.
     */
    it('should show margin space with colored background wrappers (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Find the margin example block specifically
      const marginBlock = Array.from(spacingSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('margin');
        });
      
      expect(marginBlock).not.toBeNull();
      
      const resultContainer = marginBlock.querySelector('.result-container');
      
      // Margin examples should have:
      // 1. An outer colored wrapper (showing the margin area)
      // 2. An inner content element (the actual element with margin)
      // 3. The inner element should have margin classes (m-, mx-, my-, mt-, mr-, mb-, ml-)
      
      // Check for nested structure: colored wrapper > content with margin
      const coloredWrappers = resultContainer.querySelectorAll(
        '[class*="bg-blue-"], [class*="bg-green-"], [class*="bg-purple-"], [class*="bg-red-"]'
      );
      
      expect(coloredWrappers.length).toBeGreaterThan(0);
      
      // Verify that some elements inside have margin classes
      const elementsWithMargin = resultContainer.querySelectorAll(
        '[class*="m-"], [class*="mx-"], [class*="my-"], [class*="mt-"], ' +
        '[class*="mr-"], [class*="mb-"], [class*="ml-"]'
      );
      
      expect(elementsWithMargin.length).toBeGreaterThan(0);
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any padding example, the visual indicator should show the padding 
     * space inside the element using a colored background on the element itself.
     */
    it('should show padding space with colored backgrounds on elements (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Find the padding example block specifically
      const paddingBlock = Array.from(spacingSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('padding') &&
                 !title.textContent.toLowerCase().includes('margin');
        });
      
      expect(paddingBlock).not.toBeNull();
      
      const resultContainer = paddingBlock.querySelector('.result-container');
      
      // Padding examples should have:
      // 1. Elements with colored backgrounds (showing the padding area)
      // 2. Elements with padding classes (p-, px-, py-, pt-, pr-, pb-, pl-)
      // 3. Inner content elements (showing where the actual content is)
      
      const coloredElements = resultContainer.querySelectorAll(
        '[class*="bg-blue-"], [class*="bg-green-"], [class*="bg-purple-"], [class*="bg-red-"]'
      );
      
      expect(coloredElements.length).toBeGreaterThan(0);
      
      // Verify that some elements have padding classes
      const elementsWithPadding = resultContainer.querySelectorAll(
        '[class*="p-"], [class*="px-"], [class*="py-"], [class*="pt-"], ' +
        '[class*="pr-"], [class*="pb-"], [class*="pl-"]'
      );
      
      expect(elementsWithPadding.length).toBeGreaterThan(0);
    });

    /**
     * **Validates: Requirements 5.4**
     * 
     * Feature: tailwind-showcase, Property 9: Spacing Examples Have Visual Indicators
     * 
     * Property: For any gap example, the visual indicator should show the gap space 
     * between items using a colored background on the container.
     */
    it('should show gap space with colored container backgrounds (Property 9)', () => {
      const spacingSection = document.getElementById('spacing');
      
      // Find gap example blocks
      const gapBlocks = Array.from(spacingSection.querySelectorAll('.example-block'))
        .filter(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('gap');
        });
      
      expect(gapBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...gapBlocks),
          (gapBlock) => {
            const resultContainer = gapBlock.querySelector('.result-container');
            
            // Gap examples should have:
            // 1. A colored container background (showing the container with gap)
            // 2. Multiple child items (to show the gap between them)
            // 3. Gap classes (gap-, gap-x-, gap-y-)
            
            const coloredContainers = resultContainer.querySelectorAll(
              '[class*="bg-yellow-"], [class*="bg-green-"], [class*="bg-purple-"], ' +
              '[class*="bg-orange-"], [class*="bg-pink-"]'
            );
            
            expect(coloredContainers.length).toBeGreaterThan(0);
            
            // Verify that containers have gap classes
            const containersWithGap = resultContainer.querySelectorAll(
              '[class*="gap-"], [class*="gap-x-"], [class*="gap-y-"]'
            );
            
            expect(containersWithGap.length).toBeGreaterThan(0);
            
            // Verify that containers have multiple children (to show gap between them)
            const hasMultipleChildren = Array.from(containersWithGap).some(container => {
              return container.children.length >= 2;
            });
            
            expect(hasMultipleChildren).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Spacing Section Structure', () => {
    it('should have spacing section with correct ID', () => {
      const spacingSection = document.getElementById('spacing');
      expect(spacingSection).not.toBeNull();
      expect(spacingSection.tagName).toBe('SECTION');
    });

    it('should have multiple example blocks in spacing section', () => {
      const spacingSection = document.getElementById('spacing');
      const exampleBlocks = spacingSection.querySelectorAll('.example-block');
      
      // Spacing section should have examples for:
      // Margin, Padding, Gap (Flexbox), Gap (Grid), and possibly Width/Height
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(3);
    });

    it('should have section title and description', () => {
      const spacingSection = document.getElementById('spacing');
      const title = spacingSection.querySelector('h2');
      const description = spacingSection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Spacing');
      expect(description).not.toBeNull();
    });

    it('should have margin examples', () => {
      const spacingSection = document.getElementById('spacing');
      const marginBlock = Array.from(spacingSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('margin');
        });
      
      expect(marginBlock).not.toBeNull();
    });

    it('should have padding examples', () => {
      const spacingSection = document.getElementById('spacing');
      const paddingBlock = Array.from(spacingSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('padding');
        });
      
      expect(paddingBlock).not.toBeNull();
    });

    it('should have gap examples', () => {
      const spacingSection = document.getElementById('spacing');
      const gapBlocks = Array.from(spacingSection.querySelectorAll('.example-block'))
        .filter(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('gap');
        });
      
      expect(gapBlocks.length).toBeGreaterThan(0);
    });
  });
});
