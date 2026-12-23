import mbuLogo from '../assets/education/mbu-logo.png';
import bieapLogo from '../assets/education/bieap-logo.jpg';
import zpSchoolLogo from '../assets/education/zp-school-logo.jpg';

export const educationTree = [
  {
    id: 'mbu-btech',
    level: 'B.Tech – Undergraduate',
    status: 'Pursuing',
    institution: 'Mohan Babu University',
    degree: 'Computer Science and Engineering – Artificial Intelligence & Machine Learning',
    period: '2024 – 2028',
    logo: mbuLogo,
    logoAlt: 'Mohan Babu University logo',
    logoFit: 'object-contain bg-white p-1.5',
    details: [
      { label: 'Current Year', value: '3rd Year' },
    ],
    scoreLabel: 'CGPA',
    score: '9.3',
    accent: '#3fe9ff',
    leaves: ['CSE (AI & ML)', '3rd Year', 'Pursuing', 'CGPA 9.3'],
    verified: true,
  },
  {
    id: 'intermediate',
    level: 'Intermediate – Class 12',
    status: null,
    institution: 'Shree Sarada Junior College, Nuzvid',
    degree: 'Stream: MPC (Mathematics, Physics, Chemistry)',
    period: '2022 – 2024',
    logo: bieapLogo,
    logoAlt: 'Board of Intermediate Education, Andhra Pradesh logo',
    logoFit: 'object-cover bg-white',
    details: [
      { label: 'Board', value: 'Board of Intermediate Education, Andhra Pradesh' },
    ],
    scoreLabel: 'Percentage',
    score: '97.6%',
    accent: '#818cf8',
    leaves: ['MPC Stream', 'BIEAP Board', '2022 – 2024', '97.6%'],
    verified: true,
  },
  {
    id: 'ssc',
    level: 'SSC – Class 10',
    status: null,
    institution: 'Z.P. High School, Chekkapalli, Eluru District',
    degree: 'Board of Secondary Education, Andhra Pradesh',
    period: '2021 – 2022',
    logo: zpSchoolLogo,
    logoAlt: 'Z.P. High School logo',
    logoFit: 'object-cover bg-[#0f2942]',
    details: [
      { label: 'Curriculum', value: 'State Syllabus' },
      { label: 'Marks', value: '499 / 600' },
    ],
    scoreLabel: 'Percentage',
    score: '83.17%',
    accent: '#34d399',
    leaves: ['State Syllabus', '499 / 600', '2021 – 2022', '83.17%'],
    verified: true,
  },
];
