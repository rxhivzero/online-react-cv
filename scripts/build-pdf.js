// 以 headless Chrome 把建置好的 docs/ 頁面輸出成 PDF（中、英各一份），供「下載」按鈕直接下載。
// 用法：npm run pdf（npm run build 會自動執行）。可用 CHROME_PATH 指定 Chrome 路徑。
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const DOCS = path.resolve(__dirname, '..', 'docs');
const LANGS = ['zh-TW', 'en'];
const PDF_NAME = (lang) => `Kai_Shih_Resume_${lang}.pdf`;

const CHROME_CANDIDATES = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
].filter(Boolean);

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
};

const chrome = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chrome) {
    console.error('找不到 Chrome，請以 CHROME_PATH 指定路徑');
    process.exit(1);
}

const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    let file = path.join(DOCS, urlPath === '/' ? 'index.html' : urlPath);
    if (!file.startsWith(DOCS) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        file = path.join(DOCS, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
});

const run = (args) =>
    new Promise((resolve, reject) => {
        execFile(chrome, args, { timeout: 60000 }, (err) => (err ? reject(err) : resolve()));
    });

server.listen(0, '127.0.0.1', async () => {
    const { port } = server.address();
    try {
        for (const lang of LANGS) {
            const out = path.join(DOCS, PDF_NAME(lang));
            await run([
                    '--headless=new',
                    '--disable-gpu',
                    '--no-first-run',
                    '--no-default-browser-check',
                    '--no-pdf-header-footer',
                    '--virtual-time-budget=10000',
                    `--print-to-pdf=${out}`,
                    `http://127.0.0.1:${port}/?hl=${lang}`,
            ]);
            console.log(`PDF: ${path.relative(process.cwd(), out)}`);
        }
    } catch (err) {
        console.error('PDF 產生失敗：', err.message);
        process.exitCode = 1;
    } finally {
        server.close();
    }
});
