/**
 * Property-Based Tests for Semantic HTML Usage
 * Feature: tailwind-showcase
 * 
 * These tests verify that the page uses semantic HTML5 elements appropriately.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Property 12: Semantic HTML Usage', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync('./index.html', 'utf-8');
    dom = new JSDOM(html, { 
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable'
    });
    document = dom.window.document;
  });

  it('**Property 12: Semantic HTML Usage** - **Validates: Requirements 19.1**', () => {
    // Define semantic elements that should be used
    const semanticElements = ['nav', 'section', 'article', 'header', 'footer', 'main'];
    
    // Property: For any major structural element type, it should exist in the document
    fc.assert(
      fc.property(
        fc.constantFrom(...semanticElements),
        (elementType) => {
          const elements = document.querySelectorAll(elementType);
          
          // At least one semantic element of this type should exist
          // (except article which is optional)
          if (elementType === 'article') {
            // Article is optional, just verify it's semantic if present
            return true;
          }
          
          expect(elements.length).toBeGreaterThan(0);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  it('Navigation uses semantic nav element', () => {
    const nav = document.querySelector('nav');
    expect(nav).not.toBeNull();
  });

  it('Content sections use semantic section elements', () => {
    const sections = document.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
  });

  it('Page has semantic header or footer', () => {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    
    // At least one should exist
    expect(header !== null || footer !== null).toBe(true);
  });
});
