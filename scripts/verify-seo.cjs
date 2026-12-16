const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function main() {
    JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));

    for (const file of ['robots.txt', 'llms.txt', 'sitemap.xml']) {
        if (!fs.existsSync(path.join(ROOT, file))) {
            throw new Error(`Missing required file: ${file}`);
        }
    }

    const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
    if (!sitemap.includes('<urlset') || sitemap.includes('/admin')) {
        throw new Error('Invalid sitemap.xml');
    }

    const pages = [
        'index.html',
        'tu-do-be.html',
        'do-be-1-2-tuoi.html',
        'do-be-3-4-tuoi.html',
        'do-be-5-6-tuoi.html',
        ...fs.readdirSync(path.join(ROOT, 'cam-nang')).filter(f => f.endsWith('.html')).map(f => path.join('cam-nang', f)),
        ...fs.readdirSync(path.join(ROOT, 'san-pham')).filter(f => f.endsWith('.html')).map(f => path.join('san-pham', f))
    ];

    for (const relPath of pages) {
        const html = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
        if (!/<link\s+rel="canonical"/i.test(html)) {
            throw new Error(`Missing canonical tag in ${relPath}`);
        }
        if (!/<h1[\s>]/i.test(html)) {
            throw new Error(`Missing H1 tag in ${relPath}`);
        }
        const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
        let nonEmptySchemas = 0;
        for (const match of ldMatches) {
            const raw = match[1].trim();
            if (!raw) continue;
            JSON.parse(raw);
            nonEmptySchemas++;
        }
        if (nonEmptySchemas === 0) {
            throw new Error(`Missing non-empty JSON-LD Schema in ${relPath}`);
        }
    }

    console.log(`SEO integrity check passed for ${pages.length} pages.`);
}

main();
