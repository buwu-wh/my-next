
import { Suspense } from 'react';
import Async from './Async';


// export const dynamic = 'force-dynamic'; 

export default async function First1({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ name: string }>;
}>) {
  const {name} = await searchParams;
  console.log(name,'name');
  return (
    <Suspense fallback={<div className=' bg-red-500 text-center p-6'>加载中。。。</div>}>
      <Async name={name} />
    </Suspense>
    
  );
}
