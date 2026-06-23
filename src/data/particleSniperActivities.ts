import type { ParticleSniperActivity } from '@/types/learning'

export const dashboardParticleSniperActivity: ParticleSniperActivity = {
  id: 'n5-station-ticket-particle',
  type: 'particle_sniper',
  prompt: 'Choose the particle that marks where the action happens.',
  target: {
    kanji: '駅で切符を買います。',
    hiragana: 'えきできっぷをかいます。',
    romaji: 'eki de kippu o kaimasu.',
    english: 'I buy a ticket at the station.',
  },
  beforeGap: {
    kanji: '駅',
    hiragana: 'えき',
    romaji: 'eki',
    english: 'station',
  },
  afterGap: {
    kanji: '切符を買います。',
    hiragana: 'きっぷをかいます。',
    romaji: 'kippu o kaimasu.',
    english: 'buy a ticket',
  },
  choices: [
    {
      id: 'choice-1',
      particle: 'で',
      romaji: 'de',
      isCorrect: true,
      explanation: 'で marks the place where an action happens, so it fits buying a ticket at the station.',
      feedback: 'Correct!'
    },
    {
      id: 'choice-2',
      particle: 'に',
      romaji: 'ni',
      isCorrect: false,
      explanation: 'に often marks destination or time, but this sentence needs the place where buying happens.',
      feedback: 'Not quite.'
    },
    {
      id: 'choice-3',
      particle: 'を',
      romaji: 'o',
      isCorrect: false,
      explanation: 'を marks the direct object. 切符 already has を, so the station needs a different particle.',
      feedback: 'Not quite.'
    },
  ],
}