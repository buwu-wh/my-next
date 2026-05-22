import type { NextRequest, NextResponse } from 'next/server';
export async function GET(
  request: NextRequest
) {
  console.log(request.nextUrl,"request.nextUrl");
  const { searchParams } = request.nextUrl;
  const  name  = searchParams.get("name");
  return Response.json({ message: "你好呀，api先生", name });
}