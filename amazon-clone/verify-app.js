const http = require('http');

function request(url, options = {}) {
    return new Promise((resolve, reject) => {
        const parsedUrl = new URL(url);
        const reqOptions = {
            hostname: parsedUrl.hostname,
            port: parsedUrl.port,
            path: parsedUrl.pathname + parsedUrl.search,
            method: options.method || 'GET',
            headers: options.headers || {}
        };

        const req = http.request(reqOptions, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
        });

        req.on('error', reject);

        if (options.body) {
            req.write(options.body);
        }
        req.end();
    });
}

(async () => {
    try {
        console.log('1. Verifying Backend (Products API)...');
        const productsRes = await request('http://localhost:8080/api/products');
        if (productsRes.statusCode !== 200) throw new Error(`Backend products API failed: ${productsRes.statusCode}`);
        const products = JSON.parse(productsRes.body);
        if (!products || products.length === 0) throw new Error('No products returned from backend');
        console.log(`   PASS: Fetched ${products.length} products`);

        console.log('2. Verifying Frontend (Server)...');
        const frontendRes = await request('http://localhost:4200');
        if (frontendRes.statusCode !== 200) throw new Error(`Frontend server failed: ${frontendRes.statusCode}`);
        if (!frontendRes.body.includes('app-root')) throw new Error('Frontend did not return expected HTML with app-root');
        console.log('   PASS: Frontend is serving HTML');

        console.log('3. Verifying Cart Flow...');

        // Add to Cart
        console.log('   Action: Adding product to cart...');
        const addRes = await request('http://localhost:8080/api/cart/1/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId: products[0].id, quantity: 1 })
        });
        if (addRes.statusCode !== 200) throw new Error(`Add to cart failed: ${addRes.statusCode}`);
        console.log('   PASS: Added item to cart');

        // Get Cart
        console.log('   Action: Fetching cart...');
        const cartRes = await request('http://localhost:8080/api/cart/1');
        if (cartRes.statusCode !== 200) throw new Error(`Get cart failed: ${cartRes.statusCode}`);
        const cart = JSON.parse(cartRes.body);
        if (cart.length === 0) throw new Error('Cart is empty after adding item');
        const item = cart.find(i => i.product.id === products[0].id);
        if (!item) throw new Error('Added product not found in cart');
        console.log(`   PASS: Cart contains "${item.product.name}" (Qty: ${item.quantity})`);

        console.log('---------------------------------------------------');
        console.log('✅ ALL AUTOMATED CHECKS PASSED');
        console.log('---------------------------------------------------');
    } catch (err) {
        console.error('❌ VERIFICATION FAILED:', err.message);
        process.exit(1);
    }
})();
