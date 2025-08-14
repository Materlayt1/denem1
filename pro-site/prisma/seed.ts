import { PrismaClient } from '@prisma/client'
import argon2 from 'argon2'
const prisma = new PrismaClient()

async function main() {
  const adminPass = await argon2.hash('Admin!123')
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.test' },
    update: {},
    create: { email: 'admin@demo.test', role: 'ADMIN', passwordHash: adminPass, name: 'Demo Admin' },
  })

  const userPass = await argon2.hash('User!123')
  const user = await prisma.user.upsert({
    where: { email: 'user@demo.test' },
    update: {},
    create: { email: 'user@demo.test', role: 'USER', passwordHash: userPass, name: 'Demo User', phone: '+905551112233' },
  })

  const l1 = await prisma.listing.create({
    data: {
      title: 'Üretim Operatörü',
      slug: 'uretim-operatoru',
      description: 'Hat operasyonunda görev alacak. Vardiyalı.',
      category: 'Üretim',
      city: 'İzmir',
      salaryMin: 25000,
      salaryMax: 35000,
      ownerId: admin.id,
      owner_contact_email: 'ilan@demo.test',
      owner_contact_phone: '+905550000000',
      status: 'PUBLISHED'
    }
  })

  await prisma.application.create({
    data: {
      listingId: l1.id,
      applicantId: user.id,
      message: 'İlgileniyorum, CV ektedir.',
      cvUrl: 'https://example.com/cv.pdf'
    }
  })

  console.log('Seed tamamlandı.')
}

main().finally(async () => { await prisma.$disconnect() })
