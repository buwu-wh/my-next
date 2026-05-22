export default async function FirstLayout({
  params,
  children,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}>) {

  const {slug} = await params;
  return (
   <div>
    <ul className={`*:inline-block *:m-6 text-center bg-blue-500 text-blue-950`}>
        <li >那你{slug}</li>
    </ul>
    {children}
   </div>
  );
}
