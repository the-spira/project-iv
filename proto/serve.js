// 原型静态服务器。零依赖，把 proto/ 作为根目录。
const ROOT = new URL('.', import.meta.url).pathname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

Bun.serve({
  port: 4321,
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    const file = Bun.file(ROOT + (path === '/' ? 'index.html' : path.replace(/^\//, '')));
    if (!(await file.exists())) return new Response('404 · 没有这个文件', { status: 404 });
    const ext = '.' + file.name.split('.').pop();
    return new Response(file, { headers: { 'content-type': TYPES[ext] || 'application/octet-stream' } });
  },
});
console.log('proto → http://localhost:4321');
