import Link from 'next/link'
import {elseBaseUrl} from "@l/api/config";
interface DataType{
  id: number,
  name: string,
}
export default async function Menu() {
  const {data} = await fetch(`${elseBaseUrl}/mocks/next.json`).then(r => r.json());
  return (
    <nav className="m-6">
          <Link href="/" className="m-6">首页</Link>
          <Link href="/test/client" className="m-6">client</Link>
          <Link href="/gallery" className="m-6">照片画廊</Link>
          <Link href="/test/first/?name=first" className="m-6">第一页</Link>
          <Link href="/test/first/first-1?name=first-1" className="m-6">第一一页</Link>
          <Link href="/test/first/first-2?name=first-2" className="m-6">第一二页</Link>
          {data.map((item:DataType) => {
            return <Link key={item.id} href={`/test/first/${item.id}`} className="m-6">{item.name}</Link>;
          })}
      {/* 2. 动态路由链接 */}

      {/* <Link href={`/blog/${post.slug}`}>文章标题</Link> */}
    </nav>
  );
}