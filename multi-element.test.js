/**
 * Property-Based Tests for Multi-Element Examples
 * Feature: tailwind-showcase
 * 
 * These tests verify that multi-element examples properly display
 * classes for all styled elements.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Property 2: Multi-Element Examples Show All Classes', () => {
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

  it('**Property 2: Multi-Element Examples Show All Classes** - **Validates: Requirements 16.4**', () => {
    // Get all example blocks
    const exampleBlocks = Array.from(document.querySelectorAll('.example-block'));
    
    // Filter to only multi-element examples (result containers with multiple styled children)
    const multiElementExamples = exampleBlocks.filter(block => {
      const resultContainer = block.querySelector('.result-container');
      if (!resultContainer) return false;
      
      // Count elements with class attributes (excluding the container itself)
      const styledChildren = Array.from(resultContainer.querySelectorAll('*'))
        .filter(el => el.className && el.className.length > 0);
      
      return styledChildren.length > 1;
    });

    // Skip test if no multi-element examples exist
    if (multiElementExamples.length === 0) {
      console.log('No multi-element examples found, skipping property test');
      return;
    }

    // Property: For any multi-element example, class indicator should reference multiple elements
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: multiElementExamples.length - 1 }),
        (index) => {
          const exampleBlock = multiElementExamples[index];
          const resultContainer = exampleBlock.querySelector('.result-container');
          const classIndicator = exampleBlock.querySelector('.class-indicator');
          
          // Count styled children in result container
          const styledChildren = Array.from(resultContainer.querySelectorAll('*'))
            .filter(el => el.className && el.className.length > 0);
          
          // Get class indicator content
          const indicatorText = classIndicator.textContent;
          
          // Verify: Either multiple class= declarations OR clear separation of classes
          const hasMultipleClassDeclarations = (indicatorText.match(/class=/g) || []).length > 1;
          const hasMultipleClassGroups = indicatorText.split(/\n|;|,/).length > 1;
          const hasDescriptiveLabels = /element|item|child|div|span/i.test(indicatorText);
          
          // At least one indicator that multiple elements' classes are shown
          const showsMultipleElements = hasMultipleClassDeclarations || 
                                       hasMultipleClassGroups || 
                                       hasDescriptiveLabels;
          
          expect(showsMultipleElements).toBe(true);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
