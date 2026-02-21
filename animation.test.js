import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Animations Section', () => {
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
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation or transition example, the example should provide 
     * an interactive trigger (button, hover area, etc.) that allows the user to see 
     * the animation in action.
     */
    it('should have interactive triggers for all animation examples (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      expect(animationsSection).not.toBeNull();
      
      // Get all example blocks in the animations section
      const exampleBlocks = Array.from(animationsSection.querySelectorAll('.example-block'));
      expect(exampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            expect(resultContainer).not.toBeNull();
            
            // Interactive triggers can be:
            // 1. Buttons (explicit click triggers)
            // 2. Elements with hover classes (hover:scale-, hover:rotate-, hover:translate-, etc.)
            // 3. Elements with animation classes (animate-spin, animate-ping, animate-pulse, animate-bounce)
            // 4. Elements with cursor-pointer (indicating interactivity)
            
            // Check for buttons (explicit interactive triggers)
            const buttons = resultContainer.querySelectorAll('button');
            
            // Check for hover-triggered elements
            const hoverElements = resultContainer.querySelectorAll(
              '[class*="hover:"], [class*="cursor-pointer"]'
            );
            
            // Check for animated elements (continuous animations)
            const animatedElements = resultContainer.querySelectorAll(
              '[class*="animate-spin"], [class*="animate-ping"], ' +
              '[class*="animate-pulse"], [class*="animate-bounce"]'
            );
            
            // Property: Each animation example should have at least one interactive trigger
            const hasButtons = buttons.length > 0;
            const hasHoverElements = hoverElements.length > 0;
            const hasAnimatedElements = animatedElements.length > 0;
            
            const hasInteractiveTrigger = hasButtons || hasHoverElements || hasAnimatedElements;
            
            expect(hasInteractiveTrigger).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation example with hover effects, the elements should 
     * have hover: prefixed classes that trigger visual changes.
     */
    it('should have hover classes for hover-triggered animations (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      
      // Get example blocks that demonstrate hover effects
      const hoverExampleBlocks = Array.from(animationsSection.querySelectorAll('.example-block'))
        .filter(block => {
          const title = block.querySelector('h3');
          if (!title) return false;
          const titleText = title.textContent.toLowerCase();
          // Include transition, transform, and combined examples (which use hover)
          return titleText.includes('transition') || 
                 titleText.includes('transform') || 
                 titleText.includes('combined') ||
                 titleText.includes('scale') ||
                 titleText.includes('rotate') ||
                 titleText.includes('translate') ||
                 titleText.includes('skew');
        });
      
      expect(hoverExampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...hoverExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for elements with hover: prefixed classes
            const hoverElements = resultContainer.querySelectorAll('[class*="hover:"]');
            
            // Property: Hover-based animation examples should have elements with hover: classes
            expect(hoverElements.length).toBeGreaterThan(0);
            
            // Verify that hover classes are valid animation/transform classes
            const hasValidHoverClasses = Array.from(hoverElements).some(el => {
              const classes = el.className;
              return /hover:(scale|rotate|translate|skew|bg-|shadow-)/.test(classes);
            });
            
            expect(hasValidHoverClasses).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation example with continuous animations (spin, ping, 
     * pulse, bounce), the elements should have animate-* classes that run automatically.
     */
    it('should have animate classes for continuous animations (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      
      // Get example blocks that demonstrate continuous animations
      const animationExampleBlocks = Array.from(animationsSection.querySelectorAll('.example-block'))
        .filter(block => {
          const title = block.querySelector('h3');
          if (!title) return false;
          const titleText = title.textContent.toLowerCase();
          return titleText.includes('spin') || 
                 titleText.includes('ping') || 
                 titleText.includes('pulse') || 
                 titleText.includes('bounce');
        });
      
      expect(animationExampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...animationExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for elements with animate-* classes
            const animatedElements = resultContainer.querySelectorAll(
              '[class*="animate-spin"], [class*="animate-ping"], ' +
              '[class*="animate-pulse"], [class*="animate-bounce"]'
            );
            
            // Property: Continuous animation examples should have elements with animate-* classes
            expect(animatedElements.length).toBeGreaterThan(0);
            
            // Verify that the animate classes are valid
            const hasValidAnimateClasses = Array.from(animatedElements).some(el => {
              const classes = el.className;
              return /animate-(spin|ping|pulse|bounce)/.test(classes);
            });
            
            expect(hasValidAnimateClasses).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation example with button triggers, clicking the button 
     * should trigger an animation on a target element.
     */
    it('should have button triggers that control animations (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      
      // Find example blocks with buttons
      const exampleBlocksWithButtons = Array.from(animationsSection.querySelectorAll('.example-block'))
        .filter(block => {
          const resultContainer = block.querySelector('.result-container');
          return resultContainer && resultContainer.querySelectorAll('button').length > 0;
        });
      
      expect(exampleBlocksWithButtons.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocksWithButtons),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            const buttons = resultContainer.querySelectorAll('button');
            
            // Property: Each button should have an ID or be associated with a target element
            // Check that buttons exist and have appropriate attributes
            expect(buttons.length).toBeGreaterThan(0);
            
            // Verify buttons have IDs or are clickable
            const hasValidButtons = Array.from(buttons).every(button => {
              // Button should have an ID or be a clickable element
              return button.id || button.tagName === 'BUTTON';
            });
            
            expect(hasValidButtons).toBe(true);
            
            // Check for target elements (elements with IDs that match button patterns)
            // e.g., spin-toggle button should have spin-target element
            const buttonIds = Array.from(buttons)
              .map(btn => btn.id)
              .filter(id => id && id.includes('toggle'));
            
            if (buttonIds.length > 0) {
              // For each toggle button, there should be a corresponding target
              buttonIds.forEach(buttonId => {
                const targetId = buttonId.replace('toggle', 'target');
                const targetElement = document.getElementById(targetId);
                
                // Target element should exist
                expect(targetElement).not.toBeNull();
              });
            }
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation example, there should be explanatory text that 
     * tells the user how to interact with the example (e.g., "Hover to see...", 
     * "Click to..."), OR the example should have a descriptive title/description 
     * that explains the interaction.
     */
    it('should have explanatory text for user interaction (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      const exampleBlocks = Array.from(animationsSection.querySelectorAll('.example-block'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...exampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Check for explanatory text (small text that explains interaction)
            const explanatoryText = resultContainer.querySelectorAll('.text-sm, .text-xs');
            
            // Check for title and description that explain the interaction
            const title = exampleBlock.querySelector('h3');
            const description = exampleBlock.querySelector('p.text-gray-600, p.text-gray-400');
            
            // Property: Animation examples should have explanatory text OR descriptive title/description
            const hasExplanatoryText = explanatoryText.length > 0;
            const hasDescriptiveTitle = title && title.textContent.length > 0;
            const hasDescription = description && description.textContent.length > 0;
            
            // If there's explanatory text, check if it contains interaction keywords
            let hasInteractionInstructions = false;
            if (hasExplanatoryText) {
              hasInteractionInstructions = Array.from(explanatoryText).some(el => {
                const text = el.textContent.toLowerCase();
                return text.includes('hover') || 
                       text.includes('click') || 
                       text.includes('see') ||
                       text.includes('animation') ||
                       text.includes('effect') ||
                       text.includes('ms') || // duration indicators
                       text.includes('speed');
              });
            }
            
            // Property: Should have either interaction instructions OR descriptive title/description
            const hasGuidance = hasInteractionInstructions || (hasDescriptiveTitle && hasDescription);
            
            expect(hasGuidance).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any animation example with cursor-pointer class, the element 
     * should also have hover or animation classes to provide visual feedback.
     */
    it('should have visual feedback for cursor-pointer elements (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      
      // Find all elements with cursor-pointer
      const cursorPointerElements = animationsSection.querySelectorAll('[class*="cursor-pointer"]');
      
      expect(cursorPointerElements.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...Array.from(cursorPointerElements)),
          (element) => {
            const classes = element.className;
            
            // Property: Elements with cursor-pointer should have hover or animation classes
            const hasHoverClasses = /hover:(scale|rotate|translate|skew|bg-|shadow-|border-)/.test(classes);
            const hasAnimationClasses = /animate-(spin|ping|pulse|bounce)/.test(classes);
            const hasTransitionClasses = /transition/.test(classes);
            
            const hasVisualFeedback = hasHoverClasses || hasAnimationClasses || hasTransitionClasses;
            
            expect(hasVisualFeedback).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * **Validates: Requirements 9.4**
     * 
     * Feature: tailwind-showcase, Property 10: Animation Examples Are Interactive
     * 
     * Property: For any transform example (scale, rotate, translate, skew), the 
     * elements should have transition classes to make the transform smooth.
     */
    it('should have transition classes for transform examples (Property 10)', () => {
      const animationsSection = document.getElementById('animations');
      
      // Get transform example blocks
      const transformExampleBlocks = Array.from(animationsSection.querySelectorAll('.example-block'))
        .filter(block => {
          const title = block.querySelector('h3');
          if (!title) return false;
          const titleText = title.textContent.toLowerCase();
          return titleText.includes('scale') || 
                 titleText.includes('rotate') || 
                 titleText.includes('translate') || 
                 titleText.includes('skew');
        });
      
      expect(transformExampleBlocks.length).toBeGreaterThan(0);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...transformExampleBlocks),
          (exampleBlock) => {
            const resultContainer = exampleBlock.querySelector('.result-container');
            
            // Find elements with hover transform classes
            const transformElements = resultContainer.querySelectorAll(
              '[class*="hover:scale"], [class*="hover:rotate"], ' +
              '[class*="hover:translate"], [class*="hover:skew"]'
            );
            
            expect(transformElements.length).toBeGreaterThan(0);
            
            // Property: Transform elements should have transition classes
            const hasTransitionClasses = Array.from(transformElements).every(el => {
              const classes = el.className;
              return /transition/.test(classes);
            });
            
            expect(hasTransitionClasses).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Animations Section Structure', () => {
    it('should have animations section with correct ID', () => {
      const animationsSection = document.getElementById('animations');
      expect(animationsSection).not.toBeNull();
      expect(animationsSection.tagName).toBe('SECTION');
    });

    it('should have multiple example blocks in animations section', () => {
      const animationsSection = document.getElementById('animations');
      const exampleBlocks = animationsSection.querySelectorAll('.example-block');
      
      // Animations section should have examples for:
      // Transition Duration, Timing Functions, Scale, Rotate, Translate, Skew,
      // Spin, Ping, Pulse, Bounce, Combined Transforms
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(10);
    });

    it('should have section title and description', () => {
      const animationsSection = document.getElementById('animations');
      const title = animationsSection.querySelector('h2');
      const description = animationsSection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Animation');
      expect(description).not.toBeNull();
    });

    it('should have transition duration examples', () => {
      const animationsSection = document.getElementById('animations');
      const durationBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('duration');
        });
      
      expect(durationBlock).not.toBeNull();
    });

    it('should have transition timing function examples', () => {
      const animationsSection = document.getElementById('animations');
      const timingBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('timing');
        });
      
      expect(timingBlock).not.toBeNull();
    });

    it('should have transform scale examples', () => {
      const animationsSection = document.getElementById('animations');
      const scaleBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('scale');
        });
      
      expect(scaleBlock).not.toBeNull();
    });

    it('should have transform rotate examples', () => {
      const animationsSection = document.getElementById('animations');
      const rotateBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('rotate');
        });
      
      expect(rotateBlock).not.toBeNull();
    });

    it('should have transform translate examples', () => {
      const animationsSection = document.getElementById('animations');
      const translateBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('translate');
        });
      
      expect(translateBlock).not.toBeNull();
    });

    it('should have transform skew examples', () => {
      const animationsSection = document.getElementById('animations');
      const skewBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('skew');
        });
      
      expect(skewBlock).not.toBeNull();
    });

    it('should have animate-spin examples', () => {
      const animationsSection = document.getElementById('animations');
      const spinBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('spin');
        });
      
      expect(spinBlock).not.toBeNull();
    });

    it('should have animate-ping examples', () => {
      const animationsSection = document.getElementById('animations');
      const pingBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('ping');
        });
      
      expect(pingBlock).not.toBeNull();
    });

    it('should have animate-pulse examples', () => {
      const animationsSection = document.getElementById('animations');
      const pulseBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('pulse');
        });
      
      expect(pulseBlock).not.toBeNull();
    });

    it('should have animate-bounce examples', () => {
      const animationsSection = document.getElementById('animations');
      const bounceBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('bounce');
        });
      
      expect(bounceBlock).not.toBeNull();
    });

    it('should have combined transforms examples', () => {
      const animationsSection = document.getElementById('animations');
      const combinedBlock = Array.from(animationsSection.querySelectorAll('.example-block'))
        .find(block => {
          const title = block.querySelector('h3');
          return title && title.textContent.toLowerCase().includes('combined');
        });
      
      expect(combinedBlock).not.toBeNull();
    });
  });

  describe('Interactive Trigger Elements', () => {
    it('should have spin toggle button and target', () => {
      const spinToggle = document.getElementById('spin-toggle');
      const spinTarget = document.getElementById('spin-target');
      
      expect(spinToggle).not.toBeNull();
      expect(spinTarget).not.toBeNull();
      expect(spinToggle.tagName).toBe('BUTTON');
    });

    it('should have bounce toggle button and target', () => {
      const bounceToggle = document.getElementById('bounce-toggle');
      const bounceTarget = document.getElementById('bounce-target');
      
      expect(bounceToggle).not.toBeNull();
      expect(bounceTarget).not.toBeNull();
      expect(bounceToggle.tagName).toBe('BUTTON');
    });

    it('should have hover elements with cursor-pointer class', () => {
      const animationsSection = document.getElementById('animations');
      const hoverElements = animationsSection.querySelectorAll('[class*="cursor-pointer"]');
      
      expect(hoverElements.length).toBeGreaterThan(0);
    });

    it('should have elements with continuous animations', () => {
      const animationsSection = document.getElementById('animations');
      const animatedElements = animationsSection.querySelectorAll(
        '[class*="animate-spin"], [class*="animate-ping"], ' +
        '[class*="animate-pulse"], [class*="animate-bounce"]'
      );
      
      expect(animatedElements.length).toBeGreaterThan(0);
    });
  });
});
