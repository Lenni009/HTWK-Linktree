import type { Website } from '@/types/card';

const websites: Website[] = [
  {
    id: 'htwkweb',
    header: 'HTWK Website',
    body: 'Website of the HTWK with all important information and further Links.',
    links: [{ text: 'Website', link: 'https://www.htwk-leipzig.de/en/htwk-leipzig' }],
  },
  {
    id: 'opal',
    header: 'OPAL',
    body: 'Lecture organisation and course materials.',
    links: [{ text: 'Website', link: 'https://bildungsportal.sachsen.de/opal' }],
  },
  {
    id: 'outlook',
    header: 'Outlook',
    body: 'E-Mail web app for receiving and sending e-mails from the HTWK e-mail address.',
    links: [{ text: 'Website', link: 'https://groupware.htwk-leipzig.de/' }],
  },
  {
    id: 'nextcloud',
    header: 'NextCloud',
    body: '10GB online cloud storage, accessible from everywhere. Also allows for real-time collaboration on the same documents.',
    links: [{ text: 'Website', link: 'https://cloud.imn.htwk-leipzig.de/' }],
  },
  {
    id: 'library',
    header: 'Library',
    body: "Website of the university's library. Catalogue, room booking, media and image database.",
    links: [{ text: 'Website', link: 'https://bibliothek.htwk-leipzig.de/en/micrositeen' }],
  },
  {
    id: 'gigamove',
    header: 'GigaMove',
    body: 'Filesharing service for files up to 100GB.',
    links: [{ text: 'Webseite', link: 'https://gigamove.rwth-aachen.de/en' }],
  },
  {
    id: 'studyportal',
    header: 'Student portal',
    body: 'Portal for accessing your certificate of matriculation, as well as links to other relevant sites like performance overview or exam deregistration.',
    links: [{ text: 'Website', link: 'https://studium.htwk-leipzig.de/' }],
  },
  {
    id: 'qis',
    header: 'QIS',
    body: 'Performance overview, study success monitor and exam deregistration.',
    links: [{ text: 'Website', link: 'https://qisserver.htwk-leipzig.de/qisserver' }],
  },
  {
    id: 'modulux',
    header: 'Modulux',
    body: 'List of all modules of a study course. Contains SWS, ECTS, the lecturer(s), the expected Workload, contents of teaching and a lot of additional information.',
    links: [{ text: 'Website', link: 'https://modulux.htwk-leipzig.de' }],
  },
  {
    id: 'idm',
    header: 'Identity Management',
    body: `Portal for viewing and changing your user data (i. e. password). The HTWK Card can also be locked here.

    It also offers the ability to send data to third parties to gain access to their software (e. g. Microsoft / Adobe).`,
    links: [{ text: 'Website', link: 'https://idm-service.htwk-leipzig.de/idmdash' }],
  },
  {
    id: 'intranet',
    header: 'Intranet',
    body: 'Internal university information, for example news from the university or forms.',
    links: [{ text: 'Website', link: 'https://www.htwk-leipzig.de/en/intern/an-abmelden' }],
  },
  {
    id: 'mailinglists',
    header: 'Mailinglists',
    body: 'Management for E-Mail lists. You can manage your E-Mail subscriptions and create new lists.',
    links: [{ text: 'Website', link: 'https://lists.htwk-leipzig.de/' }],
  },
  {
    id: 'wifi',
    header: 'Wi-Fi',
    body: 'Guide for connecting to the university wi-fi network.',
    links: [{ text: 'Guide', link: 'https://itsz.htwk-leipzig.de/dienste/wlan' }],
  },
];

export default websites;
