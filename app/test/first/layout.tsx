// import { useSearchParams,usePathname } from 'next/navigation';
// import {useEffect,useState} from 'react';
import {elseBaseUrl} from "@l/api/config";
interface DataType {
  id: number;
  name: string;
}
export default async function FirstLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // const searchParams = useSearchParams();
  // const name = searchParams.get('name');
  // console.log(usePathname (),'useRouter ')
  const {data} = await fetch(`${elseBaseUrl}/mocks/next.json`).then(r => r.json());
  return (
   <div>
    <ul className={`*:inline-block *:m-6 text-center bg-blue-500 text-blue-950`}>
        {/* <li className={name==='first'?'text-white':''}>首页</li> */}
        {data.map((item:DataType) => { return <li key={item.id}>{item.name}</li>})}
    </ul>
    {children}
   </div>
  );
}
