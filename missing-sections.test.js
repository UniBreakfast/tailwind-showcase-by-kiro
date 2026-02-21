/**
 * Unit Tests for Missing Section Targets
 * Feature: tailwind-showcase
 * 
 * These tests verify error handling when navigation targets don't exist.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Missing Section Targets', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    const html = readFileSync('./index.html', 'utf-8');
    dom = new JSDOM(html, { 
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable'
    });
    document = dom.window.document;
    window = dom.window;
  });

  it('all navigation links have corresponding section targets', () => {
    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      
      expect(targetSection).not.toBeNull();
    });
  });

  it('clicking link with invalid target does not crash', () => {
    // Create a fake navigation link with invalid target
    const fakeLink = document.createElement('a');
    fakeLink.href = '#nonexistent-section';
    document.body.appendChild(fakeLink);

    // Click should not throw error
    expect(() => {
      fakeLink.click();
    }).not.toThrow();

    // Clean up
    document.body.removeChild(fakeLink);
  });

  it('navigation handles empty href gracefully', () => {
    const emptyLink = document.createElement('a');
    emptyLink.href = '#';
    document.body.appendChild(emptyLink);

    expect(() => {
      emptyLink.click();
    }).not.toThrow();

    document.body.removeChild(emptyLink);
  });

  it('all sections have valid IDs', () => {
    const sections = Array.from(document.querySelectorAll('section'));
    
    sections.forEach(section => {
      const id = section.id;
      
      // ID should exist and be non-empty
      expect(id).toBeTruthy();
      expect(id.length).toBeGreaterThan(0);
      
      // ID should be valid (no spaces, special chars)
      expect(id).toMatch(/^[a-zA-Z][\w-]*$/);
    });
  });
});
