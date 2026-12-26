export type ThemeToken =
  | 'color-primary'
  | 'color-primary-deep'
  | 'color-primary-mid'
  | 'color-brand'
  | 'color-on-brand'
  | 'color-gold'
  | 'color-gold-line'
  | 'color-gold-text'
  | 'color-accent'
  | 'color-accent-deep'
  | 'color-on-accent'
  | 'color-surface'
  | 'color-text-primary'
  | 'color-text-secondary'
  | 'focus-ring-color';

/** Thème du site : polices, formes, accueil. Les couleurs du dahira passent par-dessus. */
export type SiteStyle = 'traditionnel' | 'solennel' | 'sobre' | 'chaleureux' | 'evenementiel';

/** Blocs de l'accueil, sous le hero. */
export type HomeBlock = 'agenda' | 'presentation' | 'galerie' | 'apprendre' | 'soutien';

/** Haut de la page d'accueil (chantier 7) : sept modèles au choix. */
export type HeroModel = 'medaillon' | 'diapos' | 'plein' | 'cote' | 'banniere' | 'rdv' | 'simple';
/** Boutons proposables sous le titre de l'accueil ; leurs liens sont déduits du dahira. */
export type HeroAction = 'rejoindre' | 'agenda' | 'soutenir' | 'appeler' | 'histoire' | 'apprendre';

export interface HeroSettings {
  modele?: HeroModel;
  /** Photo de fond (Photo plein écran, Photo à côté, Bannière photo) */
  photo?: { url: string; alt?: string };
  /** Place du texte sur la photo plein écran */
  position?: 'bas' | 'centre' | 'haut';
  /** Deux au plus ; le premier est le plus visible */
  boutons?: HeroAction[];
}

export interface Appearance {
  style?: SiteStyle;
  haut?: HeroSettings;
  /** Ordre des blocs de l'accueil ; `visible: false` les masque. Un bloc absent est montré à la fin. */
  accueil?: { bloc: HomeBlock; visible: boolean }[];
}

export interface JoinSettings {
  /** Discussion avec un responsable ou lien de groupe/chaîne */
  mode: 'chat' | 'group';
  /** Format international sans + : '221770000000' */
  whatsappNumber: string;
  prefilledMessage: string;
  groupInviteUrl?: string;
  callNumber?: string;
}

export interface SupportSettings {
  text: string;
  wave?: string;
  orangeMoney?: string;
  blessing?: string;
}

export type SocialPlatform = 'tiktok' | 'facebook' | 'instagram' | 'youtube' | 'whatsapp' | 'x';

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  /** Nom du compte affiché : '@dahiramoutahabina' */
  handle?: string;
}

/** Annonce importante en haut de l'accueil (lieu déplacé, décès, collecte…) */
export interface Announcement {
  active: boolean;
  text: string;
  /** 'important' : fond sombre, pour ce qui ne doit pas être manqué */
  tone: 'info' | 'important';
  /** Lien facultatif : page d'un événement ('/agenda/…') ou adresse complète */
  linkUrl?: string;
  linkLabel?: string;
  /** Dernier jour d'affichage (AAAA-MM-JJ), inclus */
  until?: string;
  /** Message vocal facultatif (enregistré depuis l'admin, en wolof ou en français) */
  audioUrl?: string;
  /** Durée du message vocal, en secondes */
  audioSeconds?: number;
}

export interface Dahira {
  id: string;
  slug: string;
  /** Adresse publique du site (aperçus de liens, Open Graph) : 'https://moutahabina.akkili.sn' */
  siteUrl?: string;
  name: string;
  shortName: string;
  nameArabic?: string;
  nameMeaning?: string;
  motto: string;
  /** Texte de l'anneau du médaillon */
  ringText: string;
  guideName: string;
  /** Photo du guide (portrait, format 4:5 conseillé) */
  guidePhotoUrl?: string;
  foundedYear: number;
  foundedPlace: string;
  membersApprox?: number;
  logoUrl: string;
  /** Logo réduit (128 px) pour les barres de navigation et le pied de page */
  logoSmallUrl?: string;
  /** Image de partage par défaut, 1200 × 630 (scripts/share-image.py) */
  shareImageUrl?: string;
  /** Description courte du logo (texte alternatif) */
  logoAlt: string;
  theme: Partial<Record<ThemeToken, string>>;
  /** Thème choisi dans le bureau (Paramètres › Apparence). Absent : « traditionnel ». */
  apparence?: Appearance;
  contact: {
    address: string;
    phone: string;
    /** Autres numéros utiles (« Secrétaire général »…) ; WhatsApp « Rejoindre » reste unique (join) */
    others?: { label: string; phone: string }[];
  };
  join: JoinSettings;
  support?: SupportSettings;
  announcement?: Announcement;
  /** Réseaux sociaux, dans l'ordre d'affichage */
  social?: SocialLink[];
}
