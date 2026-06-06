export type Member = {
  id: number
  name: string
  role: string
  email: string
  status: 'Active' | 'Inactive'
  img: string
  joinedAt: string
}

export type Team = {
  slug: string
  name: string
  lead: string
  leadImg: string
  color: string
  growth: string
  description: string
  members: Member[]
}

export const teams: Team[] = [
  {
    slug: 'marketing',
    name: 'Marketing',
    lead: 'Sarah Kim',
    leadImg: 'https://i.pravatar.cc/40?img=25',
    color: '#FFA726',
    growth: '+8%',
    description: 'Brand awareness, campaigns and growth strategies.',
    members: [
      { id: 1,  name: 'Sarah Kim',     role: 'Marketing Lead',    email: 'sarah@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=25', joinedAt: 'Jan 2022' },
      { id: 2,  name: 'Nina Taylor',   role: 'Content Writer',    email: 'nina@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=26', joinedAt: 'Mar 2022' },
      { id: 3,  name: 'Emma White',    role: 'SEO Specialist',    email: 'emma@teamify.io',    status: 'Inactive', img: 'https://i.pravatar.cc/40?img=44', joinedAt: 'Jun 2022' },
      { id: 4,  name: 'Leo Park',      role: 'Ads Manager',       email: 'leo@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=53', joinedAt: 'Aug 2022' },
      { id: 5,  name: 'Mia Chen',      role: 'Social Media',      email: 'mia@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=47', joinedAt: 'Oct 2022' },
      { id: 6,  name: 'Tom Harris',    role: 'Data Analyst',      email: 'tom@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=57', joinedAt: 'Nov 2022' },
      { id: 7,  name: 'Zoe Adams',     role: 'Brand Designer',    email: 'zoe@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=32', joinedAt: 'Jan 2023' },
      { id: 8,  name: 'Kai Brooks',    role: 'Copywriter',        email: 'kai@teamify.io',     status: 'Inactive', img: 'https://i.pravatar.cc/40?img=60', joinedAt: 'Feb 2023' },
      { id: 9,  name: 'Ava Scott',     role: 'Email Marketing',   email: 'ava@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=29', joinedAt: 'Mar 2023' },
      { id: 10, name: 'Ryan Lee',      role: 'Growth Hacker',     email: 'ryan@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=52', joinedAt: 'Apr 2023' },
      { id: 11, name: 'Ella Moore',    role: 'PR Specialist',     email: 'ella@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=36', joinedAt: 'May 2023' },
      { id: 12, name: 'Max Turner',    role: 'Video Producer',    email: 'max@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=61', joinedAt: 'Jun 2023' },
    ],
  },
  {
    slug: 'hr',
    name: 'HR',
    lead: 'John Mercer',
    leadImg: 'https://i.pravatar.cc/40?img=14',
    color: '#FF7043',
    growth: '+5%',
    description: 'People operations, onboarding and employee experience.',
    members: [
      { id: 13, name: 'John Mercer',   role: 'HR Manager',        email: 'john@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=14', joinedAt: 'Feb 2021' },
      { id: 14, name: 'Jenny Wilson',  role: 'Recruiter',         email: 'jenny@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=5',  joinedAt: 'Apr 2021' },
      { id: 15, name: 'Olivia Grant',  role: 'HR Coordinator',    email: 'olivia@teamify.io',  status: 'Active',   img: 'https://i.pravatar.cc/40?img=10', joinedAt: 'Jul 2021' },
      { id: 16, name: 'Sam Rivers',    role: 'Payroll Specialist', email: 'sam@teamify.io',    status: 'Inactive', img: 'https://i.pravatar.cc/40?img=54', joinedAt: 'Sep 2021' },
      { id: 17, name: 'Grace Hall',    role: 'Training Manager',  email: 'grace@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=38', joinedAt: 'Jan 2022' },
      { id: 18, name: 'Ben Carter',    role: 'People Ops',        email: 'ben@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=59', joinedAt: 'Mar 2022' },
      { id: 19, name: 'Lily Fox',      role: 'Benefits Admin',    email: 'lily@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=23', joinedAt: 'Jun 2022' },
      { id: 20, name: 'Dan Walsh',     role: 'Talent Partner',    email: 'dan@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=62', joinedAt: 'Aug 2022' },
    ],
  },
  {
    slug: 'developers',
    name: 'Developers',
    lead: 'Alex Reed',
    leadImg: 'https://i.pravatar.cc/40?img=33',
    color: '#26C6DA',
    growth: '+18%',
    description: 'Building, scaling and maintaining the product infrastructure.',
    members: [
      { id: 21, name: 'Alex Reed',     role: 'Tech Lead',         email: 'alex@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=33', joinedAt: 'Jan 2021' },
      { id: 22, name: 'Ellie Johnson', role: 'Frontend Dev',      email: 'ellie@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=1',  joinedAt: 'Mar 2021' },
      { id: 23, name: 'Chris Martin',  role: 'Backend Dev',       email: 'chris@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=13', joinedAt: 'May 2021' },
      { id: 24, name: 'Jake Kim',      role: 'DevOps Engineer',   email: 'jake@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=56', joinedAt: 'Jun 2021' },
      { id: 25, name: 'Priya Nair',    role: 'Full Stack Dev',    email: 'priya@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=45', joinedAt: 'Aug 2021' },
      { id: 26, name: 'Oscar Liu',     role: 'Mobile Dev',        email: 'oscar@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=58', joinedAt: 'Sep 2021' },
      { id: 27, name: 'Chloe Evans',   role: 'QA Engineer',       email: 'chloe@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=40', joinedAt: 'Nov 2021' },
      { id: 28, name: 'Liam Foster',   role: 'Backend Dev',       email: 'liam@teamify.io',    status: 'Inactive', img: 'https://i.pravatar.cc/40?img=63', joinedAt: 'Jan 2022' },
      { id: 29, name: 'Nora Singh',    role: 'Data Engineer',     email: 'nora@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=41', joinedAt: 'Feb 2022' },
      { id: 30, name: 'Tyler Bass',    role: 'Frontend Dev',      email: 'tyler@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=64', joinedAt: 'Mar 2022' },
      { id: 31, name: 'Isla Morgan',   role: 'Security Eng',      email: 'isla@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=42', joinedAt: 'May 2022' },
      { id: 32, name: 'Finn Kelley',   role: 'Platform Eng',      email: 'finn@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=65', joinedAt: 'Jun 2022' },
      { id: 33, name: 'Aria Bell',     role: 'ML Engineer',       email: 'aria@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=43', joinedAt: 'Aug 2022' },
      { id: 34, name: 'Noah Grant',    role: 'Full Stack Dev',    email: 'noah@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=66', joinedAt: 'Sep 2022' },
      { id: 35, name: 'Luna Price',    role: 'Frontend Dev',      email: 'luna@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=46', joinedAt: 'Oct 2022' },
      { id: 36, name: 'Ethan Ross',    role: 'Backend Dev',       email: 'ethan@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=67', joinedAt: 'Nov 2022' },
      { id: 37, name: 'Maya Patel',    role: 'API Engineer',      email: 'maya@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=48', joinedAt: 'Jan 2023' },
      { id: 38, name: 'Jude Walsh',    role: 'DevOps Engineer',   email: 'jude@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=68', joinedAt: 'Feb 2023' },
      { id: 39, name: 'Stella Hart',   role: 'Frontend Dev',      email: 'stella@teamify.io',  status: 'Active',   img: 'https://i.pravatar.cc/40?img=49', joinedAt: 'Mar 2023' },
      { id: 40, name: 'Cole Barnes',   role: 'Backend Dev',       email: 'cole@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=69', joinedAt: 'Apr 2023' },
      { id: 41, name: 'Zara Quinn',    role: 'QA Engineer',       email: 'zara@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=50', joinedAt: 'May 2023' },
      { id: 42, name: 'Rex Stone',     role: 'SRE',               email: 'rex@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=70', joinedAt: 'Jun 2023' },
      { id: 43, name: 'Ivy Chan',      role: 'Frontend Dev',      email: 'ivy@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=51', joinedAt: 'Jul 2023' },
      { id: 44, name: 'Beau Hunt',     role: 'Backend Dev',       email: 'beau@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=71', joinedAt: 'Aug 2023' },
    ],
  },
  {
    slug: 'design',
    name: 'Design',
    lead: 'Nina Torres',
    leadImg: 'https://i.pravatar.cc/40?img=36',
    color: '#6C63FF',
    growth: '+12%',
    description: 'Product design, UI/UX and visual brand identity.',
    members: [
      { id: 45, name: 'Nina Torres',   role: 'Design Lead',       email: 'ninat@teamify.io',   status: 'Active',   img: 'https://i.pravatar.cc/40?img=36', joinedAt: 'Jan 2021' },
      { id: 46, name: 'Adam Smith',    role: 'UI Designer',       email: 'adam@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=8',  joinedAt: 'Mar 2021' },
      { id: 47, name: 'Robert Brown',  role: 'Brand Designer',    email: 'robert@teamify.io',  status: 'Inactive', img: 'https://i.pravatar.cc/40?img=15', joinedAt: 'May 2021' },
      { id: 48, name: 'Jack Davis',    role: 'Motion Designer',   email: 'jack@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=20', joinedAt: 'Jun 2021' },
      { id: 49, name: 'Hana Lee',      role: 'UX Researcher',     email: 'hana@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=30', joinedAt: 'Aug 2021' },
      { id: 50, name: 'Drew Mills',    role: 'Illustrator',       email: 'drew@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=72', joinedAt: 'Oct 2021' },
      { id: 51, name: 'Faye Knight',   role: 'Product Designer',  email: 'faye@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=31', joinedAt: 'Jan 2022' },
      { id: 52, name: 'Glen Ward',     role: 'UI Designer',       email: 'glen@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=73', joinedAt: 'Mar 2022' },
      { id: 53, name: 'Iris Stone',    role: 'Visual Designer',   email: 'iris@teamify.io',    status: 'Active',   img: 'https://i.pravatar.cc/40?img=37', joinedAt: 'May 2022' },
      { id: 54, name: 'Jay Cole',      role: '3D Designer',       email: 'jay@teamify.io',     status: 'Active',   img: 'https://i.pravatar.cc/40?img=74', joinedAt: 'Jul 2022' },
    ],
  },
]

export function getTeamBySlug(slug: string): Team | undefined {
  return teams.find(t => t.slug === slug)
}

export function getAllTeamSlugs(): string[] {
  return teams.map(t => t.slug)
}
