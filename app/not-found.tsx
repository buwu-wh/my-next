// app/not-found.tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="text-center">
        {/* 404 大标题 */}
        <p className="text-6xl font-semibold text-indigo-600">404</p>
        
        {/* 主提示信息 */}
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          页面未找到
        </h1>
        
        {/* 说明文字 */}
        <p className="mt-6 text-base leading-7 text-gray-600">
          抱歉，您访问的页面不存在或已被移动。
        </p>
        
        {/* 操作按钮 */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/"
            className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            返回首页
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-gray-900"
          >
            联系我们 <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  )
}