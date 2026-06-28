import { NextRequest, NextResponse } from 'next/server'
export async function POST(req: NextRequest) {
  const fd = await req.formData()
  const res = await fetch('http://localhost:3001/upload', { method: 'POST', body: fd })
  return NextResponse.json(await res.json())
}
