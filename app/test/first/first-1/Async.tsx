import {elseBaseUrl} from "@l/api/config";
interface DataType{
  id: number,
  title: string,
  content: string,
}

function  getData(name: string) {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(`${elseBaseUrl}/mocks/next.json?name=${name}`).then(res => {
        resolve(res.json())
      })
    }, 1000)
  })
}

export default async function Async({
  name,
}: Readonly<{
  name:string;
}>) {
  const {data} = await getData(name) as {data: DataType[]};
  return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          first-1{data[0]?.content}
        </main>
      </div>
    
  );
}