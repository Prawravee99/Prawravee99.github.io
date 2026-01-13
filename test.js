const { chromium } = require('playwright');
const path = require('path');

async function testWebsite() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    const errors = [];
    const warnings = [];

    // Listen for console messages
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(`Console Error: ${msg.text()}`);
        } else if (msg.type() === 'warning') {
            warnings.push(`Console Warning: ${msg.text()}`);
        } else {
            console.log(`Console ${msg.type()}: ${msg.text()}`);
        }
    });

    // Listen for page errors
    page.on('pageerror', error => {
        errors.push(`Page Error: ${error.message}`);
    });

    try {
        // Load the HTML file
        const htmlPath = path.join(__dirname, 'index.html');
        await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });

        console.log('Page loaded successfully!');

        // Test 1: Check if main sections exist
        const sections = ['#home', '#about', '#experience', '#education', '#skills', '#contact'];
        for (const section of sections) {
            const element = await page.$(section);
            if (element) {
                console.log(`✓ Section ${section} found`);
            } else {
                errors.push(`Missing section: ${section}`);
            }
        }

        // Test 2: Check navigation
        const navLinks = await page.$$('.nav-link');
        console.log(`✓ Found ${navLinks.length} navigation links`);

        // Test 3: Check hero section
        const heroTitle = await page.$('.hero-title');
        if (heroTitle) {
            const titleText = await heroTitle.textContent();
            console.log(`✓ Hero title found: "${titleText.trim().substring(0, 50)}..."`);
        }

        // Test 4: Check timeline items
        const timelineItems = await page.$$('.timeline-item');
        console.log(`✓ Found ${timelineItems.length} timeline items`);

        // Test 5: Check education cards
        const educationCards = await page.$$('.education-card');
        console.log(`✓ Found ${educationCards.length} education cards`);

        // Test 6: Check skills categories
        const skillsCategories = await page.$$('.skills-category');
        console.log(`✓ Found ${skillsCategories.length} skills categories`);

        // Test 7: Test mobile menu toggle (need mobile viewport first)
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        const navToggle = await page.$('.nav-toggle');
        if (navToggle) {
            await navToggle.click();
            await page.waitForTimeout(500);
            const menuVisible = await page.$('.nav-menu.active');
            console.log(`✓ Mobile menu toggle works: ${menuVisible ? 'Yes' : 'No'}`);
        }

        // Test 8: Check contact form
        const contactForm = await page.$('#contactForm');
        if (contactForm) {
            console.log('✓ Contact form found');
        }

        // Test 9: Check responsive design (viewport)
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.waitForTimeout(500);
        console.log('✓ Desktop viewport test completed');

        // Print results
        console.log('\n--- Test Results ---');
        if (errors.length === 0) {
            console.log('✓ All tests passed! No errors found.');
        } else {
            console.log(`✗ Found ${errors.length} error(s):`);
            errors.forEach((error, index) => {
                console.log(`  ${index + 1}. ${error}`);
            });
        }

        if (warnings.length > 0) {
            console.log(`\nWarnings (${warnings.length}):`);
            warnings.forEach((warning, index) => {
                console.log(`  ${index + 1}. ${warning}`);
            });
        }

    } catch (error) {
        console.error('Test failed:', error.message);
        errors.push(error.message);
    } finally {
        await browser.close();
    }

    // Exit with appropriate code
    process.exit(errors.length > 0 ? 1 : 0);
}

testWebsite();
