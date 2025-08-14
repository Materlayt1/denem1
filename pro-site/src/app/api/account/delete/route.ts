import { prisma } from '@/src/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { sendMail } from '@/src/lib/mailer'

const MODE = process.env.DELETE_MODE || 'delayed' // 'immediate' | 'delayed'

export async function POST(req: NextRequest) {
  // In real app, derive userId from session
  const { userId } = await req.json()
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  if (MODE === 'immediate') {
    // Hard delete: remove PII, unlink foreign keys
    await prisma.application.updateMany({ where: { applicantId: userId }, data: { applicantId: null } })
    await prisma.listing.updateMany({ where: { ownerId: userId }, data: { ownerId: null } })
    await prisma.user.delete({ where: { id: userId } })
  } else {
    // Soft delete + schedule purge by an external cron
    await prisma.user.update({ where: { id: userId }, data: { deletedAt: new Date() } })
  }

  await sendMail('user@example.com','Hesap Silme Talebi','<p>Talebiniz alınmıştır.</p>')
  return NextResponse.json({ ok: true })
}
