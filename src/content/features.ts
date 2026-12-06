import {
  Bot,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarDays,
  CarFront,
  ClipboardList,
  FileText,
  Gauge,
  GraduationCap,
  Hammer,
  HardHat,
  Headset,
  KeyRound,
  Landmark,
  MessageCircle,
  Monitor,
  Newspaper,
  Package,
  PenLine,
  PhoneCall,
  Plug,
  ReceiptText,
  Ruler,
  ScreenShare,
  Server,
  ShieldCheck,
  Smartphone,
  Sun,
  TabletSmartphone,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Feature = {
  icon: LucideIcon;
  title: string;
  /** Kurze Funktionszeile */
  does: string;
  /** Alltag */
  helps: string;
  /** Kostenvorteil */
  saves: string;
  points: string[];
  /** Marketing-Gruppe (COD-58) */
  group: FeatureGroupId;
};

export type FeatureGroupId =
  | 'buero'
  | 'disposition'
  | 'baustelle'
  | 'crm'
  | 'material'
  | 'service'
  | 'erneuerbare'
  | 'personal'
  | 'finanzen'
  | 'kpi'
  | 'wissen'
  | 'sicherheit'
  | 'schnittstellen'
  | 'betrieb';

export const FEATURE_GROUPS: { id: FeatureGroupId; label: string }[] = [
  { id: 'buero', label: 'Büro & Projekte' },
  { id: 'disposition', label: 'Disposition' },
  { id: 'baustelle', label: 'Baustelle & App' },
  { id: 'crm', label: 'CRM & Kommunikation' },
  { id: 'material', label: 'Material & Einkauf' },
  { id: 'service', label: 'Service & Anlagen' },
  { id: 'erneuerbare', label: 'Erneuerbare' },
  { id: 'personal', label: 'Personal & Intranet' },
  { id: 'finanzen', label: 'Finanzen & Belege' },
  { id: 'kpi', label: 'KPI & Wallboards' },
  { id: 'wissen', label: 'Assistent & Wiki' },
  { id: 'sicherheit', label: 'Tresor & Sicherheit' },
  { id: 'schnittstellen', label: 'Schnittstellen' },
  { id: 'betrieb', label: 'Betrieb & Management' },
];

/** Kompakt — Kacheln auf-/zuklappbar. Nur echte Code-Features (COD-58). */
export const FEATURES: Feature[] = [
  {
    icon: HardHat,
    title: 'Projekte & Aufträge',
    does: 'Eine Akte für LV, Material, Lohn, Nachträge, Rechnungen und Protokolle.',
    helps: 'Büro und Baustelle sehen denselben Stand.',
    saves: 'Weniger Suchzeit, Nachträge gehen nicht unter.',
    points: ['LV & GAEB', 'Nachträge & Rechnungen', 'Messprotokolle & Fotos'],
    group: 'buero',
  },
  {
    icon: FileText,
    title: 'Angebote & Belege',
    does: 'Vorlagen, Pakete, Aufmaß, Auftragsbestätigungen — Belege in Volt, Lexware optional.',
    helps: 'Vom Angebot zur Ausführung ohne Medienbruch.',
    saves: 'Schneller anbieten, weniger Doppelpflege.',
    points: ['Vorlagen & Pakete', 'Aufmaß & AB', 'Kundenlink'],
    group: 'buero',
  },
  {
    icon: CalendarDays,
    title: 'Plantafel',
    does: 'Einsätze, Abwesenheiten und Nachunternehmer per Drag & Drop — optional Outlook.',
    helps: 'Morgens steht der Tag, ohne Telefonkette.',
    saves: 'Weniger Leerlauf und Fehlfahrten.',
    points: ['Tag & Woche', 'Kapazitäten', 'NU-Kräfte mitplanen'],
    group: 'disposition',
  },
  {
    icon: Smartphone,
    title: 'Volt App',
    does: 'Native App für Android und iOS — Einsätze, Stempeluhr und Abwesenheiten, angebunden an Volt ERP.',
    helps: 'Aufmaß, Bautagebuch, Regie und Brandschott schaltbar; Offline-Sync für Stempel, Fotos und Entwürfe.',
    saves: 'Büro tippt nichts nach Feierabend nach.',
    points: ['Android & iOS', 'Stempeluhr · Fahrtenbuch · Abwesenheiten', 'QR-Pairing & Offline-Sync'],
    group: 'baustelle',
  },
  {
    icon: Users,
    title: 'Kundencenter',
    does: 'Kunden, Leads, Kommunikation, Reviews und Historie an einem Ort.',
    helps: 'Kontext vor dem Anruf oder der Fahrt.',
    saves: 'Weniger verlorene Leads und Doppelanfahrten.',
    points: ['Timeline', 'Leads & Anfragen', 'Reviews'],
    group: 'crm',
  },
  {
    icon: Package,
    title: 'Lager & Einkauf',
    does: 'Katalog, Bestand, Inventur, Bestellungen — Material am Projekt und im Lager.',
    helps: 'Kein Zettelchaos mehr beim Verbrauch.',
    saves: 'Weniger Fehlkäufe und Überbestand.',
    points: ['Lagerbuch', 'Wareneingang', 'DATANORM / Punch-Out'],
    group: 'material',
  },
  {
    icon: Wrench,
    title: 'Service & E-Check',
    does: 'Wartung, Anlagen und Prüfprotokolle — modular zuschaltbar.',
    helps: 'Wiederkehrende Termine rutschen nicht unter.',
    saves: 'Planbare Serviceerlöse und saubere Nachweise.',
    points: ['Wartungsverträge', 'E-Check', 'Anlagenhistorie'],
    group: 'service',
  },
  {
    icon: Gauge,
    title: 'KPI & Kosten',
    does: 'Ampeln, Nachkalkulation und Standup — Marge pro Projekt.',
    helps: 'Du siehst früh, welche Baustelle Geld verbrennt.',
    saves: 'Kostenüberblick statt Bauchgefühl.',
    points: ['Projekt-Ampeln', 'Nachkalkulation', 'Wochen- & SFK-Standup'],
    group: 'kpi',
  },
  {
    icon: Headset,
    title: 'Kundenportal',
    does: 'Kunden sehen Angebote, Rechnungen und Dokumente selbst.',
    helps: 'Weniger „Wo steht mein Auftrag?“-Anrufe.',
    saves: 'Bürozeit bleibt für echte Arbeit.',
    points: ['Portal-Login', 'Angebotslinks', 'Dokumente'],
    group: 'crm',
  },
  {
    icon: Plug,
    title: 'Schnittstellen',
    does: 'Lexware, Outlook/M365, GAEB, DATEV, IDS, SP Data, Lieferanten — anbinden statt ersetzen.',
    helps: 'Bestehende Tools bleiben nutzbar.',
    saves: 'Keine Zwangs-Migration, weniger Doppel-Lizenzen.',
    points: ['Lexware optional', 'M365 / Outlook', 'DATEV & GAEB'],
    group: 'schnittstellen',
  },
  {
    icon: Bot,
    title: 'Assistent & Wiki',
    does: 'Lokaler Assistent (Ollama) mit Tool-Calling — Wiki und Intranet als Wissensbasis.',
    helps: 'Fragen und Zusammenfassungen, Daten bleiben im Betrieb.',
    saves: 'Optional lokal (Ollama) — ohne Cloud-Zwang.',
    points: ['Lokal / Ollama optional', 'Wiki-Index', 'Bestätigung vor Schreiben'],
    group: 'wissen',
  },
  {
    icon: KeyRound,
    title: 'Tresor',
    does: 'Firmentresor in Volt — Entsperren mit Konto-2FA und Tages-Freigabe; optional Chrome-Autofill per Pairing-Code.',
    helps: 'Logins und Secrets im Betrieb: Ordner, Generator, Import, Backup, Mitgliederrollen.',
    saves: 'Zwischenablage leert kopierte Werte nach 20 Sekunden — weniger Passwort-Chaos.',
    points: [
      'Konto-2FA & Tages-Freigabe',
      'Chrome Autofill (Pairing, kein Cookie-Diebstahl)',
      'Generator · Import · Backup · Rollen',
    ],
    group: 'sicherheit',
  },
  {
    icon: ShieldCheck,
    title: 'Admin & Rechte',
    does: 'Rollen, Module, Backup und Updates — Image-only-Betrieb.',
    helps: 'Jeder sieht nur, was er braucht.',
    saves: 'Weniger IT-Aufwand und Risiko.',
    points: ['RBAC', 'Feature-Module', 'Hosting in DE'],
    group: 'sicherheit',
  },
  {
    icon: ClipboardList,
    title: 'Personal',
    does: 'Mitarbeiter, Subunternehmer, Stunden und Abwesenheiten neben der Plantafel.',
    helps: 'Kapazität ohne zweite Excel-Liste.',
    saves: 'Überstunden und Leerlauf werden sichtbar.',
    points: ['Stundenübersicht', 'Abwesenheiten', 'Subunternehmer'],
    group: 'personal',
  },
  {
    icon: Newspaper,
    title: 'Intranet & Mitteilungen',
    does: 'Betriebsmitteilungen und Intranet — Zielgruppen, Anhänge, digitale Unterschrift.',
    helps: 'Anweisungen erreichen das Team, ohne E-Mail-Chaos.',
    saves: 'Weniger „Hab ich nicht gesehen“.',
    points: ['Intranet', 'Betriebsmitteilungen', 'Lesebestätigung'],
    group: 'personal',
  },
  {
    icon: Sun,
    title: 'PV, Wärmepumpe & VNB',
    does: 'Netzanmeldung, Netzanschluss, PV-Simulation, WP-Checklisten, Förderung — Renewables als Prozess.',
    helps: 'Von der Anmeldung bis zur Inbetriebnahme mit Checklisten am Einsatz.',
    saves: 'Weniger Rückfragen bei Netzbetreibern, lückenlose Nachweise.',
    points: ['VNB-Kanban', 'PV-Simulation', 'Förderboard / Reonic'],
    group: 'erneuerbare',
  },
  {
    icon: ReceiptText,
    title: 'eRechnung & Buchhaltung',
    does: 'ZUGFeRD/XRechnung im Belegfluss — Buchhaltung in Volt, DATEV-Exporte, Lexware optional.',
    helps: 'Öffentliche Auftraggeber und Großkunden fordern eRechnung — Volt kann es.',
    saves: 'Kein separates eRechnungs-Tool.',
    points: ['ZUGFeRD & XRechnung', 'DATEV-Export', 'Mahnungen'],
    group: 'finanzen',
  },
  {
    icon: CarFront,
    title: 'Fahrtenbuch & Fuhrpark',
    does: 'Fahrten pro Fahrzeug und Mitarbeiter — DATEV-Export und optionale Telematik.',
    helps: 'Dienstwagen sauber dokumentiert, ohne Zettel im Handschuhfach.',
    saves: 'Weniger Nacharbeit bei Steuer und Abrechnung.',
    points: ['Fahrtenbuch', 'DATEV-Export', 'Telematik optional'],
    group: 'finanzen',
  },
  {
    icon: PhoneCall,
    title: 'Telefonie (CTI)',
    does: 'Anrufe mit Kundenkontext — eingehender Ruf, geöffnete Akte.',
    helps: 'Du weißt vor dem Abheben, wer anruft und was ansteht.',
    saves: 'Kürzere Gespräche, keine Suche nach der Kundenakte.',
    points: ['Incoming-Call-Banner', 'Anruf am Vorgang', 'CTI-Gateway'],
    group: 'crm',
  },
  {
    icon: PenLine,
    title: 'E-Signatur',
    does: 'Qualifizierte elektronische Signatur (QES) für Verträge und Protokolle.',
    helps: 'Wartungsverträge und Aufträge unterschreiben Kunden digital.',
    saves: 'Kein Scan-Ping-Pong, schnellere Vertragswege.',
    points: ['QES (eSign)', 'Signatur-Links', 'Nachweis am Projekt'],
    group: 'finanzen',
  },
  {
    icon: CalendarCheck,
    title: 'Online-Terminbuchung',
    does: 'Kunden buchen Service- und Beratungstermine selbst — Captcha-geschützt.',
    helps: 'Termine landen direkt in der Planung, nicht im Telefonstau.',
    saves: 'Weniger Telefonate für Standardtermine.',
    points: ['Öffentlicher Buchungslink', 'Slot-Verwaltung', 'Captcha-Schutz'],
    group: 'crm',
  },
  {
    icon: Server,
    title: 'Volt Management',
    does: 'Control Plane für gehostete Volt-Instanzen — Fleet, Domains und Hosts.',
    helps: 'Harbor-Updates, Tunnel & Edge, Backup & DR sowie Überwachung für den Betrieb.',
    saves: 'Weniger manuelle Host-Wartung — Operator mit 2FA und Sitzungsrichtlinien.',
    points: [
      'Harbor-Updates & Self-Update',
      'Tunnel, Proxy-Modus, Docker/Stack',
      'Backup, DR, Desired State · Tickets',
    ],
    group: 'betrieb',
  },
];

export const BUSINESS_BENEFITS = [
  {
    title: 'Weniger Leerlauf',
    text: 'Suchen und Nachtelefonieren kosten Marge — Volt hält den Stand an einem Ort.',
  },
  {
    title: 'Kostenüberblick',
    text: 'Lohn, Material und Ergebnis pro Projekt — bevor die Baustelle ins Minus läuft.',
  },
  {
    title: 'Lokale KI optional',
    text: 'Assistent & Wiki mit optionaler lokaler KI (Ollama) — Daten bleiben im Betrieb.',
  },
  {
    title: 'Modular statt Zwang',
    text: 'Nur die Module, die ihr braucht. Lexware & Co. optional.',
  },
] as const;

/** Ergebnis-Story vor dem Modul-Katalog — eine Idee pro Zeile. */
export const OUTCOMES = [
  {
    title: 'Ein System statt fünf Tools',
    text: 'Projekte, Disposition, Baustelle und Belege greifen ineinander — ohne Excel-Brücken.',
  },
  {
    title: 'Büro und Baustelle synchron',
    text: 'Was der Monteur erfasst, sieht das Büro sofort. Kein Nachtragen am Abend.',
  },
  {
    title: 'Marge sichtbar steuern',
    text: 'Ampeln und Nachkalkulation zeigen früh, welche Baustelle Geld verbrennt.',
  },
] as const;

/** Suite-Streifen unter Hero / Trust. */
export const PLATFORM_SUITE = [
  {
    title: 'Volt ERP',
    text: 'Büro, Disposition, Service, Erneuerbare und Finanzen.',
  },
  {
    title: 'Volt App',
    text: 'Native Feld-App für Android und iOS — Einsätze, Stempeluhr, Offline.',
  },
  {
    title: 'Tresor',
    text: 'Firmentresor mit Konto-2FA — optional Chrome-Autofill per Pairing-Code.',
  },
  {
    title: 'Management',
    text: 'Control Plane: Fleet, Harbor-Updates, Tunnel, Backup & DR.',
  },
] as const;

/** Zuerst sichtbar im Katalog; Rest hinter „Alle Module“. */
export const FEATURED_FEATURE_COUNT = 8;

/** Kurzer Trust-Strip unter dem Hero-/Produktblock. */
export const TRUST_POINTS = [
  'Modular zuschaltbar',
  'Hosting in Deutschland',
  'Lexware optional',
  'Lokale KI optional (Ollama)',
  'Tresor & Chrome Autofill',
] as const;

/** Laufleiste am unteren Hero-Rand. */
export const HERO_TICKER = [
  'Projekte & Aufträge',
  'Plantafel',
  'Volt App',
  'Tresor',
  'Angebote & Belege',
  'Kundencenter',
  'Lager & Einkauf',
  'KPI & Kosten',
  'Assistent & Wiki',
  'Volt Management',
  'Hosting in Deutschland',
  'Modular zuschaltbar',
] as const;

export type ExtraModule = {
  icon: LucideIcon;
  title: string;
  text: string;
};

/** Zusatzmodule — kompakt, ohne Aufklapp-Kachel. */
export const EXTRAS: ExtraModule[] = [
  {
    icon: Hammer,
    title: 'Betriebsmittel',
    text: 'Kleidung, Werkzeuge, IT, Drohnen und Fahrzeuge mit Bestand und Historie.',
  },
  {
    icon: Workflow,
    title: 'Automatisierungen',
    text: 'Regeln statt Routineklicks — Abläufe laufen von selbst.',
  },
  {
    icon: GraduationCap,
    title: 'Bewerber & Onboarding',
    text: 'Von der Bewerbung bis zur Einarbeitungs-Checkliste.',
  },
  {
    icon: Ruler,
    title: 'Elektro-Installationsplaner',
    text: 'Pläne mit Symbolen belegen und als PDF sichern.',
  },
  {
    icon: Landmark,
    title: 'Fördermittel',
    text: 'Zuschüsse und Förderfälle pro Projekt im Blick.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Business',
    text: 'Kundenkommunikation direkt aus dem Vorgang heraus.',
  },
  {
    icon: TabletSmartphone,
    title: 'Volt App (Android & iOS)',
    text: 'Feld-App mit Offline-Sync, QR-Pairing und schaltbaren Feldmodulen.',
  },
  {
    icon: Monitor,
    title: 'Wallboards',
    text: 'Tagesplan, SFK- und ELT-Display auf dem Werkstatt-Fernseher.',
  },
  {
    icon: ScreenShare,
    title: 'Fernwartung',
    text: 'AnyDesk-Anbindung für schnellen Support am Arbeitsplatz.',
  },
  {
    icon: BookOpen,
    title: 'Drohnen & Planung-Import',
    text: 'Surveys und PV-Planungsimporte (z. B. PV*SOL) am Renewables-Projekt.',
  },
  {
    icon: Building2,
    title: 'Subunternehmer',
    text: 'Stammdaten, Projektzuordnung und Exporte für Nachunternehmer.',
  },
];

export type WorkflowStep = {
  step: string;
  title: string;
  text: string;
  relief: string;
};

export const WORKFLOW: WorkflowStep[] = [
  {
    step: '01',
    title: 'Anfrage wird zum Projekt',
    text: 'Lead landet im Kundencenter und wird zum Auftrag — mit LV und Zuständigkeiten.',
    relief: 'Nichts geht zwischen Posteingang und Baustelle verloren.',
  },
  {
    step: '02',
    title: 'Anbieten & disponieren',
    text: 'Angebot aus Vorlagen, dann Plantafel für Team und Nachunternehmer.',
    relief: 'Verkauf und Disposition ohne Doppelpflege.',
  },
  {
    step: '03',
    title: 'Auf der Baustelle',
    text: 'Volt App: Stempeluhr, Checklisten, Aufmaß, Fotos — auch offline.',
    relief: 'Büro muss nichts nachtragen.',
  },
  {
    step: '04',
    title: 'Abrechnen & steuern',
    text: 'Zeiten und Material fließen in Abrechnung und Nachkalkulation.',
    relief: 'Kostenüberblick statt Bauchgefühl.',
  },
];
