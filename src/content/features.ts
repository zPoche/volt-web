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
  Boxes,
  Cable,
  ClipboardCheck,
  Mail,
  Calculator,
  Settings,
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
  { id: 'material', label: 'Lager & Inventar' },
  { id: 'service', label: 'Service & Anlagen' },
  { id: 'erneuerbare', label: 'Erneuerbare' },
  { id: 'personal', label: 'Personal & Intranet' },
  { id: 'finanzen', label: 'Finanzen & Belege' },
  { id: 'kpi', label: 'Kennzahlen' },
  { id: 'wissen', label: 'Wissen & KI' },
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
    title: 'Angebote & Nachträge',
    does: 'Gliedert Angebote in Lose, Titel und Positionen und markiert Nachträge direkt im Angebot.',
    helps: 'Für den Kunden könnt ihr auch nur die Nachträge als PDF oder Excel-Datei ausgeben.',
    saves: 'Ihr pflegt Änderungen im selben Angebot.',
    points: ['Vorlagen & Pakete', 'Aufmaß', 'Auftragsbestätigung'],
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
    does: 'Einsätze nachschlagen, Zeiten buchen und Rapporte direkt vor Ort schreiben.',
    helps: 'Auch ohne Netz könnt ihr Stunden und Rapporte erfassen und später synchronisieren.',
    saves: 'Aufmaß und Regiezettel müssen nicht erst vom Papier ins Büro.',
    points: ['Stempeluhr', 'Bautagebuch & Aufmaß', 'Regiezettel mit Unterschriften'],
    group: 'baustelle',
  },
  {
    icon: Wrench,
    title: 'Serviceauftrag',
    does: 'Plant Einsätze im Auftrag und rechnet die Stunden aus den Serviceberichten ab.',
    helps: 'Im Kanban seht ihr den Auftragsstand. Nach dem Besuch haltet ihr fest, ob ein Folgetermin nötig ist.',
    saves: 'Mehrere Aufträge eines Kunden lassen sich zusammen abrechnen.',
    points: ['Kanban', 'Servicebericht', 'E-Check'],
    group: 'service',
  },
  {
    icon: Settings,
    title: 'Wartung & Anlagen',
    does: 'Verknüpft Anlagen mit Wartungsverträgen und plant Touren für fällige Wartungen.',
    helps: 'Vor dem Termin findet ihr Komponenten, Dokumente und Ereignisse an der Anlage.',
    saves: 'Vertragsvorlagen und Checklisten sparen Vorbereitung bei wiederkehrenden Einsätzen.',
    points: ['Anlagenhistorie', 'Verlängerungen', 'Wartungstouren'],
    group: 'service',
  },
  {
    icon: ClipboardCheck,
    title: 'Belege & Genehmigung',
    does: 'Ordnet Eingangsbelege einem Projekt zu und schickt sie zur Freigabe.',
    helps: 'Unter „Meine Genehmigungen“ könnt ihr Belege prüfen, genehmigen oder ablehnen.',
    saves: 'Bei Vertretung weist ihr die Anfrage neu zu, ohne den Beleg erneut zu erfassen.',
    points: ['Belegvorschau', 'Neuzuweisung', 'Optional mit Teams Approvals'],
    group: 'finanzen',
  },
  {
    icon: Gauge,
    title: 'KPI & Controlling',
    does: 'Vergleicht Auftragsbestand und Auslastung und prüft Soll und Ist für Material und Lohn.',
    helps: 'Im Wochen-Standup verteilt ihr Aufgaben und haltet fest, wer sich darum kümmert.',
    saves: 'Die Nachkalkulation zeigt, wo die Kosten aus dem Plan laufen.',
    points: ['Angebotsbuch', 'Ressourcen', 'Nachkalkulation'],
    group: 'kpi',
  },
  {
    icon: Boxes,
    title: 'Inventar',
    does: 'Findet Werkzeuge, Maschinen und IT-Geräte nach Standort oder Mitarbeiter.',
    helps: 'Ihr seht, wann die nächste Prüfung oder Kalibrierung ansteht.',
    saves: 'Ein Übergabeprotokoll als PDF spart die separate Ausgabeliste.',
    points: ['Inventarnummer', 'Prüftermine', 'Übergabeprotokoll'],
    group: 'material',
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
    icon: Bot,
    title: 'Assistent & Wiki',
    does: 'Fragt den Assistenten nach Wiki-Inhalten oder lasst ihn aus Anhängen Dokumente erstellen.',
    helps: 'Mit Microsoft 365 kann er Mails suchen und Antworten als Entwurf vorbereiten.',
    saves: 'Aus der Zusammenfassung wird direkt eine PDF- oder Word-Datei.',
    points: ['Ollama lokal', 'Cloud-Modelle optional im Chat', 'PDF, DOCX & XLSX'],
    group: 'wissen',
  },
  {
    icon: Cable,
    title: 'MCP für KI-Clients',
    does: 'Bindet externe KI-Clients über das Model Context Protocol an Volt an.',
    helps: 'Je nach Berechtigung kann der Client Aufmaße abrufen oder einen Angebotsentwurf anlegen.',
    saves: 'Projektdaten müssen nicht von Hand in den Chat kopiert werden.',
    points: ['Agenten-Token', 'Projektabfragen', 'Schreibzugriff konfigurierbar'],
    group: 'schnittstellen',
  },
  {
    icon: Mail,
    title: 'Microsoft 365 (M365)',
    does: 'Verbindet euren Outlook-Kalender und Microsoft To Do mit Volt.',
    helps: 'Über ein eingerichtetes Postfach könnt ihr Eingangsrechnungen importieren.',
    saves: 'Weniger Termine abtippen und Rechnungsanhänge einzeln ablegen.',
    points: ['Kalenderabgleich', 'Microsoft To Do', 'Rechnungsimport'],
    group: 'schnittstellen',
  },
  {
    icon: Calculator,
    title: 'Lexware Office',
    does: 'Gleicht Kontakte ab und übertragt Angebote und Rechnungen bei Bedarf an Lexware Office.',
    helps: 'Ihr könnt bestehende Kontakte verknüpfen und Konflikte beim Abgleich prüfen.',
    saves: 'Kundendaten und Belegpositionen müssen nicht zweimal erfasst werden.',
    points: ['Kontaktabgleich', 'Angebote', 'Rechnungen & Gutschriften'],
    group: 'schnittstellen',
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
    icon: Headset,
    title: 'Kundenportal',
    does: 'Kunden sehen Angebote, Rechnungen und Dokumente selbst.',
    helps: 'Weniger „Wo steht mein Auftrag?“-Anrufe.',
    saves: 'Bürozeit bleibt für echte Arbeit.',
    points: ['Portal-Login', 'Angebotslinks', 'Dokumente'],
    group: 'crm',
  },
  {
    icon: KeyRound,
    title: 'Tresor',
    does: 'Organisiert gemeinsame Logins in Ordnern und verwaltet den Zugriff über Mitgliederrollen.',
    helps: 'Ihr entsperrt den Tresor per Konto-2FA und koppelt bei Bedarf die Chrome-Erweiterung.',
    saves: 'Autofill spart das Kopieren von Zugangsdaten.',
    points: ['Passwortgenerator', 'Import & Backup', 'Pairing-Code'],
    group: 'sicherheit',
  },
  {
    icon: ShieldCheck,
    title: 'Admin & Rechte',
    does: 'Legt Rollen und Rechte fest und schaltet Module für euren Betrieb frei.',
    helps: 'Jeder sieht nur, was er braucht.',
    saves: 'Weniger IT-Aufwand und Risiko.',
    points: ['Benutzer', 'Berechtigungen', 'Module'],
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
    does: 'Behaltet Netzanmeldung und Netzanschluss im Blick und plant PV-Anlagen und Wärmepumpen.',
    helps: 'Von der Anmeldung bis zur Inbetriebnahme mit Checklisten am Einsatz.',
    saves: 'Weniger Rückfragen bei Netzbetreibern, lückenlose Nachweise.',
    points: ['VNB-Kanban', 'PV-Simulation', 'Montage-Checklisten'],
    group: 'erneuerbare',
  },
  {
    icon: ReceiptText,
    title: 'eRechnung & Buchhaltung',
    does: 'ZUGFeRD/XRechnung im Belegfluss — Buchhaltung in Volt, DATEV-Exporte, Lexware optional.',
    helps: 'Erstellt Ausgangsrechnungen und importiert strukturierte Lieferantenrechnungen.',
    saves: 'Weniger Rechnungspositionen von Hand übertragen.',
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
    does: 'Öffnet beim Anruf die Kundenakte oder legt eine Rückrufaufgabe an.',
    helps: 'Bei einem bekannten Kontakt seht ihr direkt, wer anruft.',
    saves: 'Kürzere Gespräche, keine Suche nach der Kundenakte.',
    points: ['Anrufbanner', 'Rückrufaufgaben', 'CTI-Gateway'],
    group: 'crm',
  },
  {
    icon: PenLine,
    title: 'E-Signatur',
    does: 'Verschickt Projektdokumente über einen angebundenen Signaturdienst zur Unterschrift.',
    helps: 'Ihr seht, ob eine Anfrage noch offen, unterschrieben oder abgelehnt ist.',
    saves: 'Weniger Ausdrucke und Scans für das Büro.',
    points: ['Einfache Signatur als Standard', 'Anfragestatus', 'Signiertes Dokument'],
    group: 'finanzen',
  },
  {
    icon: CalendarCheck,
    title: 'Online-Terminbuchung',
    does: 'Kunden buchen Service- und Beratungstermine über einen öffentlichen Link.',
    helps: 'Termine landen direkt in der Planung, nicht im Telefonstau.',
    saves: 'Weniger Telefonate für Standardtermine.',
    points: ['Öffentlicher Buchungslink', 'Slot-Verwaltung', 'Captcha optional'],
    group: 'crm',
  },
  {
    icon: Server,
    title: 'Volt Management',
    does: 'Das Betriebsteam verwaltet gehostete Volt-Instanzen, Domains und Updates zentral.',
    helps: 'Es plant Backups, prüft den Updateverlauf und bearbeitet Tickets zur Instanz.',
    saves: 'Zeitpläne reduzieren den Aufwand für wiederkehrende Arbeiten.',
    points: ['Wartungsfenster', 'Wiederherstellung', 'Ressourcenübersicht'],
    group: 'betrieb',
  },
  {
    icon: Plug,
    title: 'Import & Export',
    does: 'Übernehmt Artikel per DATANORM und gebt Buchungsdaten als DATEV-CSV weiter.',
    helps: 'Für den Austausch von Leistungsverzeichnissen steht GAEB bereit.',
    saves: 'Ihr spart euch das Abtippen von Artikel- und Positionslisten.',
    points: ['DATANORM', 'GAEB', 'DATEV-Export'],
    group: 'schnittstellen',
  },
];

export const BUSINESS_BENEFITS = [
  {
    title: 'Folgetermine planen',
    text: 'Nach dem Serviceeinsatz hält das Team fest, ob es noch einmal zum Kunden muss.',
  },
  {
    title: 'Kosten im Blick',
    text: 'In der Nachkalkulation seht ihr, wie weit Material und Lohn vom Soll abweichen.',
  },
  {
    title: 'Belege freigeben',
    text: 'Wer prüfen soll, findet den Beleg direkt unter „Meine Genehmigungen“.',
  },
  {
    title: 'Wissen finden',
    text: 'Fragt den Assistenten nach der passenden Anleitung im Firmenwiki.',
  },
] as const;

/** Ergebnis-Story vor dem Modul-Katalog — eine Idee pro Zeile. */
export const OUTCOMES = [
  {
    title: 'Vom Einsatz zur Rechnung',
    text: 'Übernehmt die Stunden aus dem Servicebericht in die Rechnung.',
  },
  {
    title: 'Auch ohne Netz weiterarbeiten',
    text: 'Das Team erfasst Stunden und Rapporte vor Ort und synchronisiert sie später.',
  },
  {
    title: 'Die nächste Woche planen',
    text: 'Im Controlling seht ihr Auftragsbestand und Auslastung. Im Standup verteilt ihr die offenen Aufgaben.',
  },
] as const;

/** Suite-Streifen unter Hero / Trust. */
export const PLATFORM_SUITE = [
  {
    title: 'Volt ERP',
    text: 'Von Angebot und Plantafel bis zu Wartung, Belegfreigabe und Controlling.',
  },
  {
    title: 'Volt App',
    text: 'Einsätze, Zeiten und Berichte für unterwegs — mit Offline-Erfassung für Stunden und Rapporte.',
  },
  {
    title: 'Tresor',
    text: 'Gemeinsame Logins mit Konto-2FA und optionalem Autofill für Chrome.',
  },
  {
    title: 'Volt Management',
    text: 'Für das Betriebsteam — Updates, Backups und Tickets für gehostete Instanzen.',
  },
] as const;

/** Zuerst sichtbar im Katalog; Rest hinter „Alle Module“. */
export const FEATURED_FEATURE_COUNT = 14;

/** Kurzer Trust-Strip unter dem Hero-/Produktblock. */
export const TRUST_POINTS = [
  'Modular zuschaltbar',
  'Hosting in Deutschland',
  'Lexware optional',
  'Assistent lokal mit Ollama möglich',
  'Tresor & Chrome Autofill',
] as const;

/** Laufleiste am unteren Hero-Rand. */
export const HERO_TICKER = [
  'Projekte & Aufträge',
  'Plantafel',
  'Serviceauftrag',
  'Wartung & Anlagen',
  'Volt App',
  'Belege & Genehmigung',
  'KPI & Controlling',
  'Inventar',
  'Assistent & Wiki',
  'MCP',
  'Microsoft 365',
  'Lexware Office optional',
  'Tresor',
  'Volt Management',
] as const;

export type ExtraModule = {
  icon: LucideIcon;
  title: string;
  text: string;
};

/** Zusatzmodule — kompakt, ohne Aufklapp-Kachel. */
export const EXTRAS: ExtraModule[] = [
  {
    icon: Workflow,
    title: 'Automatisierungen',
    text: 'Legt Auslöser und Aktionen für wiederkehrende Abläufe fest.',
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
    text: 'Vorlagennachrichten mit Einwilligung über die WhatsApp Business API versenden.',
  },
  {
    icon: Monitor,
    title: 'Wallboards',
    text: 'Tagesplan, SFK- und ELT-Display auf dem Werkstatt-Fernseher.',
  },
  {
    icon: ScreenShare,
    title: 'Fernwartung',
    text: 'AnyDesk-Sitzung aus dem Serviceauftrag mit Kundenfreigabe starten.',
  },
  {
    icon: BookOpen,
    title: 'Gewährleistung & Einbehalte',
    text: 'Fristen am Projekt im Blick behalten und an fällige Termine erinnern lassen.',
  },
  {
    icon: Building2,
    title: 'Subunternehmer',
    text: 'Nachunternehmer Projekten zuordnen und Nachweise als Datei hinterlegen.',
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
    title: 'Anlage nachschlagen',
    text: 'Beim Anruf öffnet ihr die Kundenanlage und prüft Komponenten und Wartungsvertrag.',
    relief: 'Ihr wisst schon vor der Fahrt, was vor Ort verbaut ist.',
  },
  {
    step: '02',
    title: 'Serviceauftrag planen',
    text: 'Legt den Auftrag an und plant den Einsatz für euer Team auf der Plantafel.',
    relief: 'Das Team findet den Einsatz in der Volt App.',
  },
  {
    step: '03',
    title: 'Einsatz dokumentieren',
    text: 'Vor Ort erfasst ihr Zeiten und Tätigkeiten und haltet fest, ob ein weiterer Termin nötig ist.',
    relief: 'Das Büro kann den Servicebericht direkt prüfen.',
  },
  {
    step: '04',
    title: 'Service abrechnen',
    text: 'Übernehmt die Stunden aus dem Bericht in eine neue oder bestehende Rechnung.',
    relief: 'Mehrere Serviceaufträge eines Kunden lassen sich bündeln.',
  },
];
