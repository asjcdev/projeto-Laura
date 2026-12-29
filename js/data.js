(function (global) {
  'use strict';

  const LETTER_SPEECH = {
    A: 'á',
    B: 'bê',
    C: 'cê',
    D: 'dê',
    E: 'é',
    F: 'éfe',
    G: 'gê',
    H: 'agá',
    I: 'i',
    J: 'jóta',
    K: 'cá',
    L: 'éle',
    M: 'ême',
    N: 'êne',
    O: 'ó',
    P: 'pê',
    Q: 'quê',
    R: 'érre',
    S: 'ésse',
    T: 'tê',
    U: 'u',
    V: 'vê',
    W: 'dáblio',
    X: 'xis',
    Y: 'ípsilon',
    Z: 'zê',
    Ç: 'cê cedilha'
  };

  const KEYBOARD_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ç'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  const ACCENT_MAP = {
    Á: 'A', À: 'A', Â: 'A', Ã: 'A',
    É: 'E', Ê: 'E',
    Í: 'I',
    Ó: 'O', Ô: 'O', Õ: 'O',
    Ú: 'U'
  };

  function stripAccentKeepCedilla(ch) {
    const upper = String(ch || '').toUpperCase();
    return ACCENT_MAP[upper] || upper;
  }

  function defaultSyllableTts(sylText) {
    return String(sylText || '').toLowerCase();
  }

  function compileLevels(rawLevels) {
    const levels = [];
    const flatWords = [];

    (rawLevels || []).forEach((rawLvl) => {
      const groups = (rawLvl.groups || []).map((rawGrp) => {
        const words = (rawGrp.words || []).map((tuple, wIdx) => {
          const [word, hyphenated, art, position, targetSylIdx, ttsCsv, ttsWord] = tuple;
          const sylTexts = hyphenated.split('-');
          const ttsParts = ttsCsv ? ttsCsv.split('-') : [];
          const id = `${rawLvl.id}_${rawGrp.id.toLowerCase()}_${word.toLowerCase()}_${wIdx}`;

          const syllables = sylTexts.map((txt, sIdx) => {
            const letters = txt.split('');
            const inputLetters = letters.map(stripAccentKeepCedilla);
            const ttsSyllable = ttsParts[sIdx] ? ttsParts[sIdx].trim() : defaultSyllableTts(txt);
            return {
              text: txt,
              letters,
              inputLetters,
              ttsSyllable
            };
          });

          const wordObj = {
            id,
            word,
            ttsWord: ttsWord || word.toLowerCase(),
            level: rawLvl.level,
            levelId: rawLvl.id,
            groupId: rawGrp.id,
            groupLabel: rawGrp.label,
            isVowelLevel: Boolean(rawLvl.isVowelLevel),
            position: position || 'inicio',
            targetSylIdx: typeof targetSylIdx === 'number' ? targetSylIdx : 0,
            art: art || '⭐',
            color: rawLvl.color || '#FF6B8B',
            syllables
          };
          flatWords.push(wordObj);
          return wordObj;
        });

        return {
          id: rawGrp.id,
          label: rawGrp.label,
          words
        };
      });

      levels.push({
        level: rawLvl.level,
        id: rawLvl.id,
        title: rawLvl.title,
        shortLabel: rawLvl.shortLabel,
        color: rawLvl.color,
        isVowelLevel: Boolean(rawLvl.isVowelLevel),
        groups
      });
    });

    return { levels, flatWords };
  }

  const compiled = compileLevels(global.LauraCurriculumLevels || []);

  const NAME_MODES = {
    full: {
      id: 'full',
      label: 'Nome Completo',
      display: 'LAURA TOBIAS DA CUNHA',
      introSpeech: 'Seu nome é: Laura Tobias da Cunha. Vamos digitar?',
      celebrationSpeech: 'Parabéns, Laura! Você escreveu todo o seu nome: Laura Tobias da Cunha!',
      words: [
        {
          word: 'LAURA',
          ttsWord: 'Laura',
          syllables: [
            { text: 'LAU', letters: ['L', 'A', 'U'], inputLetters: ['L', 'A', 'U'], ttsSyllable: 'lau' },
            { text: 'RA', letters: ['R', 'A'], inputLetters: ['R', 'A'], ttsSyllable: 'rá' }
          ]
        },
        {
          word: 'TOBIAS',
          ttsWord: 'Tobias',
          syllables: [
            { text: 'TO', letters: ['T', 'O'], inputLetters: ['T', 'O'], ttsSyllable: 'tô', vowelTts: 'ô' },
            { text: 'BI', letters: ['B', 'I'], inputLetters: ['B', 'I'], ttsSyllable: 'bí' },
            { text: 'AS', letters: ['A', 'S'], inputLetters: ['A', 'S'], ttsSyllable: 'as' }
          ]
        },
        {
          word: 'DA',
          ttsWord: 'da',
          syllables: [
            { text: 'DA', letters: ['D', 'A'], inputLetters: ['D', 'A'], ttsSyllable: 'dá' }
          ]
        },
        {
          word: 'CUNHA',
          ttsWord: 'Cunha',
          syllables: [
            { text: 'CU', letters: ['C', 'U'], inputLetters: ['C', 'U'], ttsSyllable: 'cú' },
            { text: 'NHA', letters: ['N', 'H', 'A'], inputLetters: ['N', 'H', 'A'], ttsSyllable: 'nhá' }
          ]
        }
      ]
    },
    first: {
      id: 'first',
      label: 'Primeiro Nome',
      display: 'LAURA',
      introSpeech: 'Seu nome é: Laura. Vamos digitar?',
      celebrationSpeech: 'Parabéns, Laura! Você escreveu o seu nome: Laura!',
      words: [
        {
          word: 'LAURA',
          ttsWord: 'Laura',
          syllables: [
            { text: 'LAU', letters: ['L', 'A', 'U'], inputLetters: ['L', 'A', 'U'], ttsSyllable: 'lau' },
            { text: 'RA', letters: ['R', 'A'], inputLetters: ['R', 'A'], ttsSyllable: 'rá' }
          ]
        }
      ]
    }
  };

  const SYLLABLE_FAMILIES = [
    {
      consonant: 'B',
      color: '#FF6B8B',
      syllables: [
        { text: 'BA', letters: ['B', 'A'], inputLetters: ['B', 'A'], ttsSyllable: 'bá', vowelTts: 'á', example: 'Bala', emoji: '🍬' },
        { text: 'BE', letters: ['B', 'E'], inputLetters: ['B', 'E'], ttsSyllable: 'bé', vowelTts: 'é', example: 'Bebê', emoji: '👶' },
        { text: 'BI', letters: ['B', 'I'], inputLetters: ['B', 'I'], ttsSyllable: 'bí', vowelTts: 'i', example: 'Bico', emoji: '🐤' },
        { text: 'BO', letters: ['B', 'O'], inputLetters: ['B', 'O'], ttsSyllable: 'bó', vowelTts: 'ó', example: 'Bola', emoji: '⚽' },
        { text: 'BU', letters: ['B', 'U'], inputLetters: ['B', 'U'], ttsSyllable: 'bú', vowelTts: 'u', example: 'Bule', emoji: '🫖' }
      ]
    },
    {
      consonant: 'C',
      color: '#4CC9F0',
      syllables: [
        { text: 'CA', letters: ['C', 'A'], inputLetters: ['C', 'A'], ttsSyllable: 'cá', vowelTts: 'á', example: 'Casa', emoji: '🏠' },
        { text: 'CE', letters: ['C', 'E'], inputLetters: ['C', 'E'], ttsSyllable: 'sê', vowelTts: 'ê', example: 'Cenoura', emoji: '🥕' },
        { text: 'CI', letters: ['C', 'I'], inputLetters: ['C', 'I'], ttsSyllable: 'sí', vowelTts: 'i', example: 'Cisne', emoji: '🦢' },
        { text: 'CO', letters: ['C', 'O'], inputLetters: ['C', 'O'], ttsSyllable: 'có', vowelTts: 'ó', example: 'Copo', emoji: '🥤' },
        { text: 'CU', letters: ['C', 'U'], inputLetters: ['C', 'U'], ttsSyllable: 'cú', vowelTts: 'u', example: 'Cubo', emoji: '🧊' }
      ]
    },
    {
      consonant: 'D',
      color: '#7B61FF',
      syllables: [
        { text: 'DA', letters: ['D', 'A'], inputLetters: ['D', 'A'], ttsSyllable: 'dá', vowelTts: 'á', example: 'Dado', emoji: '🎲' },
        { text: 'DE', letters: ['D', 'E'], inputLetters: ['D', 'E'], ttsSyllable: 'dê', vowelTts: 'ê', example: 'Dedo', emoji: '☝️' },
        { text: 'DI', letters: ['D', 'I'], inputLetters: ['D', 'I'], ttsSyllable: 'dí', vowelTts: 'i', example: 'Dino', emoji: '🦕' },
        { text: 'DO', letters: ['D', 'O'], inputLetters: ['D', 'O'], ttsSyllable: 'dô', vowelTts: 'ô', example: 'Doce', emoji: '🧁' },
        { text: 'DU', letters: ['D', 'U'], inputLetters: ['D', 'U'], ttsSyllable: 'dú', vowelTts: 'u', example: 'Duende', emoji: '🧝' }
      ]
    },
    {
      consonant: 'F',
      color: '#FF70A6',
      syllables: [
        { text: 'FA', letters: ['F', 'A'], inputLetters: ['F', 'A'], ttsSyllable: 'fá', vowelTts: 'á', example: 'Fada', emoji: '🧚' },
        { text: 'FE', letters: ['F', 'E'], inputLetters: ['F', 'E'], ttsSyllable: 'fé', vowelTts: 'é', example: 'Feliz', emoji: '😊' },
        { text: 'FI', letters: ['F', 'I'], inputLetters: ['F', 'I'], ttsSyllable: 'fí', vowelTts: 'i', example: 'Fita', emoji: '🎀' },
        { text: 'FO', letters: ['F', 'O'], inputLetters: ['F', 'O'], ttsSyllable: 'fó', vowelTts: 'ó', example: 'Foca', emoji: '🦭' },
        { text: 'FU', letters: ['F', 'U'], inputLetters: ['F', 'U'], ttsSyllable: 'fú', vowelTts: 'u', example: 'Funil', emoji: '✨' }
      ]
    },
    {
      consonant: 'G',
      color: '#FF9F1C',
      syllables: [
        { text: 'GA', letters: ['G', 'A'], inputLetters: ['G', 'A'], ttsSyllable: 'gá', vowelTts: 'á', example: 'Gato', emoji: '🐱' },
        { text: 'GE', letters: ['G', 'E'], inputLetters: ['G', 'E'], ttsSyllable: 'gê', vowelTts: 'ê', example: 'Gelo', emoji: '🧊' },
        { text: 'GI', letters: ['G', 'I'], inputLetters: ['G', 'I'], ttsSyllable: 'gí', vowelTts: 'i', example: 'Girafa', emoji: '🦒' },
        { text: 'GO', letters: ['G', 'O'], inputLetters: ['G', 'O'], ttsSyllable: 'gô', vowelTts: 'ô', example: 'Gota', emoji: '💧' },
        { text: 'GU', letters: ['G', 'U'], inputLetters: ['G', 'U'], ttsSyllable: 'gú', vowelTts: 'u', example: 'Gude', emoji: '🔮' }
      ]
    },
    {
      consonant: 'L',
      color: '#2EC4B6',
      syllables: [
        { text: 'LA', letters: ['L', 'A'], inputLetters: ['L', 'A'], ttsSyllable: 'lá', vowelTts: 'á', example: 'Laura', emoji: '👧' },
        { text: 'LE', letters: ['L', 'E'], inputLetters: ['L', 'E'], ttsSyllable: 'lê', vowelTts: 'ê', example: 'Leão', emoji: '🦁' },
        { text: 'LI', letters: ['L', 'I'], inputLetters: ['L', 'I'], ttsSyllable: 'lí', vowelTts: 'i', example: 'Livro', emoji: '📖' },
        { text: 'LO', letters: ['L', 'O'], inputLetters: ['L', 'O'], ttsSyllable: 'lô', vowelTts: 'ô', example: 'Lobo', emoji: '🐺' },
        { text: 'LU', letters: ['L', 'U'], inputLetters: ['L', 'U'], ttsSyllable: 'lú', vowelTts: 'u', example: 'Lua', emoji: '🌙' }
      ]
    },
    {
      consonant: 'M',
      color: '#E76F51',
      syllables: [
        { text: 'MA', letters: ['M', 'A'], inputLetters: ['M', 'A'], ttsSyllable: 'má', vowelTts: 'á', example: 'Mala', emoji: '🧳' },
        { text: 'ME', letters: ['M', 'E'], inputLetters: ['M', 'E'], ttsSyllable: 'mê', vowelTts: 'ê', example: 'Mesa', emoji: '🪑' },
        { text: 'MI', letters: ['M', 'I'], inputLetters: ['M', 'I'], ttsSyllable: 'mí', vowelTts: 'i', example: 'Miau', emoji: '😺' },
        { text: 'MO', letters: ['M', 'O'], inputLetters: ['M', 'O'], ttsSyllable: 'mô', vowelTts: 'ô', example: 'Mola', emoji: '🌀' },
        { text: 'MU', letters: ['M', 'U'], inputLetters: ['M', 'U'], ttsSyllable: 'mú', vowelTts: 'u', example: 'Muro', emoji: '🧱' }
      ]
    },
    {
      consonant: 'N',
      color: '#4895EF',
      syllables: [
        { text: 'NA', letters: ['N', 'A'], inputLetters: ['N', 'A'], ttsSyllable: 'ná', vowelTts: 'á', example: 'Navio', emoji: '🚢' },
        { text: 'NE', letters: ['N', 'E'], inputLetters: ['N', 'E'], ttsSyllable: 'né', vowelTts: 'é', example: 'Neve', emoji: '❄️' },
        { text: 'NI', letters: ['N', 'I'], inputLetters: ['N', 'I'], ttsSyllable: 'ní', vowelTts: 'i', example: 'Ninho', emoji: '🪺' },
        { text: 'NO', letters: ['N', 'O'], inputLetters: ['N', 'O'], ttsSyllable: 'nó', vowelTts: 'ó', example: 'Nota', emoji: '🎵' },
        { text: 'NU', letters: ['N', 'U'], inputLetters: ['N', 'U'], ttsSyllable: 'nú', vowelTts: 'u', example: 'Nuvem', emoji: '☁️' }
      ]
    },
    {
      consonant: 'P',
      color: '#F4A261',
      syllables: [
        { text: 'PA', letters: ['P', 'A'], inputLetters: ['P', 'A'], ttsSyllable: 'pá', vowelTts: 'á', example: 'Pato', emoji: '🦆' },
        { text: 'PE', letters: ['P', 'E'], inputLetters: ['P', 'E'], ttsSyllable: 'pé', vowelTts: 'é', example: 'Pena', emoji: '🪶' },
        { text: 'PI', letters: ['P', 'I'], inputLetters: ['P', 'I'], ttsSyllable: 'pí', vowelTts: 'i', example: 'Pipa', emoji: '🪁' },
        { text: 'PO', letters: ['P', 'O'], inputLetters: ['P', 'O'], ttsSyllable: 'pó', vowelTts: 'ó', example: 'Pote', emoji: '🫙' },
        { text: 'PU', letters: ['P', 'U'], inputLetters: ['P', 'U'], ttsSyllable: 'pú', vowelTts: 'u', example: 'Pulo', emoji: '🦘' }
      ]
    },
    {
      consonant: 'S',
      color: '#52B788',
      syllables: [
        { text: 'SA', letters: ['S', 'A'], inputLetters: ['S', 'A'], ttsSyllable: 'sá', vowelTts: 'á', example: 'Sapo', emoji: '🐸' },
        { text: 'SE', letters: ['S', 'E'], inputLetters: ['S', 'E'], ttsSyllable: 'sê', vowelTts: 'ê', example: 'Selo', emoji: '💌' },
        { text: 'SI', letters: ['S', 'I'], inputLetters: ['S', 'I'], ttsSyllable: 'sí', vowelTts: 'i', example: 'Sino', emoji: '🔔' },
        { text: 'SO', letters: ['S', 'O'], inputLetters: ['S', 'O'], ttsSyllable: 'só', vowelTts: 'ó', example: 'Sol', emoji: '☀️' },
        { text: 'SU', letters: ['S', 'U'], inputLetters: ['S', 'U'], ttsSyllable: 'sú', vowelTts: 'u', example: 'Suco', emoji: '🧃' }
      ]
    },
    {
      consonant: 'T',
      color: '#00BBF9',
      syllables: [
        { text: 'TA', letters: ['T', 'A'], inputLetters: ['T', 'A'], ttsSyllable: 'tá', vowelTts: 'á', example: 'Tatu', emoji: '🐾' },
        { text: 'TE', letters: ['T', 'E'], inputLetters: ['T', 'E'], ttsSyllable: 'tê', vowelTts: 'ê', example: 'Teto', emoji: '🏡' },
        { text: 'TI', letters: ['T', 'I'], inputLetters: ['T', 'I'], ttsSyllable: 'tí', vowelTts: 'i', example: 'Tigre', emoji: '🐯' },
        { text: 'TO', letters: ['T', 'O'], inputLetters: ['T', 'O'], ttsSyllable: 'tô', vowelTts: 'ô', example: 'Tomate', emoji: '🍅' },
        { text: 'TU', letters: ['T', 'U'], inputLetters: ['T', 'U'], ttsSyllable: 'tú', vowelTts: 'u', example: 'Tucano', emoji: '🦜' }
      ]
    },
    {
      consonant: 'V',
      color: '#EF476F',
      syllables: [
        { text: 'VA', letters: ['V', 'A'], inputLetters: ['V', 'A'], ttsSyllable: 'vá', vowelTts: 'á', example: 'Vaca', emoji: '🐄' },
        { text: 'VE', letters: ['V', 'E'], inputLetters: ['V', 'E'], ttsSyllable: 'vê', vowelTts: 'ê', example: 'Vela', emoji: '🕯️' },
        { text: 'VI', letters: ['V', 'I'], inputLetters: ['V', 'I'], ttsSyllable: 'ví', vowelTts: 'i', example: 'Violão', emoji: '🎸' },
        { text: 'VO', letters: ['V', 'O'], inputLetters: ['V', 'O'], ttsSyllable: 'vô', vowelTts: 'ô', example: 'Vovô', emoji: '👴' },
        { text: 'VU', letters: ['V', 'U'], inputLetters: ['V', 'U'], ttsSyllable: 'vú', vowelTts: 'u', example: 'Vulcão', emoji: '🌋' }
      ]
    }
  ];

  global.LauraData = {
    LETTER_SPEECH,
    KEYBOARD_ROWS,
    stripAccentKeepCedilla,
    LEVELS: compiled.levels,
    WORDS: compiled.flatWords,
    NAME_MODES,
    SYLLABLE_FAMILIES
  };
})(window);
