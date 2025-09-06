// Data type for attachments (can be any structure)
export type Data = any;

// Attachment interface
export interface Attachment {
  _id: string;
  type: 'table' | 'image';
  description: string;
  data: Data;
}

// Requirement interface
export interface Requirement {
  num_ordre: number;
  titre?: string;
  texte: string;
  commentaire?: string;
  risques_et_sanctions?: string;
}

// Article interface
export interface Article {
  num_ordre: number;
  titre: string;
  texte: string;
  resume: string;
  exigences?: Requirement[];
  attachements: Attachment[];
}

// Section interface
export interface Section {
  titre: string;
  article?: Article[];
}

// Chapter interface
export interface Chapter {
  titre: string;
  section?: Section[];
  article?: Article[];
}

// Title interface
export interface Title {
  titre: string;
  chapitre?: Chapter[];
  section?: Section[];
  article?: Article[];
}

// Structure interface with oneOf constraints
export type Structure = 
  | { titre: Title | Title[] }
  | { chapitre: Chapter | Chapter[] }
  | { section: Section | Section[] }
  | { article: Article | Article[] };

// Annexe structure with oneOf constraints
export type AnnexeStructure = 
  | { texte: string }
  | { titre: Title | Title[] }
  | { chapitre: Chapter | Chapter[] }
  | { section: Section | Section[] }
  | { article: Article | Article[] };

// Annexe interface
export interface Annexe {
  num_ordre: number;
  titre: string;
  resume: string;
  structure: AnnexeStructure;
  exigences?: Requirement[];
  attachements: Attachment[];
}

// Legal connection interface
export interface LegalConnection {
  type: 'modifiant' | 'complétant' | 'abrogeant' | 'annulant' | 'remplacant';
  text: string;
}

// Preamble interface
export interface Preamble {
  debut: string;
  fin: string;
}

// Main legal document interface
export interface LegalDocument {
  _id?: string;
  paye: 'maroc';
  numero_BO: string;
  version: 'arabe' | 'francais';
  intitule_de_loi?: string;
  text_number?: string;
  date_mise_en_vigueur: string;
  date_publication: string;
  type: 'Loi' | 'Décret' | 'Arrêté' | 'Circulaire' | 'Avis' | 'Décision' | 'Convention' | 'Accord' | 'Dahir' | 'Autre';
  domaine: string;
  theme: string;
  sous_theme_1: string;
  sous_theme_2?: string;
  sous_theme_3?: string;
  preamble?: Preamble;
  liaison_juridique: LegalConnection[];
  references: string[];
  structure: Structure;
  attachements?: Attachment[];
  annexes: Annexe[];
}