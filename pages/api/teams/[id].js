// pages/api/teams/[id].js
// TASK 5: Slug bo'yicha bitta teamni qaytaruvchi API endpoint
// GET /api/teams/marketing → { team: {...} }
// GET /api/teams/hr        → { team: {...} }

import { teams } from '@/lib/data/teams'

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  // URL dagi [id] parametrini olamiz
  // Misol: /api/teams/marketing → req.query.id = "marketing"
  const { id } = req.query

  // teams massividan slug orqali qidiramiz
  const team = teams.find((t) => t.slug === id)

  // Team topilmasa 404 qaytaramiz
  if (!team) {
    return res.status(404).json({
      message: `"${id}" nomli team topilmadi`,
    })
  }

  // Team topilsa to'liq ma'lumotlar (a'zolar bilan birga) qaytariladi
  return res.status(200).json({ team })
}
