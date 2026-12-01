// 原型静态服务器。零依赖，只监听回环地址，仅服务 proto/ 下的文件。
const ROOT = new URL('.', import.meta.url).pathname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

Bun.serve({
  hostname: '127.0.0.1',
  port: 4321,
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes('..')) return new Response('404 · 没有这个文件', { status: 404 });
    const file = Bun.file(ROOT + (path === '/' ? 'index.html' : path.replace(/^\//, '')));
    if (!(await file.exists())) return new Response('404 · 没有这个文件', { status: 404 });
    const ext = '.' + file.name.split('.').pop();
    return new Response(file, { headers: { 'content-type': TYPES[ext] || 'application/octet-stream' } });
  },
});
console.log('proto → http://127.0.0.1:4321');
