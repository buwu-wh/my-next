import {baseUrl} from "@l/api/config";

export const dynamic = 'force-dynamic'

export default async function First2(name:string) {
  const data = await fetch(`${baseUrl}/api/test?name=${name}`).then(res => {
        return res.json();
      })

  console.log(data,'dataFFF');
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        first-2{data.message}
      </main>
    </div>
  );
}