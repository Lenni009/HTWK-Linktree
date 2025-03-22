import type { Website } from '@/types/card';

const websites: Website[] = [
  {
    id: 'htwkweb',
    header: 'HTWK Webseite',
    body: 'Webseite der HTWK mit allen wichtigen Informationen und weiterführenden Links.',
    links: [{ text: 'Webseite', link: 'https://www.htwk-leipzig.de/' }],
  },
  {
    id: 'opal',
    header: 'OPAL',
    body: 'Vorlesungsorganisation und Kursmaterialien.',
    links: [{ text: 'Webseite', link: 'https://bildungsportal.sachsen.de/opal' }],
  },
  {
    id: 'outlook',
    header: 'Outlook',
    body: 'E-Mail Web App zum Empfangen und Versenden von E-Mails mit der HTWK E-Mail Adresse.',
    links: [{ text: 'Webseite', link: 'https://groupware.htwk-leipzig.de/' }],
  },
  {
    id: 'nextcloud',
    header: 'NextCloud',
    body: '10GB online Cloudspeicher, von überall aus erreichbar. Ermöglicht auch die Zusammenarbeit in Echtzeit an denselben Dokumenten.',
    links: [{ text: 'Webseite', link: 'https://cloud.imn.htwk-leipzig.de/' }],
  },
  {
    id: 'gigamove',
    header: 'GigaMove',
    body: 'Filesharing Dienst für Datein bis zu 100GB.',
    links: [{ text: 'Webseite', link: 'https://gigamove.rwth-aachen.de/de' }],
  },
  {
    id: 'studyportal',
    header: 'Studienportal',
    body: 'Portal zum Abrufen der Studienbescheinigung (Immatrikulationsbescheinigung), sowie Links zu weiteren relevanten Seiten wie Leistungsübersicht oder Prüfungsabmeldung.',
    links: [{ text: 'Webseite', link: 'https://studium.htwk-leipzig.de/' }],
  },
  {
    id: 'qis',
    header: 'QIS',
    body: 'Leistungsübersicht, Studienerfolgsmonitor und Prüfungsabmeldung.',
    links: [{ text: 'Webseite', link: 'https://qisserver.htwk-leipzig.de/qisserver' }],
  },
  {
    id: 'modulux',
    header: 'Modulux',
    body: 'Liste alle Module eines Studiengangs. Beinhaltet SWS, ECTS, die Dozierenden, den erwarteten Workload, Lehrinhalte und viele weitere Informationen.',
    links: [{ text: 'Webseite', link: 'https://modulux.htwk-leipzig.de' }],
  },
  {
    id: 'idm',
    header: 'Identitätsmanagement',
    body: `Portal zum Einsehen und Ändern der Nutzerdaten (z. B. Passwort). Die HTWK Card lässt sich auch hierüber sperren.

    Bietet außerdem die Möglichkeit, Daten an Dritte zu übermitteln, um Zugriff auf deren Software zu erhalten (z. B. Microsoft / Adobe).`,
    links: [{ text: 'Webseite', link: 'https://idm-service.htwk-leipzig.de/idmdash' }],
  },
  {
    id: 'intranet',
    header: 'Intranet',
    body: 'Interne Hochschulinformationen, z. B. Aktuelles aus der Hochschule oder Formulare.',
    links: [{ text: 'Webseite', link: 'https://www.htwk-leipzig.de/intern/an-abmelden' }],
  },
  {
    id: 'mailinglists',
    header: 'Mailinglisten',
    body: 'Verwaltung von E-Mail Listen. Du kannst deine eigenen E-Mail-Abos verwalten und neue Listen erstellen.',
    links: [{ text: 'Webseite', link: 'https://lists.htwk-leipzig.de/' }],
  },
  {
    id: 'studiumgenerale',
    header: 'Studium Generale',
    body: 'Übersicht über Möglichkeiten zum Studium Generale.',
    links: [{ text: 'Webseite', link: 'https://hochschulkolleg.de/stg/katalogimport.php' }],
  },
  {
    id: 'wifi',
    header: 'WLAN',
    body: 'Anleitung zum Verbinden mit dem HTWK WLAN Netzwerk.',
    links: [{ text: 'Anleitung', link: 'https://itsz.htwk-leipzig.de/dienste/wlan' }],
  },
];

export default websites;
