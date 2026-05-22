import {elseBaseUrl} from "@l/api/config";
interface DataType{
  id: number,
  title: string,
  content: string,
}

// export const revalidate = 60;
// export const dynamic = 'force-dynamic'; 

// export async function generateStaticParams() {
//   // 获取所有文章 slug
//   const {data} = await fetch('http://localhost:5173/mocks/next.json').then(r => r.json());
  
//   // 返回每个需要生成的路径参数
//   return data.map((post:DataType) => ({
//     slug: String(post.id),
//   }));
//   // 结果: [{ slug: 'hello-world' }, { slug: 'nextjs-guide' }, ...]
// }
function  getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(`${elseBaseUrl}/mocks/next.json`).then(res => {
        resolve(res.json())
      })
    }, 1000)
  })
}
export default async  function Detail({ 
  params,        // 动态路由参数对象
}: {
  params: Promise<{ slug: string }>;
}) {
    const {slug} = await params;
    const {data} = await getData() as {data:DataType[]};
    let content = '';
    data.some((item:DataType)=>{
      let hasDetail = false;
      if(String(item.id)  === String(slug)) {
        content = item.content;
        hasDetail = true;
      }
      return hasDetail;
    })
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {process.env.NEXT_PUBLIC_APP_NAME}|{content}|{process.env.NODE_ENV}
      </main>
    </div>
  );
}