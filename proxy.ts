import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
interface HeadType {
  [key: string]: string;
}

// 导出 proxy 函数（可以是默认导出或命名导出）
export function proxy(request: NextRequest) {
  // 重定向到首页 
  const url = new URL(request.url)
  console.log(url.protocol)    // 'https:'
console.log(url.username)    // 'john'
console.log(url.password)    // 'secret123'
console.log(url.hostname)    // 'example.com'
console.log(url.port)        // '8080'
console.log(url.host)        // 'example.com:8080'
console.log(url.pathname)    // '/path/to/page'
console.log(url.search)      // '?name=John&age=25'
console.log(url.hash)        // '#section'
console.log(url.origin)      // 'https://example.com:8080'
console.log(url.href)  
console.log(url.searchParams.get('name'),'111111') // 'John'
//   if(!/^https/.test(request.url)){
//     return NextResponse.redirect(request.url.replace(/^http/, 'https'),302)
//   }
//   return NextResponse.redirect(new URL('/home', request.url))
const response = NextResponse.next();
  
  // 安全头配置
  const securityHeaders:HeadType = {
    'X-Frame-Options': 'DENY',                           // 防止点击劫持
    'X-Content-Type-Options': 'nosniff',                 // 防止 MIME 类型嗅探
    'X-XSS-Protection': '1; mode=block',                 // XSS 防护
    'Referrer-Policy': 'strict-origin-when-cross-origin', // 引用策略
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', // 功能权限
    'Cross-Origin-Embedder-Policy': 'require-corp',      // COEP
    'Cross-Origin-Opener-Policy': 'same-origin',         // COOP
    'Cross-Origin-Resource-Policy': 'same-origin',       // CORP
  };
  
  // 生产环境添加 HSTS
  if (process.env.NODE_ENV === 'production') {
    securityHeaders['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }
  
  // 应用安全头
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  return response;
}

// 配置匹配路径
// export const config = {
//   matcher: '/test/:path*',
// }