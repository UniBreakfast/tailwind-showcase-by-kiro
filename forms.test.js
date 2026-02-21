import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Forms Section', () => {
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
     * **Validates: Requirements 10.5, 16.1**
     * 
     * Feature: tailwind-showcase, Property 1: All Example Blocks Display Tailwind Classes
     * 
     * Property: For any example block in the forms section, the example block should 
     * contain a class indicator element that displays the Tailwind classes being demonstrated.
     */
    it('should display Tailwind classes for all forms example blocks (Property 1)', () => {
      // Get all example blocks in the forms section
      const formsSection = document.getElementById('forms');
      expect(formsSection).not.toBeNull();
      
      const exampleBlocks = Array.from(formsSection.querySelectorAll('.example-block'));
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

  describe('Forms Section Structure', () => {
    it('should have forms section with correct ID', () => {
      const formsSection = document.getElementById('forms');
      expect(formsSection).not.toBeNull();
      expect(formsSection.tagName).toBe('SECTION');
    });

    it('should have section title and description', () => {
      const formsSection = document.getElementById('forms');
      const title = formsSection.querySelector('h2');
      const description = formsSection.querySelector('p');
      
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Forms');
      expect(description).not.toBeNull();
    });

    it('should have multiple example blocks in forms section', () => {
      const formsSection = document.getElementById('forms');
      const exampleBlocks = formsSection.querySelectorAll('.example-block');
      
      // Forms section should have examples for:
      // Text Inputs, Email/Password, Validation States, Select Dropdowns,
      // Textareas, Checkboxes, Radio Buttons, Complete Form
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(7);
    });
  });

  describe('Text Input Examples', () => {
    it('should have text input examples with various states', () => {
      const formsSection = document.getElementById('forms');
      const textInputs = formsSection.querySelectorAll('input[type="text"]');
      
      expect(textInputs.length).toBeGreaterThan(0);
      
      // Check for disabled input
      const disabledInputs = Array.from(textInputs).filter(input => input.disabled);
      expect(disabledInputs.length).toBeGreaterThan(0);
    });

    it('should have focus state styling classes on text inputs', () => {
      const formsSection = document.getElementById('forms');
      const textInputs = formsSection.querySelectorAll('input[type="text"]');
      
      textInputs.forEach(input => {
        if (!input.disabled) {
          const classes = input.className;
          // Check for focus-related classes
          expect(classes).toMatch(/focus:/);
        }
      });
    });
  });

  describe('Email and Password Input Examples', () => {
    it('should have email input examples', () => {
      const formsSection = document.getElementById('forms');
      const emailInputs = formsSection.querySelectorAll('input[type="email"]');
      
      expect(emailInputs.length).toBeGreaterThan(0);
    });

    it('should have password input examples', () => {
      const formsSection = document.getElementById('forms');
      const passwordInputs = formsSection.querySelectorAll('input[type="password"]');
      
      expect(passwordInputs.length).toBeGreaterThan(0);
    });
  });

  describe('Validation State Examples', () => {
    it('should have error state examples', () => {
      const formsSection = document.getElementById('forms');
      const inputs = formsSection.querySelectorAll('input');
      
      // Check for error state (red border)
      const errorInputs = Array.from(inputs).filter(input => 
        input.className.includes('border-red')
      );
      
      expect(errorInputs.length).toBeGreaterThan(0);
    });

    it('should have success state examples', () => {
      const formsSection = document.getElementById('forms');
      const inputs = formsSection.querySelectorAll('input');
      
      // Check for success state (green border)
      const successInputs = Array.from(inputs).filter(input => 
        input.className.includes('border-green')
      );
      
      expect(successInputs.length).toBeGreaterThan(0);
    });

    it('should have error and success messages', () => {
      const formsSection = document.getElementById('forms');
      
      // Check for error message
      const errorMessages = formsSection.querySelectorAll('.text-red-600, .text-red-400');
      expect(errorMessages.length).toBeGreaterThan(0);
      
      // Check for success message
      const successMessages = formsSection.querySelectorAll('.text-green-600, .text-green-400');
      expect(successMessages.length).toBeGreaterThan(0);
    });
  });

  describe('Select Dropdown Examples', () => {
    it('should have select dropdown examples', () => {
      const formsSection = document.getElementById('forms');
      const selects = formsSection.querySelectorAll('select');
      
      expect(selects.length).toBeGreaterThan(0);
    });

    it('should have multiple select example', () => {
      const formsSection = document.getElementById('forms');
      const multipleSelects = formsSection.querySelectorAll('select[multiple]');
      
      expect(multipleSelects.length).toBeGreaterThan(0);
    });

    it('should have options in select dropdowns', () => {
      const formsSection = document.getElementById('forms');
      const selects = formsSection.querySelectorAll('select');
      
      selects.forEach(select => {
        const options = select.querySelectorAll('option');
        expect(options.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Textarea Examples', () => {
    it('should have textarea examples', () => {
      const formsSection = document.getElementById('forms');
      const textareas = formsSection.querySelectorAll('textarea');
      
      expect(textareas.length).toBeGreaterThan(0);
    });

    it('should have resize control classes on textareas', () => {
      const formsSection = document.getElementById('forms');
      const textareas = formsSection.querySelectorAll('textarea');
      
      // At least one textarea should have resize control
      const hasResizeControl = Array.from(textareas).some(textarea => 
        textarea.className.includes('resize-')
      );
      
      expect(hasResizeControl).toBe(true);
    });
  });

  describe('Checkbox Examples', () => {
    it('should have checkbox examples', () => {
      const formsSection = document.getElementById('forms');
      const checkboxes = formsSection.querySelectorAll('input[type="checkbox"]');
      
      expect(checkboxes.length).toBeGreaterThan(0);
    });

    it('should have checked checkbox example', () => {
      const formsSection = document.getElementById('forms');
      const checkboxes = formsSection.querySelectorAll('input[type="checkbox"]');
      
      const checkedCheckboxes = Array.from(checkboxes).filter(cb => cb.checked);
      expect(checkedCheckboxes.length).toBeGreaterThan(0);
    });

    it('should have disabled checkbox example', () => {
      const formsSection = document.getElementById('forms');
      const checkboxes = formsSection.querySelectorAll('input[type="checkbox"]');
      
      const disabledCheckboxes = Array.from(checkboxes).filter(cb => cb.disabled);
      expect(disabledCheckboxes.length).toBeGreaterThan(0);
    });

    it('should have labels for checkboxes', () => {
      const formsSection = document.getElementById('forms');
      const checkboxes = formsSection.querySelectorAll('input[type="checkbox"]');
      
      checkboxes.forEach(checkbox => {
        if (checkbox.id) {
          const label = formsSection.querySelector(`label[for="${checkbox.id}"]`);
          expect(label).not.toBeNull();
        }
      });
    });
  });

  describe('Radio Button Examples', () => {
    it('should have radio button examples', () => {
      const formsSection = document.getElementById('forms');
      const radios = formsSection.querySelectorAll('input[type="radio"]');
      
      expect(radios.length).toBeGreaterThan(0);
    });

    it('should have radio buttons grouped by name attribute', () => {
      const formsSection = document.getElementById('forms');
      const radios = formsSection.querySelectorAll('input[type="radio"]');
      
      const names = new Set();
      radios.forEach(radio => {
        if (radio.name) {
          names.add(radio.name);
        }
      });
      
      // Should have at least 2 different radio button groups
      expect(names.size).toBeGreaterThanOrEqual(2);
    });

    it('should have checked radio button example', () => {
      const formsSection = document.getElementById('forms');
      const radios = formsSection.querySelectorAll('input[type="radio"]');
      
      const checkedRadios = Array.from(radios).filter(radio => radio.checked);
      expect(checkedRadios.length).toBeGreaterThan(0);
    });

    it('should have disabled radio button example', () => {
      const formsSection = document.getElementById('forms');
      const radios = formsSection.querySelectorAll('input[type="radio"]');
      
      const disabledRadios = Array.from(radios).filter(radio => radio.disabled);
      expect(disabledRadios.length).toBeGreaterThan(0);
    });

    it('should have labels for radio buttons', () => {
      const formsSection = document.getElementById('forms');
      const radios = formsSection.querySelectorAll('input[type="radio"]');
      
      radios.forEach(radio => {
        if (radio.id) {
          const label = formsSection.querySelector(`label[for="${radio.id}"]`);
          expect(label).not.toBeNull();
        }
      });
    });
  });

  describe('Complete Form Example', () => {
    it('should have a complete form example', () => {
      const formsSection = document.getElementById('forms');
      const forms = formsSection.querySelectorAll('form');
      
      expect(forms.length).toBeGreaterThan(0);
    });

    it('should have multiple input types in complete form', () => {
      const formsSection = document.getElementById('forms');
      const form = formsSection.querySelector('form');
      
      if (form) {
        const textInputs = form.querySelectorAll('input[type="text"]');
        const emailInputs = form.querySelectorAll('input[type="email"]');
        const selects = form.querySelectorAll('select');
        const textareas = form.querySelectorAll('textarea');
        const checkboxes = form.querySelectorAll('input[type="checkbox"]');
        
        // Complete form should have various input types
        expect(textInputs.length + emailInputs.length).toBeGreaterThan(0);
        expect(selects.length).toBeGreaterThan(0);
        expect(textareas.length).toBeGreaterThan(0);
        expect(checkboxes.length).toBeGreaterThan(0);
      }
    });

    it('should have a submit button in complete form', () => {
      const formsSection = document.getElementById('forms');
      const form = formsSection.querySelector('form');
      
      if (form) {
        const submitButton = form.querySelector('button[type="submit"]');
        expect(submitButton).not.toBeNull();
      }
    });
  });

  describe('Example Block Structure', () => {
    it('should have consistent structure across all forms examples', () => {
      const formsSection = document.getElementById('forms');
      const exampleBlocks = formsSection.querySelectorAll('.example-block');
      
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
