// pages/api/index.js
// Dashboard uchun asosiy API endpoint
// TeamsStrength va ProjectDeliveries komponentlari uchun kerakli ma'lumotlarni
// bitta object ichida qaytaradi

const COLORS = {
  primary: '#6C63FF',
  orange:  '#FF7043',
  yellow:  '#FFC107',
  cyan:    '#26C6DA',
}

const teamsStrength = [
  { name: 'a', value: 1,  color: COLORS.yellow, label: 'Marketing'  },
  { name: 'b', value: 5,  color: COLORS.orange, label: 'HR'         },
  { name: 'c', value: 3,  color: COLORS.cyan,   label: 'Developers' },
  { name: 'd', value: 10, color: COLORS.primary, label: 'Design'    },
]

const projectDeliveries = [
  { month: 'Oct 2021', achieved: 6,   target: 4   },
  { month: 'Nov 2021', achieved: 5.5, target: 5   },
  { month: 'Dec 2021', achieved: 8,   target: 6   },
  { month: 'Jan 2022', achieved: 7,   target: 5   },
  { month: 'Feb 2022', achieved: 6.5, target: 4.5 },
  { month: 'Mar 2022', achieved: 6,   target: 4   },
]

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  // TeamsStrength va ProjectDeliveries uchun kerakli ma'lumotlar
  // bitta object ichida qaytariladi
  return res.status(200).json({
    teamsStrength,
    projectDeliveries,
  })
}
