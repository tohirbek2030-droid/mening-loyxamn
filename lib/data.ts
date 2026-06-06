import { COLORS } from './theme'

export const teamsData = [
  { name: 'a', value: 1,  color: COLORS.yellow,  label: 'Marketing' },
  { name: 'b', value: 5,  color: COLORS.orange,  label: 'HR' },
  { name: 'c', value: 3,  color: COLORS.cyan,    label: 'Developers' },
  { name: 'd', value: 10, color: COLORS.primary,  label: 'Design' },
]

export const employeesData = {
  inactive: 254,
  active: 3000,
  total: 3254,
}

export const deliveriesData = [
  { month: 'Oct 2021', achieved: 6,   target: 4   },
  { month: 'Nov 2021', achieved: 5.5, target: 5   },
  { month: 'Dec 2021', achieved: 8,   target: 6   },
  { month: 'Jan 2022', achieved: 7,   target: 5   },
  { month: 'Feb 2022', achieved: 6.5, target: 4.5 },
  { month: 'Mar 2022', achieved: 6,   target: 4   },
]

export const statsData = [
  {
    key: 'top10',
    value: 'Top 10',
    label: 'Position In Dribbble',
    sub: '20% increase from last week',
    bg: '#FFF3E0',
    bgDark: '#2A200E',
    valueColor: COLORS.orange,
  },
  {
    key: 'onboard',
    value: '26',
    label: 'New Employees Onboarded',
    sub: '15% increase from last month',
    bg: '#EDE7F6',
    bgDark: '#1E1830',
    valueColor: COLORS.primary,
  },
  {
    key: 'clients',
    value: '500',
    label: 'New Clients Approached',
    sub: '5% increase from last week',
    bg: '#E1F5FE',
    bgDark: '#0E1E2A',
    valueColor: '#0288D1',
  },
]

export const notificationsData = [
  { id: 1, img: 'https://i.pravatar.cc/40?img=1',  text: 'Ellie joined team developers', time: '04 April, 2021 | 04:00 PM' },
  { id: 2, img: 'https://i.pravatar.cc/40?img=5',  text: 'Jenny joined team HR',          time: '04 April, 2021 | 04:00 PM' },
  { id: 3, img: 'https://i.pravatar.cc/40?img=8',  text: 'Adam got employee of the month', time: '03 April, 2021 | 02:00 PM' },
  { id: 4, img: 'https://i.pravatar.cc/40?img=14', text: 'Robert joined team design',     time: '02 April, 2021 | 02:00 PM' },
  { id: 5, img: 'https://i.pravatar.cc/40?img=20', text: 'Jack joined team design',       time: '01 April, 2021 | 03:00 PM' },
]

// Re-export new data
export { teams, getTeamBySlug, getAllTeamSlugs } from './data/teams'
