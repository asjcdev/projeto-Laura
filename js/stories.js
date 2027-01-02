(function (global) {
  'use strict';

  const stripAccent =
    global.LauraData && typeof global.LauraData.stripAccentKeepCedilla === 'function'
      ? global.LauraData.stripAccentKeepCedilla
      : (ch) =>
          String(ch || '')
            .toUpperCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace('C', 'C');

  function stripKeepCedilla(ch) {
    const upper = String(ch || '').toUpperCase();
    if (upper === 'Ç') return 'Ç';
    return stripAccent(upper);
  }

  function compileMagicWord(tuple) {
    const [word, hyphenated, ttsCsv] = tuple;
    const sylTexts = hyphenated.split('-');
    const ttsParts = ttsCsv ? ttsCsv.split('-') : [];
    const syllables = sylTexts.map((txt, idx) => {
      const letters = txt.split('');
      return {
        text: txt,
        letters,
        inputLetters: letters.map(stripKeepCedilla),
        ttsSyllable: ttsParts[idx] ? ttsParts[idx].trim() : txt.toLowerCase()
      };
    });
    return {
      word,
      ttsWord: word.toLowerCase(),
      syllables
    };
  }

  function compileSentence(sentence) {
    const clean = String(sentence || '').trim().toUpperCase();
    const wordsRaw = clean.split(/\s+/).filter(Boolean);
    const flatInputLetters = [];
    const words = wordsRaw.map((w) => {
      const letters = w.split('');
      const items = letters.map((ch) => {
        const input = stripKeepCedilla(ch);
        const index = flatInputLetters.length;
        flatInputLetters.push(input);
        return { ch, input, index };
      });
      return { text: w, items };
    });
    return {
      text: clean,
      ttsText: clean.toLowerCase(),
      words,
      flatInputLetters
    };
  }

  const RAW_STORIES = [
    {
      id: 'chapeuzinho',
      title: 'Chapeuzinho Vermelho',
      emoji: '🧺',
      subtitle: 'Uma aventura na floresta para visitar a vovó!',
      accentColor: '#E63946',
      bgGradient: 'linear-gradient(135deg, #FFF0F3 0%, #FFE0E6 100%)',
      pages: [
        {
          id: 'chapeuzinho_p1',
          emoji: '🧺',
          narration:
            'Era uma vez uma menina muito fofa chamada Chapeuzinho Vermelho. Um dia, a mamãe fez um bolo bem gostoso para levar até a casa da vovó.',
          magicWordRaw: ['BOLO', 'BO-LO', 'bó-lô'],
          shortSentence: 'A MAMÃE FEZ BOLO'
        },
        {
          id: 'chapeuzinho_p2',
          emoji: '🌳',
          narration:
            'A menina pegou a cesta com doces e foi caminhando alegremente pela mata cheia de flores coloridas e passarinhos cantando.',
          magicWordRaw: ['MATA', 'MA-TA', 'má-tá'],
          shortSentence: 'ELA FOI PELA MATA'
        },
        {
          id: 'chapeuzinho_p3',
          emoji: '🐺',
          narration:
            'No meio do caminho, apareceu um lobo esperto. Ele olhou para a menina e perguntou onde morava a vovó.',
          magicWordRaw: ['LOBO', 'LO-BO', 'lô-bô'],
          shortSentence: 'O LOBO VIU A MENINA'
        },
        {
          id: 'chapeuzinho_p4',
          emoji: '👵',
          narration:
            'Quando Chapeuzinho chegou, um caçador amigo ajudou a espantar o lobo. A vovó deu um abraço apertado e ficou muito bem!',
          magicWordRaw: ['VOVÓ', 'VO-VÓ', 'vô-vó'],
          shortSentence: 'A VOVÓ FICOU BEM'
        },
        {
          id: 'chapeuzinho_p5',
          emoji: '🏡',
          narration:
            'Todos lancharam juntos na casa da vovó, com bolo quentinho e muitas risadas. E Chapeuzinho prometeu sempre ouvir a mamãe!',
          magicWordRaw: ['CASA', 'CA-SA', 'cá-zá'],
          shortSentence: 'TODOS NA CASA DA VOVÓ'
        }
      ]
    },
    {
      id: 'branca',
      title: 'Branca de Neve',
      emoji: '🍎',
      subtitle: 'A princesa gentil e seus sete amigos da floresta!',
      accentColor: '#D62828',
      bgGradient: 'linear-gradient(135deg, #FFF5F5 0%, #FFE3E3 100%)',
      pages: [
        {
          id: 'branca_p1',
          emoji: '❄️',
          narration:
            'Num castelo bem distante vivia uma princesa com a pele branquinha como a neve. Todos amavam seu sorriso doce e seu coração bondoso.',
          magicWordRaw: ['NEVE', 'NE-VE', 'né-vê'],
          shortSentence: 'BRANCA DE NEVE ERA DOCE'
        },
        {
          id: 'branca_p2',
          emoji: '👑',
          narration:
            'O espelho mágico disse que Branca de Neve era a pessoa mais gentil e mais bela de todo o reino. A rainha ficou com muita inveja!',
          magicWordRaw: ['REINO', 'REI-NO', 'rêi-nô'],
          shortSentence: 'A MAIS BELA DO REINO'
        },
        {
          id: 'branca_p3',
          emoji: '🏡',
          narration:
            'Para ficar em segurança, a princesa correu pela floresta e encontrou uma casinha pequenininha onde moravam sete anões muito alegres.',
          magicWordRaw: ['SETE', 'SE-TE', 'sé-tê'],
          shortSentence: 'ELA VIU SETE ANÕES'
        },
        {
          id: 'branca_p4',
          emoji: '🍎',
          narration:
            'Um dia, a rainha disfarçada ofereceu uma maçã vermelhinha e brilhante. Sem desconfiar, Branca de Neve mordeu e caiu num sono profundo.',
          magicWordRaw: ['MAÇÃ', 'MA-ÇÃ', 'má-sã'],
          shortSentence: 'ELA COMEU A MAÇÃ'
        },
        {
          id: 'branca_p5',
          emoji: '💖',
          narration:
            'Logo depois, um príncipe gentil chegou com muito carinho e quebrou o feitiço. Branca de Neve acordou feliz com o amor verdadeiro!',
          magicWordRaw: ['AMOR', 'A-MOR', 'á-môr'],
          shortSentence: 'VIVA O AMOR VERDADEIRO'
        }
      ]
    },
    {
      id: 'porquinhos',
      title: 'Os Três Porquinhos',
      emoji: '🐷',
      subtitle: 'Três irmãos aprendem o valor do capricho!',
      accentColor: '#F77F00',
      bgGradient: 'linear-gradient(135deg, #FFF8EC 0%, #FFE9C8 100%)',
      pages: [
        {
          id: 'porquinhos_p1',
          emoji: '🐷',
          narration:
            'Era uma vez três irmãos muito divertidos. Cada porco decidiu construir a sua própria casinha para morar com segurança e alegria.',
          magicWordRaw: ['PORCO', 'POR-CO', 'pôr-cô'],
          shortSentence: 'OS TRÊS PORCOS IRMÃOS'
        },
        {
          id: 'porquinhos_p2',
          emoji: '🌾',
          narration:
            'O primeiro porquinho queria brincar logo, então montou uma casa de palha bem leve. Quando o lobo soprou forte, a palha voou!',
          magicWordRaw: ['PALHA', 'PA-LHA', 'pá-lhá'],
          shortSentence: 'CASA DE PALHA LEVE'
        },
        {
          id: 'porquinhos_p3',
          emoji: '🪵',
          narration:
            'O segundo porquinho fez uma casa de galho e madeira. Ele terminou rapidinho, mas o sopro do lobo também derrubou a casinha.',
          magicWordRaw: ['GALHO', 'GA-LHO', 'gá-lhô'],
          shortSentence: 'CASA DE GALHO E PAU'
        },
        {
          id: 'porquinhos_p4',
          emoji: '🧱',
          narration:
            'O terceiro porquinho trabalhou com muita paciência e construiu uma casa de tijolo bem forte. O lobo soprou, soprou, mas ela não caiu!',
          magicWordRaw: ['TIJOLO', 'TI-JO-LO', 'tí-jô-lô'],
          shortSentence: 'CASA DE TIJOLO FORTE'
        },
        {
          id: 'porquinhos_p5',
          emoji: '🎉',
          narration:
            'Os três irmãos se abraçaram bem protegidos dentro da casinha firme. Depois que o lobo foi embora, eles fizeram uma linda festa!',
          magicWordRaw: ['FESTA', 'FES-TA', 'fés-tá'],
          shortSentence: 'ELES FIZERAM FESTA'
        }
      ]
    },
    {
      id: 'joao_maria',
      title: 'João e Maria',
      emoji: '🍬',
      subtitle: 'Coragem e união numa casinha cheia de doces!',
      accentColor: '#9B5DE5',
      bgGradient: 'linear-gradient(135deg, #F6F0FF 0%, #E7D8FF 100%)',
      pages: [
        {
          id: 'joao_maria_p1',
          emoji: '👧',
          narration:
            'João e Maria eram dois irmãos muito unidos que viviam perto de uma grande floresta. Eles gostavam muito de passear juntos de mãos dadas.',
          magicWordRaw: ['IRMÃOS', 'IR-MÃOS', 'ír-mãos'],
          shortSentence: 'JOÃO E MARIA IRMÃOS'
        },
        {
          id: 'joao_maria_p2',
          emoji: '🪨',
          narration:
            'Bem espertinho, João guardou pedrinhas brancas no bolso e jogou uma pedra a cada passo para lembrar o caminho de volta para casa.',
          magicWordRaw: ['PEDRA', 'PE-DRA', 'pé-drá'],
          shortSentence: 'JOÃO JOGOU PEDRA'
        },
        {
          id: 'joao_maria_p3',
          emoji: '🍬',
          narration:
            'Caminhando entre as árvores, eles encontraram uma casinha mágica todinha feita de doce, com telhado de biscoito e paredes de chocolate!',
          magicWordRaw: ['DOCE', 'DO-CE', 'dô-sê'],
          shortSentence: 'UMA CASA DE DOCE'
        },
        {
          id: 'joao_maria_p4',
          emoji: '✨',
          narration:
            'Uma bruxa malvada morava lá, mas João e Maria usaram a inteligência e a coragem juntos para escapar bem depressa daquela armadilha.',
          magicWordRaw: ['BRUXA', 'BRU-XA', 'brú-xá'],
          shortSentence: 'MARIA VENCEU A BRUXA'
        },
        {
          id: 'joao_maria_p5',
          emoji: '👨‍👧‍👦',
          narration:
            'Com a ajuda das pedrinhas brilhando sob a lua, os dois voltaram para o papai, que os recebeu com o abraço mais gostoso do mundo!',
          magicWordRaw: ['PAPAI', 'PA-PAI', 'pá-pái'],
          shortSentence: 'VOLTARAM PARA O PAPAI'
        }
      ]
    },
    {
      id: 'patinho',
      title: 'O Patinho Feio',
      emoji: '🦢',
      subtitle: 'Uma história linda sobre crescer e se amar!',
      accentColor: '#2EC4B6',
      bgGradient: 'linear-gradient(135deg, #ECFCFA 0%, #CFF5F0 100%)',
      pages: [
        {
          id: 'patinho_p1',
          emoji: '🥚',
          narration:
            'Na fazenda, a mamãe pata chocou seus ovinhos com muito amor. Um dia, de um ovo bem grandão nasceu um filhotinho diferente dos irmãos.',
          magicWordRaw: ['OVO', 'O-VO', 'ô-vô'],
          shortSentence: 'NASCEU DE UM OVO'
        },
        {
          id: 'patinho_p2',
          emoji: '🐥',
          narration:
            'Os outros bichinhos zombavam da aparência dele, e o pequeno pato ficou bem triste. Ele só queria encontrar amigos de verdade.',
          magicWordRaw: ['PATO', 'PA-TO', 'pá-tô'],
          shortSentence: 'O PATO FICOU TRISTE'
        },
        {
          id: 'patinho_p3',
          emoji: '🧣',
          narration:
            'Ele caminhou por muitos campos e passou pelo frio de vários dias, mas nunca desistiu de acreditar que dias alegres iam chegar.',
          magicWordRaw: ['FRIO', 'FRI-O', 'frí-ô'],
          shortSentence: 'PASSOU O FRIO DO DIA'
        },
        {
          id: 'patinho_p4',
          emoji: '💧',
          narration:
            'Quando a primavera chegou, ele parou perto de um lago azul bem calmo. Ao olhar seu reflexo na água, levou um susto maravilhoso!',
          magicWordRaw: ['LAGO', 'LA-GO', 'lá-gô'],
          shortSentence: 'OLHOU NO LAGO AZUL'
        },
        {
          id: 'patinho_p5',
          emoji: '🦢',
          narration:
            'Ele não era feio coisa nenhuma: tinha virado um lindo cisne branco e elegante! E encontrou uma família que o amou para sempre.',
          magicWordRaw: ['CISNE', 'CIS-NE', 'sís-nê'],
          shortSentence: 'ELE ERA UM CISNE'
        }
      ]
    },
    {
      id: 'cachinhos',
      title: 'Cachinhos Dourados',
      emoji: '🐻',
      subtitle: 'Uma visita curiosa à casa da família urso!',
      accentColor: '#E09F3E',
      bgGradient: 'linear-gradient(135deg, #FFF9EB 0%, #FFEAC2 100%)',
      pages: [
        {
          id: 'cachinhos_p1',
          emoji: '🐻',
          narration:
            'Numa linda cabana viviam o papai urso, a mamãe ursa e o pequeno ursinho. Enquanto saíram para passear, Cachinhos Dourados apareceu por lá.',
          magicWordRaw: ['URSO', 'UR-SO', 'úr-sô'],
          shortSentence: 'A FAMÍLIA DO URSO'
        },
        {
          id: 'cachinhos_p2',
          emoji: '🍲',
          narration:
            'A mesa tinha três tigelas cheirosas. A menina provou a sopa grande, depois a média, e adorou a sopa do ursinho, que estava morninha!',
          magicWordRaw: ['SOPA', 'SO-PA', 'sô-pá'],
          shortSentence: 'ELA PROVOU A SOPA'
        },
        {
          id: 'cachinhos_p3',
          emoji: '🪑',
          narration:
            'Com a barriguinha cheia, Cachinhos foi descansar. Ela sentou no banco maior, depois no médio, e achou o banquinho pequeno perfeito!',
          magicWordRaw: ['BANCO', 'BAN-CO', 'bãn-cô'],
          shortSentence: 'SENTOU NO BANCO'
        },
        {
          id: 'cachinhos_p4',
          emoji: '🛏️',
          narration:
            'Depois subiu para o quarto e encontrou três camas macias. Deitou na cama fofinha do ursinho e logo caiu num soninho bem tranquilo.',
          magicWordRaw: ['CAMA', 'CA-MA', 'cá-má'],
          shortSentence: 'DORMIU NA CAMA'
        },
        {
          id: 'cachinhos_p5',
          emoji: '🤝',
          narration:
            'Quando a família voltou, Cachinhos acordou e pediu desculpas bem educada. O ursinho sorriu e ela virou uma grande amiga deles!',
          magicWordRaw: ['AMIGA', 'A-MI-GA', 'á-mí-gá'],
          shortSentence: 'VIROU AMIGA DELES'
        }
      ]
    }
  ];

  const STORIES = RAW_STORIES.map((story) => ({
    ...story,
    pages: story.pages.map((page, idx) => ({
      id: page.id,
      pageNumber: idx + 1,
      audioClip: `audio/stories/${page.id}.mp3`,
      emoji: page.emoji,
      narration: page.narration,
      magicWord: compileMagicWord(page.magicWordRaw),
      shortSentenceObj: compileSentence(page.shortSentence)
    }))
  }));

  global.LauraStories = {
    STORIES
  };
})(window);
