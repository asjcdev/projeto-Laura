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

  const DEFAULT_CHILD_NAME = 'Laura Tobias da Cunha';
  const LOWER_PREPOSITIONS = new Set(['da', 'de', 'do', 'das', 'dos', 'e']);

  const KNOWN_NAME_SYLLABLES = {
    LAURA: ['LAU', 'RA'],
    TOBIAS: ['TO', 'BI', 'AS'],
    CUNHA: ['CU', 'NHA'],
    MIGUEL: ['MI', 'GUEL'],
    GABRIEL: ['GA', 'BRI', 'EL'],
    JOÃO: ['JO', 'ÃO'],
    GUILHERME: ['GUI', 'LHER', 'ME'],
    THIAGO: ['THI', 'A', 'GO'],
    TIAGO: ['TI', 'A', 'GO'],
    ARTHUR: ['AR', 'THUR'],
    DAVI: ['DA', 'VI'],
    SOFIA: ['SO', 'FI', 'A'],
    SOPHIA: ['SO', 'PHI', 'A'],
    MARIA: ['MA', 'RI', 'A'],
    CLARA: ['CLA', 'RA'],
    LUCAS: ['LU', 'CAS'],
    PEDRO: ['PE', 'DRO'],
    HENRIQUE: ['HEN', 'RI', 'QUE'],
    ANDRÉ: ['AN', 'DRÉ'],
    ALICE: ['A', 'LI', 'CE'],
    HELENA: ['HE', 'LE', 'NA'],
    CECÍLIA: ['CE', 'CÍ', 'LI', 'A'],
    MANUELA: ['MA', 'NU', 'E', 'LA'],
    JULIA: ['JÚ', 'LI', 'A'],
    JÚLIA: ['JÚ', 'LI', 'A'],
    SILVA: ['SIL', 'VA'],
    SOUZA: ['SOU', 'ZA'],
    SOUSA: ['SOU', 'SA'],
    SANTOS: ['SAN', 'TOS'],
    OLIVEIRA: ['O', 'LI', 'VEI', 'RA'],
    PEREIRA: ['PE', 'REI', 'RA'],
    COSTA: ['COS', 'TA'],
    FERREIRA: ['FER', 'REI', 'RA'],
    ALMEIDA: ['AL', 'MEI', 'DA']
  };

  const INSEPARABLE_PAIRS = new Set([
    'CH', 'LH', 'NH', 'QU', 'GU', 'TH', 'PH',
    'BR', 'CR', 'DR', 'FR', 'GR', 'PR', 'TR', 'VR',
    'BL', 'CL', 'FL', 'GL', 'PL', 'TL'
  ]);

  const DIPHTHONGS = new Set([
    'AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'IU',
    'AE', 'AO', 'OE', 'IA', 'IE', 'IO', 'UA', 'UE', 'UO'
  ]);

  function isVowelChar(ch) {
    return 'AEIOUY'.includes(stripAccentKeepCedilla(ch));
  }

  function formatDisplayName(raw) {
    const cleaned = String(raw || '')
      .replace(/[^A-Za-zÇçÁÀÂÃÉÊÍÓÔÕÚáàâãéêíóôõú\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return null;

    const wordsRaw = cleaned.split(' ').map((part, idx) => {
      const lower = part.toLowerCase();
      if (idx > 0 && LOWER_PREPOSITIONS.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    });

    return {
      fullName: wordsRaw.join(' '),
      firstName: wordsRaw[0],
      wordsRaw
    };
  }

  function syllabifyPortugueseWord(rawWord) {
    const upper = String(rawWord || '')
      .toUpperCase()
      .replace(/[^A-ZÇÁÀÂÃÉÊÍÓÔÕÚ]/g, '');
    if (!upper) return [];
    if (KNOWN_NAME_SYLLABLES[upper]) return KNOWN_NAME_SYLLABLES[upper].slice();
    if (upper.length <= 2) return [upper];

    // Check if there are any vowels; if not, keep as one chunk
    if (!upper.split('').some(isVowelChar)) return [upper];

    const syllables = [];
    let current = '';
    let i = 0;

    while (i < upper.length) {
      const ch = upper[i];
      const next = upper[i + 1] || '';
      const next2 = upper[i + 2] || '';
      current += ch;

      if (isVowelChar(ch)) {
        // Keep genuine falling diphthongs (AI, EI, OI, UI, AU, EU, OU, ÃE, ÃO, ÕE) together
        const pairNorm = stripAccentKeepCedilla(ch) + stripAccentKeepCedilla(next);
        const keepDiphthong =
          next &&
          isVowelChar(next) &&
          ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'AE', 'AO', 'OE'].includes(pairNorm) &&
          !(next === 'Í' || next === 'Ú') &&
          !(next2 && isVowelChar(next2) && ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU'].includes(pairNorm));

        if (keepDiphthong) {
          current += next;
          i += 1;
        } else if (next === 'Ã' || next === 'Õ') {
          // Wait for next char to attach with nasal vowel if needed
        } else if (next && isVowelChar(next)) {
          // Hiatus (e.g. IA, IO, EA, OA, UA) -> split cleanly
          const isQuGu =
            stripAccentKeepCedilla(ch) === 'U' &&
            current.length >= 2 &&
            ['Q', 'G'].includes(current[current.length - 2]);
          if (!isQuGu) {
            syllables.push(current);
            current = '';
            i += 1;
            continue;
          }
        }

        // Look ahead at consonants after vowel nucleus
        const cStart = i + 1;
        let cEnd = cStart;
        while (cEnd < upper.length && !isVowelChar(upper[cEnd])) {
          cEnd += 1;
        }
        const consCount = cEnd - cStart;

        if (cEnd === upper.length) {
          // Trailing consonants attach to current syllable
          current += upper.slice(cStart);
          syllables.push(current);
          current = '';
          break;
        }

        if (consCount === 1) {
          // Single consonant starts next syllable
          syllables.push(current);
          current = '';
        } else if (consCount === 2) {
          const pair = upper.slice(cStart, cEnd);
          if (INSEPARABLE_PAIRS.has(pair)) {
            syllables.push(current);
            current = '';
          } else {
            // Split between consonants (e.g. SIL-VA, SAN-TOS, FER-REIRA)
            current += upper[cStart];
            syllables.push(current);
            current = '';
            i = cStart;
          }
        } else if (consCount >= 3) {
          const lastTwo = upper.slice(cEnd - 2, cEnd);
          const splitAt = INSEPARABLE_PAIRS.has(lastTwo) ? cEnd - 2 : cEnd - 1;
          current += upper.slice(cStart, splitAt);
          syllables.push(current);
          current = '';
          i = splitAt - 1;
        }
      }

      i += 1;
    }

    if (current) {
      if (syllables.length && !current.split('').some(isVowelChar)) {
        syllables[syllables.length - 1] += current;
      } else {
        syllables.push(current);
      }
    }

    return syllables.length ? syllables : [upper];
  }

  function buildWordEntry(rawWord) {
    const upper = rawWord.toUpperCase();
    const sylTexts = syllabifyPortugueseWord(upper);
    return {
      word: upper,
      ttsWord: rawWord,
      syllables: sylTexts.map((txt) => {
        const letters = txt.split('');
        return {
          text: txt,
          letters,
          inputLetters: letters.map(stripAccentKeepCedilla),
          ttsSyllable: txt.toLowerCase()
        };
      })
    };
  }

  function buildNameModes(rawFullName) {
    const parsed = formatDisplayName(rawFullName) || formatDisplayName(DEFAULT_CHILD_NAME);
    const allWords = parsed.wordsRaw.map(buildWordEntry);
    const firstWordEntry = allWords[0];
    const upperFull = parsed.fullName.toUpperCase();
    const upperFirst = parsed.firstName.toUpperCase();

    return {
      fullName: parsed.fullName,
      firstName: parsed.firstName,
      hasMultipleWords: parsed.wordsRaw.length > 1,
      full: {
        id: 'full',
        label: 'Nome Completo',
        display: upperFull,
        introSpeech: `Seu nome é: ${parsed.fullName}. Vamos digitar?`,
        celebrationSpeech: `Parabéns, ${parsed.firstName}! Você escreveu todo o seu nome: ${parsed.fullName}!`,
        words: allWords
      },
      first: {
        id: 'first',
        label: 'Primeiro Nome',
        display: upperFirst,
        introSpeech: `Seu nome é: ${parsed.firstName}. Vamos digitar?`,
        celebrationSpeech: `Parabéns, ${parsed.firstName}! Você escreveu o seu nome: ${parsed.firstName}!`,
        words: [firstWordEntry]
      }
    };
  }

  const NAME_MODES = buildNameModes(DEFAULT_CHILD_NAME);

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
    DEFAULT_CHILD_NAME,
    LETTER_SPEECH,
    KEYBOARD_ROWS,
    stripAccentKeepCedilla,
    formatDisplayName,
    syllabifyPortugueseWord,
    buildNameModes,
    LEVELS: compiled.levels,
    WORDS: compiled.flatWords,
    NAME_MODES,
    SYLLABLE_FAMILIES
  };
})(window);
