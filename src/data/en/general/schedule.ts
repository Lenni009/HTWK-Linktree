import type { Website } from '@/types/card';

const schedule: Website[] = [
  {
    id: 'htwkalender',
    header: 'HTWKalender',
    body: `App to create individual calendars and import them into other calendar software.

    Also offers a room occupancy plan and shows available rooms for a specified timeframe.

    Developed by students.`,
    responsible: 'FSR IM',
    links: [
      {
        text: 'GitLab',
        link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwkalender',
      },
      {
        text: 'Website',
        link: 'https://cal.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'seminarplan',
    header: 'Seminar Group Plan',
    body: 'Official timetable of the HTWK available on the web oder for printing.',
    links: [
      {
        text: 'Website',
        link: 'https://www.htwk-leipzig.de/studieren/im-studium/online-services/lehrveranstaltungsplan/seminargruppenplan',
      },
    ],
  },
  {
    id: 'academiccalendar',
    header: 'Academic Calendar',
    body: 'Calendar with lecture periods, lecture-free periods, exam weeks and other important dates for the semester.',
    links: [
      {
        text: 'Website',
        link: 'https://www.htwk-leipzig.de/studieren/im-studium/akademischer-kalender',
      },
    ],
  },
];

export default schedule;
