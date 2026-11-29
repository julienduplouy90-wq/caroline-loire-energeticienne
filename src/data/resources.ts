import { IMG } from './site';

export interface Resource {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; to: string };
  sections: { title: string; paragraphs: string[] }[];
}

/*
 * Ces pages présentent les outils qui peuvent nourrir une séance.
 * Règle d’écriture (retours de Caroline, août 2026) : dire ce que la pratique
 * EST et comment elle s’intègre au soin, jamais ce qu’elle « n’est pas »
 * (« pas une offre séparée », « pas une consultation commerciale »…). Ces
 * tournures négatives donnaient un ton défensif et commercial qui ne
 * correspond pas à sa pratique.
 */
export const RESOURCES_CONTENT: Resource[] = [
  {
    slug: 'reiki',
    title: 'Reiki à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'Le Reiki dans la pratique de Caroline Loire à Bagnères-de-Bigorre : outil du soin énergétique et objet des formations Reiki.',
    h1: 'Le Reiki, une transmission d’énergie par les mains',
    intro:
      'Méthode japonaise de transmission d’énergie par apposition des mains. Dans mon cabinet, le Reiki fait partie des outils du soin énergétique ; il s’enseigne aussi en formation.',
    image: IMG.soin,
    imageAlt: 'Soin énergétique par apposition des mains, pratique Reiki',
    primaryCta: { label: 'Voir les formations Reiki', to: '/formations-reiki' },
    sections: [
      {
        title: 'Qu’est-ce que le Reiki ?',
        paragraphs: [
          'Le Reiki est une méthode énergétique issue du Japon. REI évoque l’esprit ou l’intelligence, KI l’énergie. La pratique vise à accompagner l’harmonie du corps et de l’esprit par la transmission d’énergie.',
          'La méthode a été structurée par Mikao Usui. De nombreuses écoles s’en sont inspirées. J’enseigne et pratique dans une lignée Reiki Usui, avec une approche intuitive.',
        ],
      },
      {
        title: 'Comment je l’utilise',
        paragraphs: [
          'Lors des séances énergétiques, j’utilise le Reiki de manière intuitive, souvent associé au Shamballa et au LaHoChi. Après un temps d’échange, je fais un scanner énergétique : je passe le long du corps et je ressens l’état de vos chakras. Vous restez habillé(e) pendant le soin, et nous prenons un moment, à la fin, pour partager les ressentis.',
          'Si vous souhaitez apprendre à pratiquer vous-même, les formations Reiki se déroulent en trois degrés.',
        ],
      },
      {
        title: 'Le Reiki à Bagnères-de-Bigorre : en séance ou en formation',
        paragraphs: [
          'Vous pouvez recevoir le Reiki au cabinet, à Bagnères-de-Bigorre, lors d’un soin énergétique, ou à distance : l’énergie se transmet alors sans contact, depuis chez vous. Le soin commence toujours par un temps d’échange, pour poser ce que vous traversez.',
          'Pour celles et ceux qui souhaitent pratiquer, je transmets le Reiki Usui en trois degrés : les fondations et le travail sur soi, puis l’approfondissement avec les symboles et le travail à distance, enfin la maîtrise.',
        ],
      },
    ],
  },
  {
    slug: 'shamballa',
    title: 'Shamballa à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'Le Shamballa dans les soins énergétiques de Caroline Loire à Bagnères-de-Bigorre : une énergie associée au Reiki selon les besoins.',
    h1: 'Le Shamballa, une énergie associée au soin',
    intro:
      'Le Shamballa fait partie du soin énergétique : je l’utilise conjointement au Reiki lors des séances, selon mon ressenti.',
    image: IMG.rituel,
    imageAlt: 'Bol, encens et pierres pour un rituel énergétique Shamballa',
    primaryCta: { label: 'Découvrir le soin énergétique', to: '/soins-energetiques' },
    sections: [
      {
        title: 'En quelques mots',
        paragraphs: [
          'Le Shamballa est une méthode de transmission d’énergie par apposition des mains. Sa vibration est distincte de celle du Reiki ; combinée à d’autres approches, elle enrichit le travail sur différentes couches de l’être.',
          'Je l’utilise de façon intuitive, au fil de la séance, en me laissant guider par ce que je perçois.',
        ],
      },
      {
        title: 'D’où vient le Shamballa ?',
        paragraphs: [
          'Le Shamballa s’est développé à la fin des années 1990, dans le prolongement du Reiki. Comme lui, il se transmet par l’apposition des mains, avec sa propre vibration et ses propres symboles.',
          'Dans un soin, cette énergie vient s’ajouter au Reiki et au LaHoChi : chaque méthode apporte sa qualité, et leur association permet d’accompagner plusieurs plans à la fois — le corps, les émotions, le mental.',
        ],
      },
      {
        title: 'Recevoir le Shamballa en séance',
        paragraphs: [
          'Le Shamballa fait partie du soin énergétique, au cabinet de Bagnères-de-Bigorre ou à distance. Vous restez habillé(e) ; je me laisse guider par ce que je perçois pour doser les énergies tout au long de la séance.',
        ],
      },
    ],
  },
  {
    slug: 'lahochi',
    title: 'LaHoChi, soin énergétique à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'Le LaHoChi dans la pratique de Caroline Loire à Bagnères-de-Bigorre, associé au Reiki et au Shamballa en séance énergétique.',
    h1: 'Le LaHoChi, une autre qualité d’énergie',
    intro:
      'Le LaHoChi complète parfois le Reiki et le Shamballa au sein d’une même séance énergétique, selon ce que je ressens sur le moment.',
    image: IMG.soin,
    imageAlt: 'Séance de soin énergétique illustrant le LaHoChi',
    primaryCta: { label: 'Découvrir le soin énergétique', to: '/soins-energetiques' },
    sections: [
      {
        title: 'Dans ma pratique',
        paragraphs: [
          'Le LaHoChi est une méthode de transmission d’énergie par les mains, avec une vibration différente du Reiki ou du Shamballa. Chacun y réagit selon ce qui est présent pour lui à ce moment-là.',
          'Je l’associe de manière intuitive aux autres outils lorsque cela me semble cohérent pour la personne accueillie.',
        ],
      },
      {
        title: 'Une méthode de soin par les mains',
        paragraphs: [
          'Le LaHoChi est une méthode de transmission d’énergie par apposition des mains, souvent décrite comme douce et enveloppante. Elle se pratique sur soi comme sur les autres.',
          'Au cabinet, je l’associe au Reiki et au Shamballa : la séance commence par un échange, se poursuit habillé(e), et se termine par un temps de partage des ressentis.',
        ],
      },
      {
        title: 'Pour qui ?',
        paragraphs: [
          'Le LaHoChi accompagne les personnes qui ont besoin de se poser, de relâcher les tensions accumulées ou de se recentrer après une période chargée. Il se reçoit au cabinet à Bagnères-de-Bigorre ou à distance, dans le cadre d’un soin énergétique.',
        ],
      },
    ],
  },
  {
    slug: 'lithotherapie',
    title: 'Lithothérapie à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'La lithothérapie dans les séances de Caroline Loire : pierres et cristaux choisis parfois en soutien du soin énergétique.',
    h1: 'La lithothérapie, un soutien possible en séance',
    intro:
      'Les pierres et cristaux peuvent accompagner un travail énergétique. Je les utilise au sein d’une séance, lorsque cela me semble juste.',
    image: IMG.rituel,
    imageAlt: 'Pierres et cristaux utilisés en lithothérapie',
    primaryCta: { label: 'Découvrir le soin énergétique', to: '/soins-energetiques' },
    sections: [
      {
        title: 'Comment je m’en sers',
        paragraphs: [
          'Durant certaines séances, je peux ressentir le besoin d’utiliser des minéraux. Je les choisis souvent à l’aide de la radiesthésie, en lien avec les centres énergétiques concernés.',
          'La pierre vient alors s’ajouter aux autres outils, au service de ce que vous traversez ce jour-là.',
        ],
      },
      {
        title: 'Les pierres, une tradition très ancienne',
        paragraphs: [
          'Depuis l’Antiquité, de nombreuses cultures prêtent aux pierres et aux cristaux des qualités particulières. La lithothérapie s’inscrit dans cette tradition : chaque minéral est associé à une couleur, à une énergie et, souvent, à un centre énergétique — un chakra.',
          'En séance, la pierre devient un support : posée sur le corps ou à proximité, elle accompagne l’intention du soin et prolonge le travail énergétique.',
        ],
      },
      {
        title: 'Choisir une pierre avec justesse',
        paragraphs: [
          'Je choisis la pierre pour la personne présente, au moment présent — souvent à l’aide de la radiesthésie. C’est ce qui relie la lithothérapie aux autres outils de la séance.',
        ],
      },
    ],
  },
  {
    slug: 'radiesthesie',
    title: 'Radiesthésie à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'La radiesthésie dans la pratique de Caroline Loire : outil d’écoute pour orienter pierres ou Fleurs de Bach en séance.',
    h1: 'La radiesthésie, un outil d’écoute',
    intro:
      'La radiesthésie m’aide à affiner un choix pendant la séance : une pierre, un élixir floral, une zone à accompagner.',
    image: IMG.cabinet,
    imageAlt: 'Cabinet de soin où la radiesthésie peut être utilisée',
    primaryCta: { label: 'Découvrir le soin énergétique', to: '/soins-energetiques' },
    sections: [
      {
        title: 'Usage concret',
        paragraphs: [
          'Partant du principe que tout émet une fréquence, la radiesthésie utilise un instrument (pendule, baguette) pour affiner une perception.',
          'Dans ma pratique, je m’en sers notamment pour choisir une pierre en lien avec un centre énergétique, ou pour déterminer des Fleurs de Bach adaptées après certaines séances.',
        ],
      },
      {
        title: 'Une pratique d’écoute fine',
        paragraphs: [
          'Le mot « radiesthésie » a été forgé en France au début du XXᵉ siècle, à partir du latin radius (le rayon) et du grec aisthêsis (la sensibilité). Le pendule et la baguette en sont les instruments les plus connus.',
          'La radiesthésie s’appuie sur la sensibilité du praticien : l’instrument amplifie un ressenti et aide à affiner un choix.',
        ],
      },
      {
        title: 'Au service de la séance',
        paragraphs: [
          'Au cabinet, la radiesthésie relie entre eux plusieurs outils : elle m’aide à choisir une pierre pour la lithothérapie, à composer un mélange de Fleurs de Bach ou à repérer une zone à accompagner pendant le soin énergétique.',
        ],
      },
    ],
  },
  {
    slug: 'oracles',
    title: 'Oracles en fin de séance | Caroline Loire, Bagnères-de-Bigorre',
    description:
      'Le tirage d’une carte d’oracle en fin de séance chez Caroline Loire à Bagnères-de-Bigorre : un petit message pour clôturer le soin.',
    h1: 'Les oracles, pour clôturer une séance',
    intro:
      'En fin de séance énergétique ou de chamanisme, je propose le tirage d’une seule carte d’oracle : un petit message qui vient clôturer le soin.',
    image: IMG.carte,
    imageAlt: 'Cartes d’oracle utilisées en fin de séance',
    primaryCta: { label: 'Découvrir le soin énergétique', to: '/soins-energetiques' },
    sections: [
      {
        title: 'Ma façon de procéder',
        paragraphs: [
          'Je choisis un oracle de guidance de manière intuitive, puis je propose à la personne de tirer elle-même sa carte, pour que le message résonne au plus près d’elle.',
          'Une seule carte, un mot de la fin : ce moment vient souvent renforcer ce qui a déjà été abordé pendant le soin.',
        ],
      },
      {
        title: 'Qu’est-ce qu’un oracle ?',
        paragraphs: [
          'Un oracle est un jeu de cartes illustrées, chacune portant un mot, une image ou un message. Chaque jeu a son univers — animaux, nature, guides — et sa propre manière de parler.',
          'La carte tirée en fin de séance se lit comme une invitation à la réflexion : un mot à emporter, qui fait souvent écho à ce qui a été vécu pendant le soin.',
        ],
      },
      {
        title: 'Un moment pour clore le soin',
        paragraphs: [
          'Ce tirage est une manière douce de terminer une séance énergétique ou de chamanisme : un message à garder en tête dans les jours qui suivent.',
        ],
      },
    ],
  },
  {
    slug: 'fleurs-de-bach',
    title: 'Fleurs de Bach à Bagnères-de-Bigorre | Caroline Loire',
    description:
      'Fleurs de Bach après certaines séances de chamanisme et énergies chez Caroline Loire à Bagnères-de-Bigorre.',
    h1: 'Les Fleurs de Bach, en soutien émotionnel doux',
    intro:
      'Les élixirs floraux du Dr Bach peuvent accompagner l’intégration d’une séance, en prolongement du travail commencé ensemble.',
    image: IMG.salon,
    imageAlt: 'Espace d’accueil du cabinet, cadre doux pour les Fleurs de Bach',
    primaryCta: { label: 'Découvrir le chamanisme', to: '/chamanisme' },
    sections: [
      {
        title: 'Dans mon accompagnement',
        paragraphs: [
          'Après une séance de chamanisme et énergies, j’élabore parfois un mélange personnalisé de Fleurs de Bach pour soutenir la suite du cheminement émotionnel.',
          'La sélection se fait notamment par radiesthésie, en résonance avec ce qui a été travaillé pendant la séance.',
        ],
      },
      {
        title: 'Les élixirs du Dr Edward Bach',
        paragraphs: [
          'Les Fleurs de Bach ont été mises au point dans les années 1930 par le Dr Edward Bach, médecin anglais. Il a décrit 38 élixirs floraux, chacun associé à un état émotionnel : la peur, l’incertitude, la solitude, le découragement, l’hypersensibilité aux autres…',
          'Les élixirs se combinent entre eux en un mélange personnel, adapté à chacun.',
        ],
      },
      {
        title: 'Un prolongement de la séance',
        paragraphs: [
          'Après une séance de chamanisme et énergies, le mélange de Fleurs de Bach accompagne la suite : il soutient en douceur le chemin émotionnel ouvert pendant le soin, au quotidien, chez vous.',
        ],
      },
    ],
  },
  {
    slug: 'hypnose',
    title: 'Hypnose ericksonienne | Caroline Loire, Bagnères-de-Bigorre',
    description:
      'L’hypnose ericksonienne dans le parcours de Caroline Loire, praticienne à Bagnères-de-Bigorre.',
    h1: 'L’hypnose ericksonienne, un outil complémentaire',
    intro:
      'Je me suis formée à l’hypnose ericksonienne. Elle enrichit ma compréhension des états de conscience et de l’accompagnement émotionnel, et vient en soutien des séances que je propose.',
    image: IMG.caroline,
    imageAlt: 'Caroline Loire, praticienne en hypnose ericksonienne à Bagnères-de-Bigorre',
    primaryCta: { label: 'Prendre contact', to: '/contact' },
    sections: [
      {
        title: 'Dans mon parcours',
        paragraphs: [
          'L’hypnose ericksonienne fait partie de mon parcours de formation. Ce qu’elle m’a apporté — l’écoute du langage, la confiance dans le rythme de chacun — se retrouve dans ma façon d’accompagner.',
          'Si vous souhaitez savoir si cet outil peut s’intégrer à un accompagnement, contactez-moi pour en parler simplement.',
        ],
      },
      {
        title: 'L’hypnose ericksonienne, en quelques mots',
        paragraphs: [
          'L’hypnose ericksonienne doit son nom à Milton H. Erickson, psychiatre américain du XXᵉ siècle. Elle s’appuie sur un état de conscience naturel, que chacun connaît — quand on est absorbé par une lecture ou par la route — et sur un langage souple, fait d’images et de métaphores.',
          'Elle respecte le rythme de la personne : on avance avec ses propres ressources, sans rien forcer.',
        ],
      },
      {
        title: 'Ce qu’elle apporte à mes accompagnements',
        paragraphs: [
          'Cette formation nourrit ma façon d’accompagner au cabinet de Bagnères-de-Bigorre : l’attention aux mots employés, aux images qui parlent à chacun, et à la sécurité intérieure nécessaire pour lâcher prise pendant un soin énergétique ou une séance de chamanisme.',
        ],
      },
    ],
  },
];
