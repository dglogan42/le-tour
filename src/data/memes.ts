import type { Locale } from '../i18n/translations';

export interface Meme {
  id: string;
  quote: Record<Locale, string>;
  source: string;
  emoji: string;
  shout?: Record<Locale, string>;
}

export const memes: Meme[] = [
  {
    id: 'allons-y',
    quote: {
      en: 'ALLONS-Y! The Tenth Doctor would absolutely sprint this flat stage.',
      fr: 'ALLONS-Y ! Le Dixième Doctor sprinterait cette étape de plaine, c\'est sûr.',
    },
    source: 'Doctor Who · 10th Doctor',
    emoji: '🧣',
    shout: { en: 'ALLONS-Y!', fr: 'ALLONS-Y !' },
  },
  {
    id: 'asterix',
    quote: {
      en: 'These cyclists are crazy — and they still have the Pyrenees ahead!',
      fr: 'Ils sont fous, ces coureurs — et ils ont encore les Pyrénées devant !',
    },
    source: 'Astérix',
    emoji: '🛡️',
  },
  {
    id: 'sacre-bleu',
    quote: {
      en: 'Sacré bleu! That climb was steeper than my morning espresso.',
      fr: 'Sacré bleu ! Cette montée était plus raide que mon expresso du matin.',
    },
    source: 'Classic French exclamation',
    emoji: '☕',
    shout: { en: 'SACRÉ BLEU!', fr: 'SACRÉ BLEU !' },
  },
  {
    id: 'hon-hon',
    quote: {
      en: 'Hon hon hon — the peloton approaches, baguettes optional.',
      fr: 'Hon hon hon — le peloton approche, baguettes non incluses.',
    },
    source: 'Internet French stereotype',
    emoji: '🥖',
  },
  {
    id: 'omelette',
    quote: {
      en: 'Omelette du fromage… but make it 180 kilometres in the sun.',
      fr: 'Omelette du fromage… mais en 180 kilomètres sous le soleil.',
    },
    source: 'Dexter\'s Laboratory',
    emoji: '🧀',
  },
  {
    id: 'oh-lala',
    quote: {
      en: 'Oh là là — Pogačar attacks again! The French crowd gasps in unison.',
      fr: 'Oh là là — Pogačar attaque encore ! Toute la France retient son souffle.',
    },
    source: 'Every French commentator ever',
    emoji: '😮',
    shout: { en: 'OH LÀ LÀ!', fr: 'OH LÀ LÀ !' },
  },
  {
    id: 'magnifique',
    quote: {
      en: 'Magnifique! Even the pigeons on the Champs-Élysées are impressed.',
      fr: 'Magnifique ! Même les pigeons des Champs-Élysées sont impressionnés.',
    },
    source: 'Tour de France TV',
    emoji: '✨',
    shout: { en: 'MAGNIFIQUE!', fr: 'MAGNIFIQUE !' },
  },
  {
    id: 'zut-alors',
    quote: {
      en: 'Zut alors — the yellow jersey just vanished into a breakaway!',
      fr: 'Zut alors — le maillot jaune vient de filer dans une échappée !',
    },
    source: 'Comic book French',
    emoji: '💨',
  },
  {
    id: 'i-am-yellow',
    quote: {
      en: 'I am… the Maillot Jaune. Allons-y to Paris!',
      fr: 'Je suis… le Maillot Jaune. Allons-y jusqu\'à Paris !',
    },
    source: 'Doctor Who × Le Tour',
    emoji: '🟡',
    shout: { en: 'ALLONS-Y!', fr: 'ALLONS-Y !' },
  },
  {
    id: 'rendez-vous',
    quote: {
      en: 'C\'était un rendez-vous — if the stage finish were at 200 km/h through Paris.',
      fr: 'C\'était un rendez-vous — si l\'arrivée d\'étape se faisait à 200 km/h dans Paris.',
    },
    source: 'Claude Lelouch, 1976',
    emoji: '🏎️',
  },
  {
    id: 'ratatouille',
    quote: {
      en: 'Anyone can cook — anyone can climb Alpe d\'Huez. Probably.',
      fr: 'Tout le monde peut cuisiner — tout le monde peut grimper l\'Alpe d\'Huez. Probablement.',
    },
    source: 'Ratatouille',
    emoji: '🐀',
  },
  {
    id: 'je-ne-sais',
    quote: {
      en: 'Je ne sais quoi… but the yellow jersey definitely has it.',
      fr: 'Je ne sais quoi… mais le maillot jaune l\'a, c\'est certain.',
    },
    source: 'Le Tour existentialism',
    emoji: '🤷',
  },
];

export const allonsYMeme = memes.find((m) => m.id === 'allons-y')!;

export function getMemeQuote(meme: Meme, locale: Locale): string {
  return meme.quote[locale];
}

export function getMemeShout(meme: Meme, locale: Locale): string {
  return meme.shout?.[locale] ?? meme.quote[locale].split('—')[0].split('!')[0] + '!';
}