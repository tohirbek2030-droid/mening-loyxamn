// pages/api/teams/index.js
// TASK 3: Barcha teamlarni qaytaruvchi API endpoint
// GET /api/teams → { teams: [...] }

import { teams } from '@/lib/data/teams'

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  return res.status(200).json({ teams })
}
