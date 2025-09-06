// Types for the new legal document schema

// Reference object for legislative references
export interface LegislativeReference {
  reference: string;
  type_reference: string;
  description?: string;
}

// Identification section
export interface Identification {
  type_texte: 'Loi' | 'Décret' | 'Arrêté' | 'Décision' | 'Avis' | 'Circulaire' | 'Dahir' | 'Décret-loi' | 'Arrêté ministériel' | 'Arrêté préfectoral' | 'Convention internationale ratifiée' | 'Autre';
  numero?: string;
  titre_officiel: string;
  titre_courant?: string;
  references_legislatives?: LegislativeReference[];
  preambule?: string;
  date_signature: string;
  lieu_signature?: string;
  date_publication?: string;
  bulletin_officiel_numero?: string;
  bulletin_officiel_page?: string;
  date_entree_en_vigueur?: string;
  date_abrogation?: string;
  dispositions_transitoires?: string;
  signataire: string[];
  autorite_emetteuse: string;
  domaine: string;
  theme: string;
  sous_theme_1?: string;
  sous_theme_2?: string;
  sous_theme_3?: string;
  mots_cles?: string[];
}

// Impact object
export interface ImpactAttendu {
  economique?: string;
  social?: string;
  environnemental?: string;
  autre?: string;
}

// Article summary
export interface ResumeArticle {
  article_numero: string;
  resume: string;
}

// Executive summary
export interface ResumeExecutif {
  objet_principal: string;
  contexte_historique: string;
  objectifs: string[];
  impact_attendu: ImpactAttendu;
  resume_articles: ResumeArticle[];
}

// Term definition
export interface TermeDefini {
  terme: string;
  definition: string;
  explication?: string;
  references_article?: string;
}

// Limits object
export interface Limites {
  territoriales: string;
  temporelles: string;
  materielles: string;
  exceptions?: string;
}

// Definitions and scope
export interface DefinitionsChampApplication {
  termes_definis?: TermeDefini[];
  personnes_ou_entites_concernees: string;
  secteurs_ou_situations_concernes: string;
  limites: Limites;
}

// Obligation
export interface Obligation {
  destinataires: string[];
  description: string;
  sanctions_prevues?: string;
  delais?: string;
}

// Prohibition
export interface Interdiction {
  destinataires: string[];
  description: string;
  sanctions_prevues?: string;
}

// Right
export interface Droit {
  beneficiaires: string[];
  description: string;
  conditions?: string;
}

// Article
export interface Article {
  numero: string;
  titre?: string;
  texte_complet: string;
  resume?: string;
  obligations?: Obligation[];
  interdictions?: Interdiction[];
  droits?: Droit[];
  dispositions_procedurals?: string;
}

// Annex
export interface Annexe {
  titre: string;
  role: string;
  format?: 'texte' | 'tableau' | 'liste' | 'image' | 'formulaire' | 'carte' | 'schema';
  contenu: string | any[];
  relation_avec_dispositions?: string;
  references_article?: string[];
}

// Register/Report/Document
export interface RegistreRapportDocument {
  titre: string;
  description: string;
  extrait?: string;
  responsable_tenue?: string;
  modalites_acces?: string;
}

// Implementation
export interface MiseEnApplication {
  acteurs_responsables: string[];
  procedures_ou_moyens: string;
  outils_ou_mecanismes: string;
  delais_implementation?: string;
  ressources_necessaires?: string;
}

// Verification/Control
export interface VerificationControle {
  type_controle: string;
  modalites: string;
  autorites_competentes: string;
  frequence?: string;
  sanctions_generales?: string;
}

// Sanctions
export interface SanctionsPenalesAdministratives {
  sanctions_penales: string;
  sanctions_administratives: string;
  procedures_recours?: string;
}

// Jurisprudence
export interface Jurisprudence {
  reference: string;
  resume: string;
}

// Additional information
export interface InformationsComplementaires {
  abrogations_modifications?: string;
  textes_complementaires?: string[];
  notes_explicatives?: string;
  jurisprudence_associee?: Jurisprudence[];
  impacts_sociaux_economiques?: string;
}

// Metadata
export interface Metadonnees {
  source_document: string;
  langue: 'fr' | 'ar' | 'fr/ar' | 'en';
  type_legal: string;
}

// Main document interface
export interface LegalDocumentNew {
  identification: Identification;
  resume_executif: ResumeExecutif;
  definitions_champ_application: DefinitionsChampApplication;
  articles?: Article[];
  annexes?: Annexe[];
  registres_rapports_documents?: RegistreRapportDocument[];
  mise_en_application: MiseEnApplication;
  verifications_controles?: VerificationControle[];
  sanctions_penales_administratives: SanctionsPenalesAdministratives;
  informations_complementaires?: InformationsComplementaires;
  metadonnees: Metadonnees;
}
