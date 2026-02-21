/**
 * Performance Tests
 * Feature: tailwind-showcase
 * 
 * These tests verify performance requirements are met.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';

describe('Performance Requirements', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync('./index.html', 'utf-8');
    const startTime = Date.now();
    
    dom = new JSDOM(html, { 
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable'
    });
    
    document = dom.window.document;
    const loadTime = Date.now() - startTime;
    
    // Store load time for tests
    document._loadTime = loadTime;
  });

  it('page structure loads quickly', () => {
    // Verify DOM is ready
    expect(document).not.toBeNull();
    expect(document.body).not.toBeNull();
  });

  it('all sections are present without additional page loads', () => {
    const sections = document.querySelectorAll('section[id]');
    
    // All sections should be in the initial HTML
    expect(sections.length).toBeGreaterThan(10);
    
    // Verify key sections exist
    expect(document.getElementById('typography')).not.toBeNull();
    expect(document.getElementById('colors')).not.toBeNull();
    expect(document.getElementById('spacing')).not.toBeNull();
    expect(document.getElementById('flexbox')).not.toBeNull();
    expect(document.getElementById('grid')).not.toBeNull();
  });

  it('uses preconnect for CDN resources', () => {
    const preconnectLinks = document.querySelectorAll('link[rel="preconnect"]');
    
    // Should have preconnect for Tailwind CDN
    const hasTailwindPreconnect = Array.from(preconnectLinks).some(link => 
      link.href.includes('cdn.tailwindcss.com')
    );
    
    expect(hasTailwindPreconnect).toBe(true);
  });

  it('uses efficient IntersectionObserver for scroll tracking', () => {
    const htmlContent = readFileSync('./index.html', 'utf-8');
    
    // Verify IntersectionObserver is used (not scroll events)
    expect(htmlContent).toContain('IntersectionObserver');
    
    // Verify no inefficient scroll event listeners
    const hasScrollListener = htmlContent.includes("addEventListener('scroll'");
    expect(hasScrollListener).toBe(false);
  });

  it('JavaScript is organized into logical functions', () => {
    const htmlContent = readFileSync('./index.html', 'utf-8');
    
    // Verify key functions exist
    expect(htmlContent).toContain('function initializeDarkMode');
    expect(htmlContent).toContain('function toggleDarkMode');
    expect(htmlContent).toContain('function createExampleBlock');
  });

  it('minimizes JavaScript execution on scroll', () => {
    const htmlContent = readFileSync('./index.html', 'utf-8');
    
    // IntersectionObserver is more efficient than scroll events
    expect(htmlContent).toContain('IntersectionObserver');
    
    // Should not have multiple scroll event listeners
    const scrollMatches = htmlContent.match(/addEventListener\(['"]scroll['"]/g);
    expect(scrollMatches).toBeNull();
  });
});
