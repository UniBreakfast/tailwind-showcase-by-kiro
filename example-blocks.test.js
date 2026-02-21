/**
 * Property-Based Tests for Example Blocks
 * Feature: tailwind-showcase
 * 
 * These tests verify that all example blocks in the showcase
 * properly display their Tailwind classes using property-based testing.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Property 1: All Example Blocks Display Tailwind Classes', () => {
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

  it('**Property 1: All Example Blocks Display Tailwind Classes** - **Validates: Requirements 3.5, 16.1**', () => {
    // Get all example blocks from the document
    const exampleBlocks = Array.from(document.querySelectorAll('.example-block'));
    
    expect(exampleBlocks.length).toBeGreaterThan(0);

    // Property: For any example block, it should contain a class indicator
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: exampleBlocks.length - 1 }),
        (index) => {
          const exampleBlock = exampleBlocks[index];
          
          // Each example block should have a class indicator
          const classIndicator = exampleBlock.querySelector('.class-indicator');
          
          // Verify class indicator exists
          expect(classIndicator).not.toBeNull();
          
          // Verify class indicator has content
          const content = classIndicator.textContent.trim();
          expect(content.length).toBeGreaterThan(0);
          
          // Verify it contains code element or text that looks like classes
          const hasCodeElement = classIndicator.querySelector('code') !== null;
          const hasClassLikeContent = /class=|[a-z]+-[a-z0-9]+/.test(content);
          
          expect(hasCodeElement || hasClassLikeContent).toBe(true);
          
          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
