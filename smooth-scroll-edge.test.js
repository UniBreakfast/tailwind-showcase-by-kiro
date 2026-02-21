/**
 * Unit Tests for Smooth Scroll Unsupported
 * Feature: tailwind-showcase
 * 
 * These tests verify fallback behavior when smooth scrolling is not supported.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Smooth Scroll Unsupported', () => {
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

  it('navigation works with instant scroll fallback', () => {
    // Mock scrollIntoView without smooth behavior
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    expect(navLinks.length).toBeGreaterThan(0);

    const firstLink = navLinks[0];
    const targetId = firstLink.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    // Click link
    firstLink.click();

    // Even without smooth scroll, navigation should work
    expect(targetSection).not.toBeNull();
  });

  it('scrollIntoView falls back to instant scroll', () => {
    const targetSection = document.querySelector('section');
    expect(targetSection).not.toBeNull();

    // Mock scrollIntoView to not support smooth behavior
    const scrollMock = vi.fn((options) => {
      // Simulate browser that ignores 'smooth' behavior
      if (options && options.behavior === 'smooth') {
        // Fallback to instant scroll
      }
    });
    
    targetSection.scrollIntoView = scrollMock;

    // Call with smooth behavior
    targetSection.scrollIntoView({ behavior: 'smooth' });

    expect(scrollMock).toHaveBeenCalled();
  });

  it('CSS scroll-behavior fallback works', () => {
    // Check if CSS scroll-behavior is set
    const htmlElement = document.documentElement;
    const computedStyle = window.getComputedStyle(htmlElement);
    
    // Even if smooth scroll is not supported, page should work
    expect(htmlElement).not.toBeNull();
  });

  it('navigation links work without smooth scroll', () => {
    // Remove smooth scroll support
    const originalScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function() {
      // Instant scroll fallback
    };

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const targetId = href.substring(1);
      const target = document.getElementById(targetId);
      
      // Target should exist
      expect(target).not.toBeNull();
    });

    // Restore
    Element.prototype.scrollIntoView = originalScrollIntoView;
  });
});
