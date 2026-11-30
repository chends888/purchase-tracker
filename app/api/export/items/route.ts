import ExcelJS from 'exceljs'
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/items'
import type { ItemRow } from '@/lib/types'

export const dynamic = 'force-dynamic'

const COLUMNS = [
  { header: 'Name', key: 'name', width: 28 },
  { header: 'Store', key: 'store', width: 12 },
  { header: 'Price', key: 'price', width: 12 },
  { header: 'Status', key: 'status', width: 12 },
  { header: 'Category', key: 'category', width: 16 },
  { header: 'Notes', key: 'notes', width: 32 },
  { header: 'URL', key: 'url', width: 36 },
  { header: 'Shipped To', key: 'shipped_to', width: 16 },
  { header: 'Shipping Cost', key: 'shipping_cost', width: 14 },
  { header: 'Handling Fee', key: 'handling_fee', width: 14 },
  { header: 'Created At', key: 'created_at', width: 22 },
  { header: 'Updated At', key: 'updated_at', width: 22 },
] as const

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured.' },
      { status: 503 },
    )
  }

  const supabase = await createClient()
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('items')
    .select(
      'name, store, price, status, category, notes, url, shipped_to, shipping_cost, handling_fee, created_at, updated_at',
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const rows = (data ?? []) as Pick<
    ItemRow,
    | 'name'
    | 'store'
    | 'price'
    | 'status'
    | 'category'
    | 'notes'
    | 'url'
    | 'shipped_to'
    | 'shipping_cost'
    | 'handling_fee'
    | 'created_at'
    | 'updated_at'
  >[]

  if (rows.length === 0) {
    return NextResponse.json(
      { error: 'No items to export. Add an item first.' },
      { status: 400 },
    )
  }

  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'Purchase tracker'
  workbook.created = new Date()

  const sheet = workbook.addWorksheet('Items')
  sheet.columns = COLUMNS.map((c) => ({ ...c }))

  const headerRow = sheet.getRow(1)
  headerRow.font = { bold: true }
  headerRow.alignment = { vertical: 'middle' }

  for (const row of rows) {
    sheet.addRow({
      name: row.name,
      store: row.store,
      price: row.price ?? '',
      status: row.status,
      category: row.category ?? '',
      notes: row.notes ?? '',
      url: row.url ?? '',
      shipped_to: row.shipped_to ?? '',
      shipping_cost: row.shipping_cost ?? '',
      handling_fee: row.handling_fee ?? '',
      created_at: row.created_at,
      updated_at: row.updated_at,
    })
  }

  const buffer = await workbook.xlsx.writeBuffer()
  const stamp = new Date().toISOString().slice(0, 10)
  const filename = `purchase-tracker-items-${stamp}.xlsx`

  return new NextResponse(Buffer.from(buffer), {
    status: 200,
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  })
}
