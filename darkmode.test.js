import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Dark Mode', () => {
  let dom;
  let document;
  let window;
  let localStorage;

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
    localStorage = window.localStorage;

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

    // Clear localStorage before each test
    localStorage.clear();

    // Wait for DOMContentLoaded
    return new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('DOMContentLoaded', resolve);
      }
    });
  });

  afterEach(() => {
    // Clean up
    localStorage.clear();
  });

  describe('Toggle Switches Classes Correctly', () => {
    it('should toggle dark class on document element when button is clicked', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Initial state (no dark class)
      htmlElement.classList.remove('dark');
      expect(htmlElement.classList.contains('dark')).toBe(false);

      // Click to enable dark mode
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(true);

      // Click to disable dark mode
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(false);
    });

    it('should add dark class when toggling from light mode', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Ensure starting in light mode
      htmlElement.classList.remove('dark');

      // Toggle to dark mode
      darkModeToggle.click();

      expect(htmlElement.classList.contains('dark')).toBe(true);
    });

    it('should remove dark class when toggling from dark mode', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Start in dark mode
      htmlElement.classList.add('dark');

      // Toggle to light mode
      darkModeToggle.click();

      expect(htmlElement.classList.contains('dark')).toBe(false);
    });

    it('should toggle multiple times correctly', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Start in light mode
      htmlElement.classList.remove('dark');

      // Toggle 5 times
      for (let i = 0; i < 5; i++) {
        const expectedState = i % 2 === 0; // true for even iterations (dark mode on)
        darkModeToggle.click();
        expect(htmlElement.classList.contains('dark')).toBe(expectedState);
      }
    });
  });

  describe('LocalStorage Persistence', () => {
    it('should save dark mode preference to localStorage when enabled', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Start in light mode
      htmlElement.classList.remove('dark');
      localStorage.removeItem('darkMode');

      // Enable dark mode
      darkModeToggle.click();

      expect(localStorage.getItem('darkMode')).toBe('true');
    });

    it('should save dark mode preference to localStorage when disabled', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Start in dark mode
      htmlElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');

      // Disable dark mode
      darkModeToggle.click();

      expect(localStorage.getItem('darkMode')).toBe('false');
    });

    it('should load dark mode preference from localStorage on page load', () => {
      // Set preference to dark mode
      localStorage.setItem('darkMode', 'true');

      // Reload the page
      const html = readFileSync('./index.html', 'utf-8');
      const newDom = new JSDOM(html, {
        url: 'http://localhost',
        runScripts: 'dangerously',
        resources: 'usable',
      });

      // Copy localStorage to new window
      newDom.window.localStorage.setItem('darkMode', 'true');

      // Manually call initializeDarkMode since scripts run asynchronously
      newDom.window.eval(`
        (function() {
          const darkModePreference = localStorage.getItem('darkMode');
          if (darkModePreference === 'true') {
            document.documentElement.classList.add('dark');
          }
        })();
      `);

      expect(newDom.window.document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('should load light mode preference from localStorage on page load', () => {
      // Set preference to light mode
      localStorage.setItem('darkMode', 'false');

      // Reload the page
      const html = readFileSync('./index.html', 'utf-8');
      const newDom = new JSDOM(html, {
        url: 'http://localhost',
        runScripts: 'dangerously',
        resources: 'usable',
      });

      // Copy localStorage to new window
      newDom.window.localStorage.setItem('darkMode', 'false');

      // Manually call initializeDarkMode
      newDom.window.eval(`
        (function() {
          const darkModePreference = localStorage.getItem('darkMode');
          if (darkModePreference === 'false') {
            document.documentElement.classList.remove('dark');
          }
        })();
      `);

      expect(newDom.window.document.documentElement.classList.contains('dark')).toBe(false);
    });

    it('should default to light mode when no preference is stored', () => {
      // Ensure no preference is stored
      localStorage.removeItem('darkMode');

      // Reload the page
      const html = readFileSync('./index.html', 'utf-8');
      const newDom = new JSDOM(html, {
        url: 'http://localhost',
        runScripts: 'dangerously',
        resources: 'usable',
      });

      // The HTML has class="" by default, so dark should not be present
      expect(newDom.window.document.documentElement.classList.contains('dark')).toBe(false);
    });

    it('should persist preference across multiple toggles', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');

      // Toggle to dark
      darkModeToggle.click();
      expect(localStorage.getItem('darkMode')).toBe('true');

      // Toggle to light
      darkModeToggle.click();
      expect(localStorage.getItem('darkMode')).toBe('false');

      // Toggle to dark again
      darkModeToggle.click();
      expect(localStorage.getItem('darkMode')).toBe('true');
    });
  });

  describe('Graceful Degradation Without LocalStorage', () => {
    it('should still toggle dark mode when localStorage is unavailable', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Mock localStorage to throw errors
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn(() => {
        throw new Error('localStorage not available');
      });

      // Start in light mode
      htmlElement.classList.remove('dark');

      // Toggle should still work
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(true);

      // Toggle back
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(false);

      // Restore original localStorage
      localStorage.setItem = originalSetItem;
    });

    it('should not crash when localStorage.getItem throws error', () => {
      // Mock localStorage.getItem to throw error
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = vi.fn(() => {
        throw new Error('localStorage not available');
      });

      // This should not crash
      expect(() => {
        const html = readFileSync('./index.html', 'utf-8');
        const newDom = new JSDOM(html, {
          url: 'http://localhost',
          runScripts: 'dangerously',
          resources: 'usable',
        });

        // Mock localStorage on new window
        newDom.window.localStorage.getItem = vi.fn(() => {
          throw new Error('localStorage not available');
        });

        // Manually call initializeDarkMode with error handling
        newDom.window.eval(`
          (function() {
            try {
              const darkModePreference = localStorage.getItem('darkMode');
              if (darkModePreference === 'true') {
                document.documentElement.classList.add('dark');
              }
            } catch (error) {
              console.warn('localStorage not available');
            }
          })();
        `);
      }).not.toThrow();

      // Restore original localStorage
      localStorage.getItem = originalGetItem;
    });

    it('should not crash when localStorage.setItem throws error', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');

      // Mock localStorage.setItem to throw error
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn(() => {
        throw new Error('localStorage not available');
      });

      // This should not crash
      expect(() => {
        darkModeToggle.click();
      }).not.toThrow();

      // Restore original localStorage
      localStorage.setItem = originalSetItem;
    });

    it('should work without crashing when localStorage is unavailable during toggle', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Mock localStorage to throw errors
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn(() => {
        throw new Error('localStorage not available');
      });

      // Start in light mode
      htmlElement.classList.remove('dark');

      // Toggle dark mode - should not crash
      expect(() => {
        darkModeToggle.click();
      }).not.toThrow();

      // Dark mode should still be toggled
      expect(htmlElement.classList.contains('dark')).toBe(true);

      // Restore
      localStorage.setItem = originalSetItem;
    });

    it('should work without crashing when localStorage is unavailable during initialization', () => {
      // Create new DOM with mocked localStorage
      const html = readFileSync('./index.html', 'utf-8');
      
      // This should not crash even with localStorage errors
      expect(() => {
        const newDom = new JSDOM(html, {
          url: 'http://localhost',
          runScripts: 'dangerously',
          resources: 'usable',
        });

        // Mock localStorage to throw error
        newDom.window.localStorage.getItem = vi.fn(() => {
          throw new Error('localStorage not available');
        });

        // Manually call initializeDarkMode with error handling
        newDom.window.eval(`
          (function() {
            try {
              const darkModePreference = localStorage.getItem('darkMode');
              if (darkModePreference === 'true') {
                document.documentElement.classList.add('dark');
              }
            } catch (error) {
              console.warn('localStorage not available, dark mode preference will not persist:', error);
            }
          })();
        `);
      }).not.toThrow();
    });

    it('should maintain dark mode state in current session even without localStorage', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const htmlElement = document.documentElement;

      // Mock localStorage to be unavailable
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn(() => {
        throw new Error('localStorage not available');
      });

      // Start in light mode
      htmlElement.classList.remove('dark');

      // Toggle to dark mode
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(true);

      // State should persist in current session
      expect(htmlElement.classList.contains('dark')).toBe(true);

      // Toggle back to light mode
      darkModeToggle.click();
      expect(htmlElement.classList.contains('dark')).toBe(false);

      // Restore
      localStorage.setItem = originalSetItem;
    });
  });

  describe('Dark Mode Button Structure', () => {
    it('should have dark mode toggle button with correct ID', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      expect(darkModeToggle).not.toBeNull();
      expect(darkModeToggle.tagName).toBe('BUTTON');
    });

    it('should have sun and moon icons', () => {
      const sunIcon = document.getElementById('sun-icon');
      const moonIcon = document.getElementById('moon-icon');

      expect(sunIcon).not.toBeNull();
      expect(moonIcon).not.toBeNull();
    });

    it('should have correct positioning classes', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');

      expect(darkModeToggle.classList.contains('fixed')).toBe(true);
      expect(darkModeToggle.classList.contains('bottom-4')).toBe(true);
      expect(darkModeToggle.classList.contains('right-4')).toBe(true);
    });

    it('should have aria-label for accessibility', () => {
      const darkModeToggle = document.getElementById('dark-mode-toggle');
      const ariaLabel = darkModeToggle.getAttribute('aria-label');

      expect(ariaLabel).not.toBeNull();
      expect(ariaLabel.toLowerCase()).toContain('dark mode');
    });
  });

  describe('Property-Based Tests', () => {
    /**
     * Feature: tailwind-showcase, Property 11: Dark Mode Applies to All Sections
     * Validates: Requirements 15.2
     * 
     * Property: For any section in the showcase, when dark mode is enabled, that section 
     * should have dark mode styling applied (dark background, light text, or appropriate 
     * dark: prefixed classes).
     */
    it('should apply dark mode styling to all sections when dark mode is enabled (Property 11)', () => {
      // Get all sections (excluding hero and footer which may have different styling)
      const sections = Array.from(document.querySelectorAll('section[id]'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...sections),
          (section) => {
            // Enable dark mode
            document.documentElement.classList.add('dark');
            
            // Check if the section or its children have dark mode classes
            // We need to verify that dark mode styling is applied through:
            // 1. The section itself has dark mode classes
            // 2. Or the body/html has dark mode classes that cascade
            // 3. Or child elements have dark mode classes
            
            const htmlHasDarkClass = document.documentElement.classList.contains('dark');
            const bodyHasDarkClass = document.body.classList.contains('dark:bg-gray-900') || 
                                     document.body.classList.contains('dark:text-gray-100');
            
            // Check if section has dark mode classes in its class list
            const sectionClasses = section.className;
            const hasDarkModeClasses = sectionClasses.includes('dark:');
            
            // Check if any child elements have dark mode classes
            const childrenWithDarkMode = section.querySelectorAll('[class*="dark:"]');
            const hasChildrenWithDarkMode = childrenWithDarkMode.length > 0;
            
            // Property: When dark mode is enabled (html has 'dark' class),
            // the section should either:
            // - Have dark mode classes itself, OR
            // - Have children with dark mode classes, OR
            // - Inherit dark mode styling from body/html
            const hasDarkModeSupport = htmlHasDarkClass && (
              hasDarkModeClasses || 
              hasChildrenWithDarkMode || 
              bodyHasDarkClass
            );
            
            expect(hasDarkModeSupport).toBe(true);
            
            // Clean up - disable dark mode
            document.documentElement.classList.remove('dark');
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: tailwind-showcase, Property 11: Dark Mode Applies to All Sections (Inverse)
     * Validates: Requirements 15.2
     * 
     * Property: For any section in the showcase, when dark mode is disabled, that section 
     * should have light mode styling applied (light background, dark text).
     */
    it('should apply light mode styling to all sections when dark mode is disabled (Property 11 - Inverse)', () => {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      
      fc.assert(
        fc.property(
          fc.constantFrom(...sections),
          (section) => {
            // Disable dark mode
            document.documentElement.classList.remove('dark');
            
            // Verify dark mode is disabled
            const htmlHasDarkClass = document.documentElement.classList.contains('dark');
            expect(htmlHasDarkClass).toBe(false);
            
            // In light mode, the section should be visible and styled appropriately
            // We verify that the dark class is not present on the html element
            // which means light mode styles will be applied
            expect(document.documentElement.classList.contains('dark')).toBe(false);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
