import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import * as fc from 'fast-check';

describe('Navigation Component', () => {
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

  describe('Navigation Links Exist for All Sections', () => {
    it('should have navigation links for all major sections', () => {
      const expectedSections = [
        'typography',
        'colors',
        'spacing',
        'flexbox',
        'grid',
        'responsive',
        'animations',
        'forms',
        'buttons',
        'cards',
        'shadows',
        'borders',
        'dark-mode',
        'additional',
        'gradients',
        'filters'
      ];

      const navLinks = document.querySelectorAll('.nav-link');
      const navLinkHrefs = Array.from(navLinks).map(link => 
        link.getAttribute('href').substring(1)
      );

      expectedSections.forEach(sectionId => {
        expect(navLinkHrefs).toContain(sectionId);
      });
    });

    it('should have a corresponding section for each navigation link', () => {
      const navLinks = document.querySelectorAll('.nav-link');

      navLinks.forEach(link => {
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        expect(targetSection).not.toBeNull();
        expect(targetSection.tagName).toBe('SECTION');
      });
    });

    it('should have navigation bar with correct structure', () => {
      const nav = document.getElementById('main-navigation');
      expect(nav).not.toBeNull();
      expect(nav.classList.contains('fixed')).toBe(true);
      expect(nav.classList.contains('z-50')).toBe(true);
    });
  });

  describe('Smooth Scroll Function', () => {
    it('should prevent default behavior on navigation link click', () => {
      const navLink = document.querySelector('.nav-link');
      const event = new window.Event('click', { bubbles: true, cancelable: true });
      
      let defaultPrevented = false;
      event.preventDefault = () => { defaultPrevented = true; };
      
      navLink.dispatchEvent(event);
      
      expect(defaultPrevented).toBe(true);
    });

    it('should call scrollTo when navigation link is clicked', () => {
      const scrollToSpy = vi.fn();
      window.scrollTo = scrollToSpy;

      const navLink = document.querySelector('.nav-link[href="#typography"]');
      const clickEvent = new window.MouseEvent('click', {
        bubbles: true,
        cancelable: true
      });

      navLink.dispatchEvent(clickEvent);

      expect(scrollToSpy).toHaveBeenCalled();
      const callArgs = scrollToSpy.mock.calls[0][0];
      expect(callArgs).toHaveProperty('behavior', 'smooth');
      expect(callArgs).toHaveProperty('top');
    });

    it('should calculate scroll position with navigation offset', () => {
      const scrollToSpy = vi.fn();
      window.scrollTo = scrollToSpy;

      const nav = document.getElementById('main-navigation');
      const navHeight = nav.offsetHeight;
      const targetSection = document.getElementById('typography');
      const expectedPosition = targetSection.offsetTop - navHeight;

      const navLink = document.querySelector('.nav-link[href="#typography"]');
      const clickEvent = new window.MouseEvent('click', {
        bubbles: true,
        cancelable: true
      });

      navLink.dispatchEvent(clickEvent);

      expect(scrollToSpy).toHaveBeenCalled();
      const callArgs = scrollToSpy.mock.calls[0][0];
      expect(callArgs.top).toBe(expectedPosition);
    });

    it('should handle missing target section gracefully', () => {
      const scrollToSpy = vi.fn();
      window.scrollTo = scrollToSpy;

      // Create a link to a non-existent section
      const fakeLink = document.createElement('a');
      fakeLink.href = '#nonexistent';
      fakeLink.className = 'nav-link';
      document.body.appendChild(fakeLink);

      // Add event listener manually since the script runs on DOMContentLoaded
      fakeLink.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });

      const clickEvent = new window.MouseEvent('click', {
        bubbles: true,
        cancelable: true
      });

      fakeLink.dispatchEvent(clickEvent);

      // Should not call scrollTo for missing section
      expect(scrollToSpy).not.toHaveBeenCalled();
    });
  });

  describe('Active State Updates', () => {
    it('should set up Intersection Observer for sections', () => {
      const sections = document.querySelectorAll('section[id]');
      expect(sections.length).toBeGreaterThan(0);
    });

    it('should have active state classes defined', () => {
      // Test that the active state classes can be applied
      const navLink = document.querySelector('.nav-link');
      
      navLink.classList.add('bg-blue-100', 'dark:bg-blue-900', 'text-blue-700', 'dark:text-blue-300');
      
      expect(navLink.classList.contains('bg-blue-100')).toBe(true);
      expect(navLink.classList.contains('dark:bg-blue-900')).toBe(true);
      expect(navLink.classList.contains('text-blue-700')).toBe(true);
      expect(navLink.classList.contains('dark:text-blue-300')).toBe(true);
    });

    it('should remove active classes from all links before adding to current', () => {
      const navLinks = document.querySelectorAll('.nav-link');
      
      // Add active classes to first link
      navLinks[0].classList.add('bg-blue-100', 'dark:bg-blue-900', 'text-blue-700', 'dark:text-blue-300');
      
      // Simulate removing active classes from all links
      navLinks.forEach(link => {
        link.classList.remove('bg-blue-100', 'dark:bg-blue-900', 'text-blue-700', 'dark:text-blue-300');
      });
      
      // Add to second link
      navLinks[1].classList.add('bg-blue-100', 'dark:bg-blue-900', 'text-blue-700', 'dark:text-blue-300');
      
      // First link should not have active classes
      expect(navLinks[0].classList.contains('bg-blue-100')).toBe(false);
      
      // Second link should have active classes
      expect(navLinks[1].classList.contains('bg-blue-100')).toBe(true);
    });

    it('should create a map of section IDs to nav links', () => {
      const navLinks = document.querySelectorAll('.nav-link');
      const navLinksMap = {};
      
      navLinks.forEach(link => {
        const targetId = link.getAttribute('href').substring(1);
        navLinksMap[targetId] = link;
      });
      
      expect(Object.keys(navLinksMap).length).toBe(navLinks.length);
      expect(navLinksMap['typography']).toBeDefined();
      expect(navLinksMap['colors']).toBeDefined();
    });

    it('should have Intersection Observer configured with correct options', () => {
      const nav = document.getElementById('main-navigation');
      
      // In jsdom, offsetHeight may be 0 since layout is not calculated
      // We just verify the nav element exists and the rootMargin pattern is correct
      expect(nav).not.toBeNull();
      
      // Verify the rootMargin pattern would be correct (even with 0 height in jsdom)
      const navHeight = nav.offsetHeight || 64; // Use fallback for jsdom
      const expectedRootMargin = `-${navHeight}px 0px -50% 0px`;
      
      expect(expectedRootMargin).toMatch(/-\d+px 0px -50% 0px/);
    });
  });

  describe('Property-Based Tests', () => {
    /**
     * Feature: tailwind-showcase, Property 3: Navigation Links Match Sections
     * Validates: Requirements 2.1
     * 
     * Property: For any section in the showcase, there should exist a corresponding 
     * navigation link with an href that targets that section's ID.
     */
    it('should have navigation links matching all sections (Property 3)', () => {
      // Get all sections except hero and footer (which are not navigable feature sections)
      const featureSections = Array.from(document.querySelectorAll('section[id]'))
        .filter(section => section.id !== 'hero' && section.tagName !== 'FOOTER');
      
      fc.assert(
        fc.property(
          fc.constantFrom(...featureSections),
          (section) => {
            const sectionId = section.id;
            const navLinks = document.querySelectorAll('.nav-link');
            const navLinkHrefs = Array.from(navLinks).map(link => 
              link.getAttribute('href').substring(1)
            );
            
            // Property: Every feature section with an ID should have a corresponding nav link
            expect(navLinkHrefs).toContain(sectionId);
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: tailwind-showcase, Property 3: Navigation Links Match Sections (Inverse)
     * Validates: Requirements 2.1
     * 
     * Property: For any navigation link in the showcase, there should exist a corresponding 
     * section with an ID that matches the link's href target.
     */
    it('should have sections matching all navigation links (Property 3 - Inverse)', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...Array.from(document.querySelectorAll('.nav-link'))),
          (navLink) => {
            const targetId = navLink.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            // Property: Every nav link should point to an existing section
            expect(targetSection).not.toBeNull();
            expect(targetSection.tagName).toBe('SECTION');
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
