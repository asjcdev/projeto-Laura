(function (global) {
  'use strict';

  global.LauraCurriculumLevels = global.LauraCurriculumLevels || [];

  // Format: [word, hyphenatedSyllables, art, position, targetSylIdx, optionalTtsSyllablesCsv, optionalTtsWord]
  global.LauraCurriculumLevels.push(
    // ==================== NÍVEL 1: VOGAIS ====================
    {
      level: 1,
      id: 'vogais',
      title: 'Vogais',
      shortLabel: 'A E I O U',
      color: '#FF6B8B',
      isVowelLevel: true,
      groups: [
        {
          id: 'A',
          label: 'A',
          words: [
            ['ABELHA', 'A-BE-LHA', '🐝', 'inicio', 0, 'á-bê-lhá'],
            ['AVIÃO', 'A-VI-ÃO', '✈️', 'inicio', 0, 'á-ví-ão'],
            ['ABACAXI', 'A-BA-CA-XI', '🍍', 'inicio', 0, 'á-bá-cá-xí'],
            ['ABACATE', 'A-BA-CA-TE', '🥑', 'inicio', 0, 'á-bá-cá-tê'],
            ['ARANHA', 'A-RA-NHA', '🕷️', 'inicio', 0, 'á-rã-nhá'],
            ['ÁRVORE', 'ÁR-VO-RE', '🌳', 'inicio', 0, 'ár-vô-rê'],
            ['ANEL', 'A-NEL', '💍', 'inicio', 0, 'á-nél'],
            ['APITO', 'A-PI-TO', '📣', 'inicio', 0, 'á-pí-tô'],
            ['ALFACE', 'AL-FA-CE', '🥬', 'inicio', 0, 'al-fá-sê'],
            ['AMORA', 'A-MO-RA', '🫐', 'inicio', 0, 'á-mó-rá']
          ]
        },
        {
          id: 'E',
          label: 'E',
          words: [
            ['ELEFANTE', 'E-LE-FAN-TE', '🐘', 'inicio', 0, 'ê-lê-fãn-tê'],
            ['ESTRELA', 'ES-TRE-LA', '⭐', 'inicio', 0, 'ês-trê-lá'],
            ['ESCOLA', 'ES-CO-LA', '🏫', 'inicio', 0, 'ês-có-lá'],
            ['ESCADA', 'ES-CA-DA', '🪜', 'inicio', 0, 'ês-cá-dá'],
            ['ESPELHO', 'ES-PE-LHO', '🪞', 'inicio', 0, 'ês-pê-lhô'],
            ['ESQUILO', 'ES-QUI-LO', '🐿️', 'inicio', 0, 'ês-quí-lô'],
            ['ESCOVA', 'ES-CO-VA', '🪥', 'inicio', 0, 'ês-cô-vá'],
            ['ESPADA', 'ES-PA-DA', '⚔️', 'inicio', 0, 'ês-pá-dá'],
            ['EMA', 'E-MA', '🐦', 'inicio', 0, 'ê-má'],
            ['ERRO', 'ER-RO', '❌', 'inicio', 0, 'êr-rô']
          ]
        },
        {
          id: 'I',
          label: 'I',
          words: [
            ['ILHA', 'I-LHA', '🏝️', 'inicio', 0, 'í-lhá'],
            ['IGREJA', 'I-GRE-JA', '⛪', 'inicio', 0, 'í-grê-já'],
            ['ÍNDIO', 'ÍN-DI-O', '🏹', 'inicio', 0, 'ĩn-dí-ô'],
            ['IÔIO', 'I-Ô-IO', '🪀', 'inicio', 0, 'í-ô-iô'],
            ['IGLU', 'I-GLU', '🧊', 'inicio', 0, 'í-glú'],
            ['IMÃ', 'I-MÃ', '🧲', 'inicio', 0, 'í-mã'],
            ['IGUANA', 'I-GUA-NA', '🦎', 'inicio', 0, 'í-guá-ná'],
            ['INSETO', 'IN-SE-TO', '🪲', 'inicio', 0, 'ĩn-sê-tô'],
            ['IDEIA', 'I-DE-IA', '💡', 'inicio', 0, 'í-dé-iá'],
            ['ISCA', 'IS-CA', '🎣', 'inicio', 0, 'ís-cá']
          ]
        },
        {
          id: 'O',
          label: 'O',
          words: [
            ['OVO', 'O-VO', '🥚', 'inicio', 0, 'ô-vô'],
            ['OLHO', 'O-LHO', '👁️', 'inicio', 0, 'ô-lhô'],
            ['ONÇA', 'ON-ÇA', '🐆', 'inicio', 0, 'õn-sá'],
            ['ORELHA', 'O-RE-LHA', '👂', 'inicio', 0, 'ô-rê-lhá'],
            ['OVELHA', 'O-VE-LHA', '🐑', 'inicio', 0, 'ô-vê-lhá'],
            ['ÔNIBUS', 'Ô-NI-BUS', '🚌', 'inicio', 0, 'ô-ní-bús'],
            ['OSSO', 'OS-SO', '🦴', 'inicio', 0, 'ô-ssô'],
            ['ONDA', 'ON-DA', '🌊', 'inicio', 0, 'õn-dá'],
            ['OURO', 'OU-RO', '🪙', 'inicio', 0, 'ôu-rô'],
            ['ÓCULOS', 'Ó-CU-LOS', '👓', 'inicio', 0, 'ó-cú-lôs']
          ]
        },
        {
          id: 'U',
          label: 'U',
          words: [
            ['UVA', 'U-VA', '🍇', 'inicio', 0, 'ú-vá'],
            ['URSO', 'UR-SO', '🐻', 'inicio', 0, 'úr-sô'],
            ['UNHA', 'U-NHA', '💅', 'inicio', 0, 'ú-nhá'],
            ['URUBU', 'U-RU-BU', '🦅', 'inicio', 0, 'ú-rú-bú'],
            ['UNICÓRNIO', 'U-NI-CÓR-NI-O', '🦄', 'inicio', 0, 'ú-ní-cór-ní-ô'],
            ['UM', 'UM', '1️⃣', 'inicio', 0, 'ũm'],
            ['USINA', 'U-SI-NA', '🏭', 'inicio', 0, 'ú-zí-ná'],
            ['URTIGA', 'UR-TI-GA', '🌿', 'inicio', 0, 'úr-tí-gá'],
            ['UMBIGO', 'UM-BI-GO', '👶', 'inicio', 0, 'ũm-bí-gô'],
            ['URNA', 'UR-NA', '📦', 'inicio', 0, 'úr-ná']
          ]
        }
      ]
    },

    // ==================== NÍVEL 2: LETRA B ====================
    {
      level: 2,
      id: 'b',
      title: 'Letra B',
      shortLabel: 'B',
      color: '#2EC4B6',
      groups: [
        {
          id: 'BA',
          label: 'BA',
          words: [
            ['BALA', 'BA-LA', 'svg:bala', 'inicio', 0, 'bá-lá'],
            ['BANANA', 'BA-NA-NA', 'svg:banana', 'inicio', 0, 'bá-nã-ná'],
            ['BALEIA', 'BA-LEI-A', '🐋', 'inicio', 0, 'bá-lêi-á'],
            ['BALÃO', 'BA-LÃO', '🎈', 'inicio', 0, 'bá-lão'],
            ['BATATA', 'BA-TA-TA', '🥔', 'inicio', 0, 'bá-tá-tá'],
            ['ABACATE', 'A-BA-CA-TE', '🥑', 'meio', 1, 'á-bá-cá-tê'],
            ['CABANA', 'CA-BA-NA', '⛺', 'meio', 1, 'cá-bã-ná'],
            ['RABANETE', 'RA-BA-NE-TE', '🥕', 'meio', 1, 'rá-bá-né-tê'],
            ['GOIABA', 'GOI-A-BA', '🍐', 'fim', 2, 'gôi-á-bá'],
            ['JUBA', 'JU-BA', '🦁', 'fim', 1, 'jú-bá']
          ]
        },
        {
          id: 'BE',
          label: 'BE',
          words: [
            ['BEBÊ', 'BE-BÊ', '👶', 'inicio', 0, 'bê-bê'],
            ['BEIJO', 'BEI-JO', '💋', 'inicio', 0, 'bêi-jô'],
            ['BELEZA', 'BE-LE-ZA', '✨', 'inicio', 0, 'bê-lê-zá'],
            ['BEZERRO', 'BE-ZER-RO', '🐮', 'inicio', 0, 'bê-zêr-rô'],
            ['BERINJELA', 'BE-RIN-JE-LA', '🍆', 'inicio', 0, 'bê-rĩn-jé-lá'],
            ['ABELHA', 'A-BE-LHA', '🐝', 'meio', 1, 'á-bê-lhá'],
            ['CABELO', 'CA-BE-LO', '💇', 'meio', 1, 'cá-bê-lô'],
            ['RABECA', 'RA-BE-CA', '🎻', 'meio', 1, 'rá-bé-cá'],
            ['NUBE', 'NU-BE', '☁️', 'fim', 1, 'nú-bê'],
            ['QUIBE', 'QUI-BE', '🥟', 'fim', 1, 'quí-bê']
          ]
        },
        {
          id: 'BI',
          label: 'BI',
          words: [
            ['BICO', 'BI-CO', '🐤', 'inicio', 0, 'bí-cô'],
            ['BICICLETA', 'BI-CI-CLE-TA', '🚲', 'inicio', 0, 'bí-sí-clé-tá'],
            ['BIGODE', 'BI-GO-DE', '👨', 'inicio', 0, 'bí-gó-dê'],
            ['BISCOITO', 'BIS-COI-TO', '🍪', 'inicio', 0, 'bís-côi-tô'],
            ['BIFE', 'BI-FE', '🥩', 'inicio', 0, 'bí-fê'],
            ['CABIDE', 'CA-BI-DE', '🧥', 'meio', 1, 'cá-bí-dê'],
            ['SABIDO', 'SA-BI-DO', '🧠', 'meio', 1, 'sá-bí-dô'],
            ['UMBIGO', 'UM-BI-GO', '👶', 'meio', 1, 'ũm-bí-gô'],
            ['TOBIAS', 'TO-BI-AS', '👦', 'meio', 1, 'tô-bí-ás'],
            ['SABIÁ', 'SA-BI-Á', '🐦', 'meio', 1, 'sá-bí-á']
          ]
        },
        {
          id: 'BO',
          label: 'BO',
          words: [
            ['BOLA', 'BO-LA', 'svg:bola', 'inicio', 0, 'bó-lá'],
            ['BOLO', 'BO-LO', 'svg:bolo', 'inicio', 0, 'bô-lô'],
            ['BOCA', 'BO-CA', 'svg:boca', 'inicio', 0, 'bô-cá'],
            ['BONECA', 'BO-NE-CA', 'svg:boneca', 'inicio', 0, 'bô-né-cá'],
            ['BOTA', 'BO-TA', '🥾', 'inicio', 0, 'bó-tá'],
            ['CEBOLA', 'CE-BO-LA', '🧅', 'meio', 1, 'sê-bô-lá'],
            ['SABOR', 'SA-BOR', '😋', 'fim', 1, 'sá-bôr'],
            ['LOBO', 'LO-BO', '🐺', 'fim', 1, 'lô-bô'],
            ['ROBÔ', 'RO-BÔ', '🤖', 'fim', 1, 'rô-bô'],
            ['TOBO', 'TO-BO', '🛝', 'fim', 1, 'tô-bô']
          ]
        },
        {
          id: 'BU',
          label: 'BU',
          words: [
            ['BULE', 'BU-LE', '🫖', 'inicio', 0, 'bú-lê'],
            ['BUZINA', 'BU-ZI-NA', '📯', 'inicio', 0, 'bú-zí-ná'],
            ['BUQUÊ', 'BU-QUÊ', '💐', 'inicio', 0, 'bú-quê'],
            ['BÚSSOLA', 'BÚS-SO-LA', '🧭', 'inicio', 0, 'bús-sô-lá'],
            ['BUFO', 'BU-FO', '🦉', 'inicio', 0, 'bú-fô'],
            ['BULA', 'BU-LA', '📄', 'inicio', 0, 'bú-lá'],
            ['BUSTO', 'BUS-TO', '🗿', 'inicio', 0, 'bús-tô'],
            ['ABUTRE', 'A-BU-TRE', '🦅', 'meio', 1, 'á-bú-trê'],
            ['JABUTI', 'JA-BU-TI', '🐢', 'meio', 1, 'já-bú-tí'],
            ['CHABU', 'CHA-BU', '💥', 'fim', 1, 'xá-bú'],
            ['URUBU', 'U-RU-BU', '🦅', 'fim', 2, 'ú-rú-bú'],
            ['BAMBU', 'BAM-BU', '🎋', 'fim', 1, 'bãm-bú']
          ]
        }
      ]
    },

    // ==================== NÍVEL 3: LETRA C ====================
    {
      level: 3,
      id: 'c',
      title: 'Letra C',
      shortLabel: 'C',
      color: '#4CC9F0',
      groups: [
        {
          id: 'CA',
          label: 'CA',
          words: [
            ['CASA', 'CA-SA', '🏠', 'inicio', 0, 'cá-zá'],
            ['CAVALO', 'CA-VA-LO', 'svg:cavalo', 'inicio', 0, 'cá-vá-lô'],
            ['CANECA', 'CA-NE-CA', 'svg:caneca', 'inicio', 0, 'cá-né-cá'],
            ['CAMA', 'CA-MA', '🛏️', 'inicio', 0, 'cã-má'],
            ['CARRO', 'CAR-RO', '🚗', 'inicio', 0, 'cár-rô'],
            ['ABACATE', 'A-BA-CA-TE', '🥑', 'meio', 2, 'á-bá-cá-tê'],
            ['MACACO', 'MA-CA-CO', 'svg:macaco', 'meio', 1, 'má-cá-cô'],
            ['VACA', 'VA-CA', 'svg:vaca', 'fim', 1, 'vá-cá'],
            ['FOCA', 'FO-CA', 'svg:foca', 'fim', 1, 'fó-cá'],
            ['PIPOCA', 'PI-PO-CA', 'svg:pipoca', 'fim', 2, 'pí-pó-cá']
          ]
        },
        {
          id: 'CE',
          label: 'CE',
          words: [
            ['CEBOLA', 'CE-BO-LA', '🧅', 'inicio', 0, 'sê-bô-lá'],
            ['CENOURA', 'CE-NOU-RA', '🥕', 'inicio', 0, 'sê-nôu-rá'],
            ['CEREJA', 'CE-RE-JA', '🍒', 'inicio', 0, 'sê-rê-já'],
            ['CESTO', 'CES-TO', '🧺', 'inicio', 0, 'sês-tô'],
            ['CELULAR', 'CE-LU-LAR', '📱', 'inicio', 0, 'sê-lú-lár'],
            ['MACEDO', 'MA-CE-DO', '🌿', 'meio', 1, 'má-sê-dô'],
            ['VOCÊ', 'VO-CÊ', '🫵', 'fim', 1, 'vô-sê'],
            ['DOCE', 'DO-CE', '🧁', 'fim', 1, 'dô-sê'],
            ['ALFACE', 'AL-FA-CE', '🥬', 'fim', 2, 'al-fá-sê'],
            ['ÍNDICE', 'ÍN-DI-CE', '📖', 'fim', 2, 'ĩn-dí-sê']
          ]
        },
        {
          id: 'CI',
          label: 'CI',
          words: [
            ['CIDADE', 'CI-DA-DE', '🏙️', 'inicio', 0, 'sí-dá-dê'],
            ['CINEMA', 'CI-NE-MA', '🎬', 'inicio', 0, 'sí-nê-má'],
            ['CISNE', 'CIS-NE', '🦢', 'inicio', 0, 'sís-nê'],
            ['CINCO', 'CIN-CO', '5️⃣', 'inicio', 0, 'sĩn-cô'],
            ['CIRCO', 'CIR-CO', '🎪', 'inicio', 0, 'sír-cô'],
            ['BICICLETA', 'BI-CI-CLE-TA', '🚲', 'meio', 1, 'bí-sí-clé-tá'],
            ['BACIA', 'BA-CI-A', '🥣', 'meio', 1, 'bá-sí-á'],
            ['VACINA', 'VA-CI-NA', '💉', 'meio', 1, 'vá-sí-ná'],
            ['DOCINHO', 'DO-CI-NHO', '🍬', 'meio', 1, 'dô-sí-nhô'],
            ['SACI', 'SA-CI', '🧢', 'fim', 1, 'sá-sí']
          ]
        },
        {
          id: 'CO',
          label: 'CO',
          words: [
            ['COPO', 'CO-PO', 'svg:copo', 'inicio', 0, 'có-pô'],
            ['COELHO', 'CO-E-LHO', '🐰', 'inicio', 0, 'cô-ê-lhô'],
            ['COROA', 'CO-RO-A', '👑', 'inicio', 0, 'cô-rô-á'],
            ['CORAÇÃO', 'CO-RA-ÇÃO', '❤️', 'inicio', 0, 'cô-rá-são'],
            ['CORUJA', 'CO-RU-JA', '🦉', 'inicio', 0, 'cô-rú-já'],
            ['ESCOLA', 'ES-CO-LA', '🏫', 'meio', 1, 'ês-có-lá'],
            ['PIPOCO', 'PI-PO-CO', '🍿', 'fim', 2, 'pí-pó-cô'],
            ['MACACO', 'MA-CA-CO', 'svg:macaco', 'fim', 2, 'má-cá-cô'],
            ['BICO', 'BI-CO', '🐤', 'fim', 1, 'bí-cô'],
            ['SUCO', 'SU-CO', '🧃', 'fim', 1, 'sú-cô']
          ]
        },
        {
          id: 'CU',
          label: 'CU',
          words: [
            ['CUBO', 'CU-BO', '🧊', 'inicio', 0, 'cú-bô'],
            ['CUCA', 'CU-CA', '🐊', 'inicio', 0, 'cú-cá'],
            ['CUIDADO', 'CUI-DA-DO', '⚠️', 'inicio', 0, 'cúi-dá-dô'],
            ['CUNHA', 'CU-NHA', '👧', 'inicio', 0, 'cú-nhá'],
            ['CURATIVO', 'CU-RA-TI-VO', '🩹', 'inicio', 0, 'cú-rá-tí-vô'],
            ['ÓCULOS', 'Ó-CU-LOS', '👓', 'meio', 1, 'ó-cú-lôs'],
            ['ESCUDO', 'ES-CU-DO', '🛡️', 'meio', 1, 'ês-cú-dô'],
            ['BICUDO', 'BI-CU-DO', '🐦', 'meio', 1, 'bí-cú-dô'],
            ['BICU', 'BI-CU', '🦜', 'fim', 1, 'bí-cú'],
            ['ACUDIR', 'A-CU-DIR', '🆘', 'meio', 1, 'á-cú-dír']
          ]
        }
      ]
    },

    // ==================== NÍVEL 4: LETRA D ====================
    {
      level: 4,
      id: 'd',
      title: 'Letra D',
      shortLabel: 'D',
      color: '#7B61FF',
      groups: [
        {
          id: 'DA',
          label: 'DA',
          words: [
            ['DADO', 'DA-DO', 'svg:dado', 'inicio', 0, 'dá-dô'],
            ['DAMA', 'DA-MA', '👸', 'inicio', 0, 'dã-má'],
            ['DAMASCO', 'DA-MAS-CO', '🍑', 'inicio', 0, 'dá-más-cô'],
            ['DANÇA', 'DAN-ÇA', '💃', 'inicio', 0, 'dãn-sá'],
            ['DATIL', 'DA-TIL', '📅', 'inicio', 0, 'dá-tíl'],
            ['PADARIA', 'PA-DA-RI-A', '🥖', 'meio', 1, 'pá-dá-rí-á'],
            ['ESCADA', 'ES-CA-DA', '🪜', 'fim', 2, 'ês-cá-dá'],
            ['FADA', 'FA-DA', 'svg:fada', 'fim', 1, 'fá-dá'],
            ['SALADA', 'SA-LA-DA', 'svg:salada', 'fim', 2, 'sá-lá-dá'],
            ['ESPADA', 'ES-PA-DA', '⚔️', 'fim', 2, 'ês-pá-dá']
          ]
        },
        {
          id: 'DE',
          label: 'DE',
          words: [
            ['DEDO', 'DE-DO', '☝️', 'inicio', 0, 'dê-dô'],
            ['DENTE', 'DEN-TE', '🦷', 'inicio', 0, 'dẽn-tê'],
            ['DESENHO', 'DE-SE-NHO', '🎨', 'inicio', 0, 'dê-zê-nhô'],
            ['DELÍCIA', 'DE-LÍ-CI-A', '😋', 'inicio', 0, 'dê-lí-sí-á'],
            ['DENTISTA', 'DEN-TIS-TA', '🪥', 'inicio', 0, 'dẽn-tís-tá'],
            ['CADEIRA', 'CA-DEI-RA', '🪑', 'meio', 1, 'cá-dêi-rá'],
            ['CADERNO', 'CA-DER-NO', '📓', 'meio', 1, 'cá-dér-nô'],
            ['CIDADE', 'CI-DA-DE', '🏙️', 'fim', 2, 'sí-dá-dê'],
            ['CABIDE', 'CA-BI-DE', '🧥', 'fim', 2, 'cá-bí-dê'],
            ['REDE', 'RE-DE', '🕸️', 'fim', 1, 'rê-dê']
          ]
        },
        {
          id: 'DI',
          label: 'DI',
          words: [
            ['DINO', 'DI-NO', '🦕', 'inicio', 0, 'dí-nô'],
            ['DIA', 'DI-A', '☀️', 'inicio', 0, 'dí-á'],
            ['DIAMANTE', 'DI-A-MAN-TE', '💎', 'inicio', 0, 'dí-á-mãn-tê'],
            ['DINHEIRO', 'DI-NHEI-RO', '💰', 'inicio', 0, 'dí-nhêi-rô'],
            ['DISCO', 'DIS-CO', '💿', 'inicio', 0, 'dís-cô'],
            ['JARDIM', 'JAR-DIM', '🌷', 'fim', 1, 'jár-dĩm'],
            ['PUDIM', 'PU-DIM', '🍮', 'fim', 1, 'pú-dĩm'],
            ['RÁDIO', 'RÁ-DI-O', '📻', 'meio', 1, 'rá-dí-ô'],
            ['MEDIDA', 'ME-DI-DA', '📏', 'meio', 1, 'mê-dí-dá'],
            ['PEDIDO', 'PE-DI-DO', '🎁', 'meio', 1, 'pê-dí-dô']
          ]
        },
        {
          id: 'DO',
          label: 'DO',
          words: [
            ['DOCE', 'DO-CE', '🧁', 'inicio', 0, 'dô-sê'],
            ['DOIS', 'DOIS', '2️⃣', 'inicio', 0, 'dôis'],
            ['DOMINÓ', 'DO-MI-NÓ', '🁢', 'inicio', 0, 'dô-mí-nó'],
            ['DOURADO', 'DOU-RA-DO', '✨', 'inicio', 0, 'dôu-rá-dô'],
            ['DOUTOR', 'DOU-TOR', '🩺', 'inicio', 0, 'dôu-tôr'],
            ['ADOLESCENTE', 'A-DO-LES-CEN-TE', '🧑', 'meio', 1, 'á-dô-lês-sẽn-tê'],
            ['DADO', 'DA-DO', 'svg:dado', 'fim', 1, 'dá-dô'],
            ['DEDO', 'DE-DO', '☝️', 'fim', 1, 'dê-dô'],
            ['MODO', 'MO-DO', '⚙️', 'fim', 1, 'mó-dô'],
            ['NODO', 'NO-DO', '🪢', 'fim', 1, 'nó-dô']
          ]
        },
        {
          id: 'DU',
          label: 'DU',
          words: [
            ['DUENDE', 'DU-EN-DE', '🧝', 'inicio', 0, 'dú-ẽn-dê'],
            ['DUNA', 'DU-NA', '🏜️', 'inicio', 0, 'dú-ná'],
            ['DUPLA', 'DU-PLA', '👯', 'inicio', 0, 'dú-plá'],
            ['DÚZIA', 'DÚ-ZI-A', '🥚', 'inicio', 0, 'dú-zí-á'],
            ['DURO', 'DU-RO', '🪨', 'inicio', 0, 'dú-rô'],
            ['EDUCADO', 'E-DU-CA-DO', '🙏', 'meio', 1, 'ê-dú-cá-dô'],
            ['ADUBO', 'A-DU-BO', '🌱', 'meio', 1, 'á-dú-bô'],
            ['MÓDULO', 'MÓ-DU-LO', '🧩', 'meio', 1, 'mó-dú-lô'],
            ['DUDU', 'DU-DU', '🧒', 'fim', 1, 'dú-dú'],
            ['PADU', 'PA-DU', '🎵', 'fim', 1, 'pá-dú']
          ]
        }
      ]
    },

    // ==================== NÍVEL 5: LETRA F ====================
    {
      level: 5,
      id: 'f',
      title: 'Letra F',
      shortLabel: 'F',
      color: '#FF70A6',
      groups: [
        {
          id: 'FA',
          label: 'FA',
          words: [
            ['FADA', 'FA-DA', 'svg:fada', 'inicio', 0, 'fá-dá'],
            ['FACA', 'FA-CA', '🔪', 'inicio', 0, 'fá-cá'],
            ['FAIXA', 'FAI-XA', '🎗️', 'inicio', 0, 'fái-xá'],
            ['FAMÍLIA', 'FA-MÍ-LI-A', '👨‍👩‍👧', 'inicio', 0, 'fá-mí-lí-á'],
            ['FAROL', 'FA-ROL', '🚦', 'inicio', 0, 'fá-ról'],
            ['ALFACE', 'AL-FA-CE', '🥬', 'meio', 1, 'al-fá-sê'],
            ['ELEFANTE', 'E-LE-FAN-TE', '🐘', 'meio', 2, 'ê-lê-fãn-tê'],
            ['GIRAFA', 'GI-RA-FA', '🦒', 'fim', 2, 'jí-rá-fá'],
            ['SOFÁ', 'SO-FÁ', '🛋️', 'fim', 1, 'sô-fá'],
            ['ABAFAR', 'A-BA-FAR', '🔥', 'fim', 2, 'á-bá-fár']
          ]
        },
        {
          id: 'FE',
          label: 'FE',
          words: [
            ['FELIZ', 'FE-LIZ', '😊', 'inicio', 0, 'fê-líz'],
            ['FESTA', 'FES-TA', '🎉', 'inicio', 0, 'fés-tá'],
            ['FEIJÃO', 'FEI-JÃO', '🫘', 'inicio', 0, 'fêi-jão'],
            ['FERRO', 'FER-RO', '🛠️', 'inicio', 0, 'fér-rô'],
            ['FENO', 'FE-NO', '🌾', 'inicio', 0, 'fê-nô'],
            ['CAFÉ', 'CA-FÉ', '☕', 'fim', 1, 'cá-fé'],
            ['BIFE', 'BI-FE', '🥩', 'fim', 1, 'bí-fê'],
            ['CHEFE', 'CHE-FE', '👩‍💼', 'fim', 1, 'xé-fê'],
            ['CONFETE', 'CON-FE-TE', '🎊', 'meio', 1, 'cõn-fé-tê'],
            ['CAFEEIRO', 'CA-FE-EI-RO', '☕', 'meio', 1, 'cá-fê-êi-rô']
          ]
        },
        {
          id: 'FI',
          label: 'FI',
          words: [
            ['FITA', 'FI-TA', '🎀', 'inicio', 0, 'fí-tá'],
            ['FIGO', 'FI-GO', '🍈', 'inicio', 0, 'fí-gô'],
            ['FILHO', 'FI-LHO', '👦', 'inicio', 0, 'fí-lhô'],
            ['FIO', 'FI-O', '🧵', 'inicio', 0, 'fí-ô'],
            ['FIVELA', 'FI-VE-LA', '🧷', 'inicio', 0, 'fí-vé-lá'],
            ['GOLFINHO', 'GOL-FI-NHO', '🐬', 'meio', 1, 'gôl-fí-nhô'],
            ['DESFILE', 'DES-FI-LE', '👗', 'meio', 1, 'dês-fí-lê'],
            ['MUFFIN', 'MUF-FIN', '🧁', 'fim', 1, 'mú-fĩn'],
            ['OFICINA', 'O-FI-CI-NA', '🔧', 'meio', 1, 'ô-fí-sí-ná'],
            ['REFINO', 'RE-FI-NO', '✨', 'meio', 1, 'rê-fí-nô']
          ]
        },
        {
          id: 'FO',
          label: 'FO',
          words: [
            ['FOCA', 'FO-CA', 'svg:foca', 'inicio', 0, 'fó-cá'],
            ['FOGO', 'FO-GO', '🔥', 'inicio', 0, 'fô-gô'],
            ['FOLHA', 'FO-LHA', '🍃', 'inicio', 0, 'fô-lhá'],
            ['FOME', 'FO-ME', '🍽️', 'inicio', 0, 'fô-mê'],
            ['FOTO', 'FO-TO', '📷', 'inicio', 0, 'fó-tô'],
            ['TELEFONE', 'TE-LE-FO-NE', '☎️', 'meio', 2, 'tê-lê-fô-nê'],
            ['SEMÁFORO', 'SE-MÁ-FO-RO', '🚦', 'meio', 2, 'sê-má-fô-rô'],
            ['FOFO', 'FO-FO', '🧸', 'fim', 1, 'fô-fô'],
            ['BAFO', 'BA-FO', '💨', 'fim', 1, 'bá-fô'],
            ['MOFO', 'MO-FO', '🍞', 'fim', 1, 'mô-fô']
          ]
        },
        {
          id: 'FU',
          label: 'FU',
          words: [
            ['FUMAÇA', 'FU-MA-ÇA', '💨', 'inicio', 0, 'fú-má-sá'],
            ['FUNIL', 'FU-NIL', '🔻', 'inicio', 0, 'fú-níl'],
            ['FURO', 'FU-RO', '🕳️', 'inicio', 0, 'fú-rô'],
            ['FUTEBOL', 'FU-TE-BOL', '⚽', 'inicio', 0, 'fú-tê-ból'],
            ['FUSCA', 'FUS-CA', '🚗', 'inicio', 0, 'fús-cá'],
            ['FURACÃO', 'FU-RA-CÃO', '🌪️', 'inicio', 0, 'fú-rá-cão'],
            ['REFÚGIO', 'RE-FÚ-GI-O', '🏡', 'meio', 1, 'rê-fú-jí-ô'],
            ['CONFUSO', 'CON-FU-SO', '😵', 'meio', 1, 'cõn-fú-zô'],
            ['TOFU', 'TO-FU', '⬜', 'fim', 1, 'tô-fú'],
            ['FUBÁ', 'FU-BÁ', '🌽', 'inicio', 0, 'fú-bá']
          ]
        }
      ]
    },

    // ==================== NÍVEL 6: LETRA G ====================
    {
      level: 6,
      id: 'g',
      title: 'Letra G',
      shortLabel: 'G',
      color: '#FF9F1C',
      groups: [
        {
          id: 'GA',
          label: 'GA',
          words: [
            ['GATO', 'GA-TO', 'svg:gato', 'inicio', 0, 'gá-tô'],
            ['GALO', 'GA-LO', '🐓', 'inicio', 0, 'gá-lô'],
            ['GALINHA', 'GA-LI-NHA', '🐔', 'inicio', 0, 'gá-lí-nhá'],
            ['GARFO', 'GAR-FO', '🍴', 'inicio', 0, 'gár-fô'],
            ['GAVETA', 'GA-VE-TA', '🗄️', 'inicio', 0, 'gá-vê-tá'],
            ['FOGÃO', 'FO-GÃO', '🔥', 'fim', 1, 'fô-gão'],
            ['TARTARUGA', 'TAR-TA-RU-GA', '🐢', 'fim', 3, 'tár-tá-rú-gá'],
            ['FORMIGA', 'FOR-MI-GA', '🐜', 'fim', 2, 'fôr-mí-gá'],
            ['ESPIGA', 'ES-PI-GA', '🌽', 'fim', 2, 'ês-pí-gá'],
            ['AMIGA', 'A-MI-GA', '👭', 'fim', 2, 'á-mí-gá']
          ]
        },
        {
          id: 'GE',
          label: 'GE',
          words: [
            ['GELO', 'GE-LO', '🧊', 'inicio', 0, 'jê-lô'],
            ['GELATO', 'GE-LA-TO', '🍨', 'inicio', 0, 'jê-lá-tô'],
            ['GELATINA', 'GE-LA-TI-NA', '🍮', 'inicio', 0, 'jê-lá-tí-ná'],
            ['GEMA', 'GE-MA', '🥚', 'inicio', 0, 'jê-má'],
            ['GENTE', 'GEN-TE', '🧑‍🤝‍🧑', 'inicio', 0, 'jẽn-tê'],
            ['GÊMEO', 'GÊ-ME-O', '👯', 'inicio', 0, 'jê-mê-ô'],
            ['VIAGEM', 'VI-A-GEM', '🧳', 'fim', 2, 'ví-á-jẽm'],
            ['AGENTE', 'A-GEN-TE', '🕵️', 'meio', 1, 'á-jẽn-tê'],
            ['LONGE', 'LON-GE', '🔭', 'fim', 1, 'lõn-jê'],
            ['CORAGEM', 'CO-RA-GEM', '🦁', 'fim', 2, 'cô-rá-jẽm']
          ]
        },
        {
          id: 'GI',
          label: 'GI',
          words: [
            ['GIRAFA', 'GI-RA-FA', '🦒', 'inicio', 0, 'jí-rá-fá'],
            ['GIZ', 'GIZ', '🖍️', 'inicio', 0, 'jíz'],
            ['GIGANTE', 'GI-GAN-TE', '🦕', 'inicio', 0, 'jí-gãn-tê'],
            ['GIRASSOL', 'GI-RAS-SOL', '🌻', 'inicio', 0, 'jí-rás-sól'],
            ['GINÁSTICA', 'GI-NÁS-TI-CA', '🤸', 'inicio', 0, 'jí-nás-tí-cá'],
            ['MÁGICO', 'MÁ-GI-CO', '🎩', 'meio', 1, 'má-jí-cô'],
            ['PÁGINA', 'PÁ-GI-NA', '📄', 'meio', 1, 'pá-jí-ná'],
            ['AGITAR', 'A-GI-TAR', '💃', 'meio', 1, 'á-jí-tár'],
            ['RELÓGIO', 'RE-LÓ-GI-O', '⏰', 'meio', 2, 'rê-ló-jí-ô'],
            ['COLÉGIO', 'CO-LÉ-GI-O', '🏫', 'meio', 2, 'cô-lé-jí-ô']
          ]
        },
        {
          id: 'GO',
          label: 'GO',
          words: [
            ['GOTA', 'GO-TA', '💧', 'inicio', 0, 'gô-tá'],
            ['GOIABA', 'GOI-A-BA', '🍐', 'inicio', 0, 'gôi-á-bá'],
            ['GOLFINHO', 'GOL-FI-NHO', '🐬', 'inicio', 0, 'gôl-fí-nhô'],
            ['GORILA', 'GO-RI-LA', '🦍', 'inicio', 0, 'gô-rí-lá'],
            ['GOSTO', 'GOS-TO', '😋', 'inicio', 0, 'gôs-tô'],
            ['BIGODE', 'BI-GO-DE', '👨', 'meio', 1, 'bí-gó-dê'],
            ['LAGO', 'LA-GO', '🏞️', 'fim', 1, 'lá-gô'],
            ['FOGO', 'FO-GO', '🔥', 'fim', 1, 'fô-gô'],
            ['JOGO', 'JO-GO', '🎲', 'fim', 1, 'jô-gô'],
            ['AMIGO', 'A-MI-GO', '🤝', 'fim', 2, 'á-mí-gô']
          ]
        },
        {
          id: 'GU',
          label: 'GU',
          words: [
            ['GUDE', 'GU-DE', '🔮', 'inicio', 0, 'gú-dê'],
            ['GULA', 'GU-LA', '🍰', 'inicio', 0, 'gú-lá'],
            ['GUARDA', 'GUAR-DA', '🛡️', 'inicio', 0, 'guár-dá'],
            ['GUERRA', 'GUER-RA', '⚔️', 'inicio', 0, 'gér-rá'],
            ['GUITARRA', 'GUI-TAR-RA', '🎸', 'inicio', 0, 'gí-tár-rá'],
            ['ÁGUA', 'Á-GUA', '💧', 'fim', 1, 'á-guá'],
            ['RÉGUA', 'RÉ-GUA', '📏', 'fim', 1, 'ré-guá'],
            ['LÍNGUA', 'LÍN-GUA', '👅', 'fim', 1, 'lĩn-guá'],
            ['CANGURU', 'CAN-GU-RU', '🦘', 'meio', 1, 'cãn-gú-rú'],
            ['IOGURTE', 'I-O-GUR-TE', '🥛', 'meio', 2, 'í-ô-gúr-tê']
          ]
        }
      ]
    }
  );
})(window);
