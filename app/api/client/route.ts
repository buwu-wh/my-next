import { NextRequest, NextResponse } from 'next/server';
import {elseBaseUrl} from "@l/api/config";
export async function GET(
  request: NextRequest
) {
  const {data} = await fetch(`${elseBaseUrl}/mocks/userInfo.json`).then(res => {
        return res.json();
  })
  console.log(data,"data");
  const { searchParams } = request.nextUrl;
  const  name  = searchParams.get("name");
  return NextResponse.json([{id:1, name: data.name,email:data.email }], { status: 200, statusText: "OK" });
  // return Response.json([
  //   { message: "你好呀，api先生", name,id:1,email:"123@qq.com",cookie:request.cookies.get('__next_hmr_refresh_hash__')?.value }
  // ]);
}