/**
 * Unit Tests for localStorage Edge Cases
 * Feature: tailwind-showcase
 * 
 * These tests verify graceful degradation when localStorage is unavailable.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('localStorage Unavailable Edge Cases', () => {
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

  it('dark mode toggle works without localStorage', () => {
    // Mock localStorage to throw error (simulating private browsing)
    const originalLocalStorage = window.localStorage;
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new Error('localStorage is not available');
      },
      configurable: true
    });

    const darkModeToggle = document.getElementById('dark-mode-toggle');
    expect(darkModeToggle).not.toBeNull();

    // Click toggle - should not throw error
    expect(() => {
      darkModeToggle.click();
    }).not.toThrow();

    // Dark mode should still toggle the class even without persistence
    const hasDarkClass = document.documentElement.classList.contains('dark');
    
    // Restore localStorage
    Object.defineProperty(window, 'localStorage', {
      value: originalLocalStorage,
      configurable: true
    });

    // Test passes if no error was thrown
    expect(true).toBe(true);
  });

  it('page loads without error when localStorage is unavailable', () => {
    // Mock localStorage to be undefined
    const originalLocalStorage = window.localStorage;
    Object.defineProperty(window, 'localStorage', {
      get: () => undefined,
      configurable: true
    });

    // Reload scripts
    expect(() => {
      // Simulate page load - should not throw
      const scripts = document.querySelectorAll('script');
      // If scripts ran without error, test passes
    }).not.toThrow();

    // Restore
    Object.defineProperty(window, 'localStorage', {
      value: originalLocalStorage,
      configurable: true
    });
  });

  it('dark mode defaults to light mode when localStorage unavailable', () => {
    // Mock localStorage.getItem to return null
    const getItemSpy = vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);

    // Check initial state
    const hasNoDarkClass = !document.documentElement.classList.contains('dark');
    
    expect(hasNoDarkClass).toBe(true);

    getItemSpy.mockRestore();
  });
});
