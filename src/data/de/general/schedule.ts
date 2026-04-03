import type { Website } from '@/types/card';

const schedule: Website[] = [
  {
    id: 'htwkalender',
    header: 'HTWKalender',
    body: `App um individuelle Kalender zu erstellen und in andere Kalendersoftware importieren zu können.

    Bietet außerdem einen Raumbelegungsplan und zeigt verfügbare Räume für einen bestimmten Zeitraum an.

    Wird von Studierenden entwickelt.`,
    responsible: "FSR IM",
    links: [
      {
        text: 'GitLab',
        link: 'https://gitlab.dit.htwk-leipzig.de/htwk-software/htwkalender',
      },
      {
        text: 'Webseite',
        link: 'https://cal.htwk-leipzig.de/',
      },
    ],
  },
  {
    id: 'seminarplan',
    header: 'Seminargruppenplan',
    body: 'Offizieller Seminargruppenplan der HTWK als Webansicht oder zum Ausdrucken.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.htwk-leipzig.de/studieren/im-studium/online-services/lehrveranstaltungsplan/seminargruppenplan',
      },
    ],
  },
  {
    id: 'academiccalendar',
    header: 'Akademischer Kalender',
    body: 'Kalender mit Vorlesungszeiten, Vorlesungsfreien Zeiten, Prüfungswochen und anderen wichtigen Terminen für das Semester.',
    links: [
      {
        text: 'Webseite',
        link: 'https://www.htwk-leipzig.de/studieren/im-studium/akademischer-kalender',
      },
    ],
  },
];

export default schedule;
