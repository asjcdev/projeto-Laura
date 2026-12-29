(function (global) {
  'use strict';

  global.LauraCurriculumLevels = global.LauraCurriculumLevels || [];

  global.LauraCurriculumLevels.push(
    // ==================== NÍVEL 15: LETRA R ====================
    {
      level: 15,
      id: 'r',
      title: 'Letra R',
      shortLabel: 'R',
      color: '#FF5D8F',
      groups: [
        {
          id: 'RA',
          label: 'RA',
          words: [
            ['RATO', 'RA-TO', '🐭', 'inicio', 0, 'rá-tô'],
            ['RAIO', 'RAI-O', '⚡', 'inicio', 0, 'rái-ô'],
            ['RABO', 'RA-BO', '🐕', 'inicio', 0, 'rá-bô'],
            ['RAMO', 'RA-MO', '🌿', 'inicio', 0, 'rã-mô'],
            ['RÃ', 'RÃ', '🐸', 'inicio', 0, 'rã'],
            ['GIRAFA', 'GI-RA-FA', '🦒', 'meio', 1, 'jí-rá-fá'],
            ['ARANHA', 'A-RA-NHA', '🕷️', 'meio', 1, 'á-rã-nhá'],
            ['CORAÇÃO', 'CO-RA-ÇÃO', '❤️', 'meio', 1, 'cô-rá-são'],
            ['PERA', 'PE-RA', '🍐', 'fim', 1, 'pê-rá'],
            ['AMORA', 'A-MO-RA', '🫐', 'fim', 2, 'á-mó-rá']
          ]
        },
        {
          id: 'RE',
          label: 'RE',
          words: [
            ['REDE', 'RE-DE', '🕸️', 'inicio', 0, 'rê-dê'],
            ['REI', 'REI', '🤴', 'inicio', 0, 'rêi'],
            ['RENA', 'RE-NA', '🦌', 'inicio', 0, 'rê-ná'],
            ['RELÓGIO', 'RE-LÓ-GI-O', '⏰', 'inicio', 0, 'rê-ló-jí-ô'],
            ['REMO', 'RE-MO', '🚣', 'inicio', 0, 'rê-mô'],
            ['CEREJA', 'CE-RE-JA', '🍒', 'meio', 1, 'sê-rê-já'],
            ['PAREDE', 'PA-RE-DE', '🧱', 'meio', 1, 'pá-rê-dê'],
            ['ORELHA', 'O-RE-LHA', '👂', 'meio', 1, 'ô-rê-lhá'],
            ['ÁRVORE', 'ÁR-VO-RE', '🌳', 'fim', 2, 'ár-vô-rê'],
            ['JACARÉ', 'JA-CA-RÉ', '🐊', 'fim', 2, 'já-cá-ré']
          ]
        },
        {
          id: 'RI',
          label: 'RI',
          words: [
            ['RIO', 'RI-O', '🏞️', 'inicio', 0, 'rí-ô'],
            ['RISO', 'RI-SO', '😄', 'inicio', 0, 'rí-zô'],
            ['RICO', 'RI-CO', '💰', 'inicio', 0, 'rí-cô'],
            ['RIMA', 'RI-MA', '🎶', 'inicio', 0, 'rĩ-má'],
            ['RINO', 'RI-NO', '🦏', 'inicio', 0, 'rí-nô'],
            ['GORILA', 'GO-RI-LA', '🦍', 'meio', 1, 'gô-rí-lá'],
            ['NARIZ', 'NA-RIZ', '👃', 'fim', 1, 'ná-ríz'],
            ['FARINHA', 'FA-RI-NHA', '🌾', 'meio', 1, 'fá-rí-nhá'],
            ['SIRI', 'SI-RI', '🦀', 'fim', 1, 'sí-rí'],
            ['PERIQUITO', 'PE-RI-QUI-TO', '🦜', 'meio', 1, 'pê-rí-quí-tô']
          ]
        },
        {
          id: 'RO',
          label: 'RO',
          words: [
            ['ROSA', 'RO-SA', '🌹', 'inicio', 0, 'ró-zá'],
            ['RODA', 'RO-DA', '🛞', 'inicio', 0, 'ró-dá'],
            ['ROBÔ', 'RO-BÔ', '🤖', 'inicio', 0, 'rô-bô'],
            ['ROXO', 'RO-XO', '🟣', 'inicio', 0, 'rô-xô'],
            ['ROUPA', 'ROU-PA', '👗', 'inicio', 0, 'rôu-pá'],
            ['COROA', 'CO-RO-A', '👑', 'meio', 1, 'cô-rô-á'],
            ['GAROTO', 'GA-RO-TO', '👦', 'meio', 1, 'gá-rô-tô'],
            ['MURO', 'MU-RO', '🧱', 'fim', 1, 'mú-rô'],
            ['OURO', 'OU-RO', '🪙', 'fim', 1, 'ôu-rô'],
            ['ZERO', 'ZE-RO', '0️⃣', 'fim', 1, 'zé-rô']
          ]
        },
        {
          id: 'RU',
          label: 'RU',
          words: [
            ['RUA', 'RU-A', '🛣️', 'inicio', 0, 'rú-á'],
            ['RUBI', 'RU-BI', '💎', 'inicio', 0, 'rú-bí'],
            ['RUGIDO', 'RU-GI-DO', '🦁', 'inicio', 0, 'rú-jí-dô'],
            ['RUMO', 'RU-MO', '🧭', 'inicio', 0, 'rú-mô'],
            ['RUSSO', 'RUS-SO', '🪆', 'inicio', 0, 'rú-ssô'],
            ['CORUJA', 'CO-RU-JA', '🦉', 'meio', 1, 'cô-rú-já'],
            ['URUBU', 'U-RU-BU', '🦅', 'meio', 1, 'ú-rú-bú'],
            ['PERU', 'PE-RU', '🦃', 'fim', 1, 'pê-rú'],
            ['CANGURU', 'CAN-GU-RU', '🦘', 'fim', 2, 'cãn-gú-rú'],
            ['BAURU', 'BAU-RU', '🥪', 'fim', 1, 'báu-rú']
          ]
        }
      ]
    },

    // ==================== NÍVEL 16: LETRA S ====================
    {
      level: 16,
      id: 's',
      title: 'Letra S',
      shortLabel: 'S',
      color: '#52B788',
      groups: [
        {
          id: 'SA',
          label: 'SA',
          words: [
            ['SAPO', 'SA-PO', 'svg:sapo', 'inicio', 0, 'sá-pô'],
            ['SAPATO', 'SA-PA-TO', 'svg:sapato', 'inicio', 0, 'sá-pá-tô'],
            ['SALADA', 'SA-LA-DA', 'svg:salada', 'inicio', 0, 'sá-lá-dá'],
            ['SACO', 'SA-CO', '🛍️', 'inicio', 0, 'sá-cô'],
            ['SAL', 'SAL', '🧂', 'inicio', 0, 'sál'],
            ['CASA', 'CA-SA', '🏠', 'fim', 1, 'cá-zá'],
            ['ROSA', 'RO-SA', '🌹', 'fim', 1, 'ró-zá'],
            ['MESA', 'ME-SA', '🪑', 'fim', 1, 'mê-zá'],
            ['CAMISA', 'CA-MI-SA', '👕', 'fim', 2, 'cá-mí-zá'],
            ['RAPOSA', 'RA-PO-SA', '🦊', 'fim', 2, 'rá-pô-zá']
          ]
        },
        {
          id: 'SE',
          label: 'SE',
          words: [
            ['SELO', 'SE-LO', '💌', 'inicio', 0, 'sê-lô'],
            ['SETE', 'SE-TE', '7️⃣', 'inicio', 0, 'sé-tê'],
            ['SEMENTE', 'SE-MEN-TE', '🌱', 'inicio', 0, 'sê-mẽn-tê'],
            ['SERRA', 'SER-RA', '🪚', 'inicio', 0, 'sér-rá'],
            ['SEDE', 'SE-DE', '💧', 'inicio', 0, 'sê-dê'],
            ['MUSEU', 'MU-SEU', '🏛️', 'fim', 1, 'mú-zêu'],
            ['DESENHO', 'DE-SE-NHO', '🎨', 'meio', 1, 'dê-zê-nhô'],
            ['PASE', 'PA-SE', '🎟️', 'fim', 1, 'pá-zê'],
            ['BASE', 'BA-SE', '🧱', 'fim', 1, 'bá-zê'],
            ['CLASSE', 'CLAS-SE', '🏫', 'fim', 1, 'clá-ssê']
          ]
        },
        {
          id: 'SI',
          label: 'SI',
          words: [
            ['SINO', 'SI-NO', '🔔', 'inicio', 0, 'sí-nô'],
            ['SIRI', 'SI-RI', '🦀', 'inicio', 0, 'sí-rí'],
            ['SIRENE', 'SI-RE-NE', '🚨', 'inicio', 0, 'sí-rê-nê'],
            ['SÍTIO', 'SÍ-TI-O', '🏡', 'inicio', 0, 'sí-tí-ô'],
            ['SINA', 'SI-NA', '⭐', 'inicio', 0, 'sí-ná'],
            ['MÚSICA', 'MÚ-SI-CA', '🎵', 'meio', 1, 'mú-zí-cá'],
            ['VISITA', 'VI-SI-TA', '🚪', 'meio', 1, 'ví-zí-tá'],
            ['BRASIL', 'BRA-SIL', '🇧🇷', 'fim', 1, 'brá-zíl'],
            ['USINA', 'U-SI-NA', '🏭', 'meio', 1, 'ú-zí-ná'],
            ['CASINHA', 'CA-SI-NHA', '🏠', 'meio', 1, 'cá-zí-nhá']
          ]
        },
        {
          id: 'SO',
          label: 'SO',
          words: [
            ['SOL', 'SOL', '☀️', 'inicio', 0, 'sól'],
            ['SOPA', 'SO-PA', '🍲', 'inicio', 0, 'sô-pá'],
            ['SOFÁ', 'SO-FÁ', '🛋️', 'inicio', 0, 'sô-fá'],
            ['SONO', 'SO-NO', '😴', 'inicio', 0, 'sô-nô'],
            ['SORVETE', 'SOR-VE-TE', '🍦', 'inicio', 0, 'sôr-vê-tê'],
            ['TESOURA', 'TE-SOU-RA', '✂️', 'meio', 1, 'tê-zôu-rá'],
            ['VASO', 'VA-SO', '🏺', 'fim', 1, 'vá-zô'],
            ['URSO', 'UR-SO', '🐻', 'fim', 1, 'úr-sô'],
            ['PESO', 'PE-SO', '⚖️', 'fim', 1, 'pê-zô'],
            ['RISO', 'RI-SO', '😄', 'fim', 1, 'rí-zô']
          ]
        },
        {
          id: 'SU',
          label: 'SU',
          words: [
            ['SUCO', 'SU-CO', '🧃', 'inicio', 0, 'sú-cô'],
            ['SUOR', 'SU-OR', '💦', 'inicio', 0, 'sú-ôr'],
            ['SUL', 'SUL', '🧭', 'inicio', 0, 'súl'],
            ['SUSTO', 'SUS-TO', '😱', 'inicio', 0, 'sús-tô'],
            ['SUBIDA', 'SU-BI-DA', '🧗', 'inicio', 0, 'sú-bí-dá'],
            ['SUMIÇO', 'SU-MI-ÇO', '🪄', 'inicio', 0, 'sú-mí-sô'],
            ['CASULO', 'CA-SU-LO', '🐛', 'meio', 1, 'cá-zú-lô'],
            ['ASSUNTO', 'AS-SUN-TO', '💬', 'meio', 1, 'á-ssũn-tô'],
            ['SUA', 'SU-A', '👉', 'inicio', 0, 'sú-á'],
            ['RESUMO', 'RE-SU-MO', '📝', 'meio', 1, 'rê-zú-mô']
          ]
        }
      ]
    },

    // ==================== NÍVEL 17: LETRA T ====================
    {
      level: 17,
      id: 't',
      title: 'Letra T',
      shortLabel: 'T',
      color: '#00BBF9',
      groups: [
        {
          id: 'TA',
          label: 'TA',
          words: [
            ['TATU', 'TA-TU', 'svg:tatu', 'inicio', 0, 'tá-tú'],
            ['TAÇA', 'TA-ÇA', '🏆', 'inicio', 0, 'tá-sá'],
            ['TAPETE', 'TA-PE-TE', '🧶', 'inicio', 0, 'tá-pê-tê'],
            ['TARTARUGA', 'TAR-TA-RU-GA', '🐢', 'inicio', 0, 'tár-tá-rú-gá'],
            ['BATATA', 'BA-TA-TA', '🥔', 'meio', 1, 'bá-tá-tá'],
            ['LATA', 'LA-TA', 'svg:lata', 'fim', 1, 'lá-tá'],
            ['BOTA', 'BO-TA', '🥾', 'fim', 1, 'bó-tá'],
            ['GOTA', 'GO-TA', '💧', 'fim', 1, 'gô-tá'],
            ['FITA', 'FI-TA', '🎀', 'fim', 1, 'fí-tá'],
            ['BORBOLETA', 'BOR-BO-LE-TA', '🦋', 'fim', 3, 'bôr-bô-lê-tá']
          ]
        },
        {
          id: 'TE',
          label: 'TE',
          words: [
            ['TETO', 'TE-TO', '🏡', 'inicio', 0, 'té-tô'],
            ['TEIA', 'TEI-A', '🕸️', 'inicio', 0, 'têi-á'],
            ['TÊNIS', 'TÊ-NIS', '👟', 'inicio', 0, 'tê-nís'],
            ['TELEFONE', 'TE-LE-FO-NE', '☎️', 'inicio', 0, 'tê-lê-fô-nê'],
            ['TESOURA', 'TE-SOU-RA', '✂️', 'inicio', 0, 'tê-zôu-rá'],
            ['TOMATE', 'TO-MA-TE', 'svg:tomate', 'fim', 2, 'tô-má-tê'],
            ['LEITE', 'LEI-TE', '🥛', 'fim', 1, 'lêi-tê'],
            ['NOITE', 'NOI-TE', '🌙', 'fim', 1, 'nôi-tê'],
            ['SORVETE', 'SOR-VE-TE', '🍦', 'fim', 2, 'sôr-vê-tê'],
            ['POTE', 'PO-TE', '🫙', 'fim', 1, 'pó-tê']
          ]
        },
        {
          id: 'TI',
          label: 'TI',
          words: [
            ['TIGRE', 'TI-GRE', '🐯', 'inicio', 0, 'tí-grê'],
            ['TIJOLO', 'TI-JO-LO', '🧱', 'inicio', 0, 'tí-jô-lô'],
            ['TIA', 'TI-A', '👩', 'inicio', 0, 'tí-á'],
            ['TIO', 'TI-O', '👨', 'inicio', 0, 'tí-ô'],
            ['TINTA', 'TIN-TA', '🎨', 'inicio', 0, 'tĩn-tá'],
            ['CORTINA', 'COR-TI-NA', '🪟', 'meio', 1, 'côr-tí-ná'],
            ['PATINS', 'PA-TINS', '🛼', 'fim', 1, 'pá-tĩns'],
            ['JABUTI', 'JA-BU-TI', '🐢', 'fim', 2, 'já-bú-tí'],
            ['FESTIM', 'FES-TIM', '🎉', 'fim', 1, 'fés-tĩm'],
            ['VÍTIMA', 'VÍ-TI-MA', '🚑', 'meio', 1, 'ví-tí-má']
          ]
        },
        {
          id: 'TO',
          label: 'TO',
          words: [
            ['TOMATE', 'TO-MA-TE', 'svg:tomate', 'inicio', 0, 'tô-má-tê'],
            ['TOALHA', 'TO-A-LHA', '🧻', 'inicio', 0, 'tô-á-lhá'],
            ['TOBIAS', 'TO-BI-AS', '👦', 'inicio', 0, 'tô-bí-ás'],
            ['TORTA', 'TOR-TA', '🥧', 'inicio', 0, 'tór-tá'],
            ['TOURO', 'TOU-RO', '🐂', 'inicio', 0, 'tôu-rô'],
            ['PATO', 'PA-TO', 'svg:pato', 'fim', 1, 'pá-tô'],
            ['GATO', 'GA-TO', 'svg:gato', 'fim', 1, 'gá-tô'],
            ['SAPATO', 'SA-PA-TO', 'svg:sapato', 'fim', 2, 'sá-pá-tô'],
            ['MOTO', 'MO-TO', '🏍️', 'fim', 1, 'mó-tô'],
            ['RATO', 'RA-TO', '🐭', 'fim', 1, 'rá-tô']
          ]
        },
        {
          id: 'TU',
          label: 'TU',
          words: [
            ['TUCANO', 'TU-CA-NO', '🦜', 'inicio', 0, 'tú-cã-nô'],
            ['TULIPA', 'TU-LI-PA', '🌷', 'inicio', 0, 'tú-lí-pá'],
            ['TUBARÃO', 'TU-BA-RÃO', '🦈', 'inicio', 0, 'tú-bá-rão'],
            ['TÚNEL', 'TÚ-NEL', '🚇', 'inicio', 0, 'tú-nél'],
            ['TURMA', 'TUR-MA', '🧒', 'inicio', 0, 'túr-má'],
            ['CINTURA', 'CIN-TU-RA', '👖', 'meio', 1, 'sĩn-tú-rá'],
            ['PINTURA', 'PIN-TU-RA', '🖼️', 'meio', 1, 'pĩn-tú-rá'],
            ['FUTURO', 'FU-TU-RO', '🚀', 'meio', 1, 'fú-tú-rô'],
            ['TATU', 'TA-TU', 'svg:tatu', 'fim', 1, 'tá-tú'],
            ['TUDO', 'TU-DO', '🌟', 'inicio', 0, 'tú-dô']
          ]
        }
      ]
    },

    // ==================== NÍVEL 18: LETRA V ====================
    {
      level: 18,
      id: 'v',
      title: 'Letra V',
      shortLabel: 'V',
      color: '#EF476F',
      groups: [
        {
          id: 'VA',
          label: 'VA',
          words: [
            ['VACA', 'VA-CA', 'svg:vaca', 'inicio', 0, 'vá-cá'],
            ['VASO', 'VA-SO', '🏺', 'inicio', 0, 'vá-zô'],
            ['VARA', 'VA-RA', '🎣', 'inicio', 0, 'vá-rá'],
            ['VAGALUME', 'VA-GA-LU-ME', '✨', 'inicio', 0, 'vá-gá-lú-mê'],
            ['VARANDA', 'VA-RAN-DA', '🏡', 'inicio', 0, 'vá-rãn-dá'],
            ['CAVALO', 'CA-VA-LO', 'svg:cavalo', 'meio', 1, 'cá-vá-lô'],
            ['GRAVATA', 'GRA-VA-TA', '👔', 'meio', 1, 'grá-vá-tá'],
            ['UVA', 'U-VA', '🍇', 'fim', 1, 'ú-vá'],
            ['LUVA', 'LU-VA', '🧤', 'fim', 1, 'lú-vá'],
            ['CHUVA', 'CHU-VA', '🌧️', 'fim', 1, 'xú-vá']
          ]
        },
        {
          id: 'VE',
          label: 'VE',
          words: [
            ['VELA', 'VE-LA', '🕯️', 'inicio', 0, 'vé-lá'],
            ['VENTO', 'VEN-TO', '💨', 'inicio', 0, 'vẽn-tô'],
            ['VESTIDO', 'VES-TI-DO', '👗', 'inicio', 0, 'vês-tí-dô'],
            ['VERDE', 'VER-DE', '🟢', 'inicio', 0, 'vêr-dê'],
            ['VEADO', 'VE-A-DO', '🦌', 'inicio', 0, 'vê-á-dô'],
            ['OVELHA', 'O-VE-LHA', '🐑', 'meio', 1, 'ô-vê-lhá'],
            ['SORVETE', 'SOR-VE-TE', '🍦', 'meio', 1, 'sôr-vê-tê'],
            ['GAVETA', 'GA-VE-TA', '🗄️', 'meio', 1, 'gá-vê-tá'],
            ['NEVE', 'NE-VE', '❄️', 'fim', 1, 'né-vê'],
            ['CHAVE', 'CHA-VE', '🔑', 'fim', 1, 'xá-vê']
          ]
        },
        {
          id: 'VI',
          label: 'VI',
          words: [
            ['VIOLÃO', 'VI-O-LÃO', '🎸', 'inicio', 0, 'ví-ô-lão'],
            ['VIDRO', 'VI-DRO', '🪟', 'inicio', 0, 'ví-drô'],
            ['VILA', 'VI-LA', '🏘️', 'inicio', 0, 'ví-lá'],
            ['VIDA', 'VI-DA', '🌱', 'inicio', 0, 'ví-dá'],
            ['VIAGEM', 'VI-A-GEM', '🧳', 'inicio', 0, 'ví-á-jẽm'],
            ['AVIÃO', 'A-VI-ÃO', '✈️', 'meio', 1, 'á-ví-ão'],
            ['NAVIO', 'NA-VI-O', '🚢', 'meio', 1, 'ná-ví-ô'],
            ['VIZINHO', 'VI-ZI-NHO', '🏘️', 'inicio', 0, 'ví-zí-nhô'],
            ['GAVIÃO', 'GA-VI-ÃO', '🦅', 'meio', 1, 'gá-ví-ão'],
            ['RAVI', 'RA-VI', '👦', 'fim', 1, 'rá-ví']
          ]
        },
        {
          id: 'VO',
          label: 'VO',
          words: [
            ['VOVÓ', 'VO-VÓ', '👵', 'inicio', 0, 'vô-vó'],
            ['VOVÔ', 'VO-VÔ', '👴', 'inicio', 0, 'vô-vô'],
            ['VOLTA', 'VOL-TA', '🔄', 'inicio', 0, 'vól-tá'],
            ['VOZ', 'VOZ', '🗣️', 'inicio', 0, 'vóz'],
            ['VOLANTE', 'VO-LAN-TE', '🚗', 'inicio', 0, 'vô-lãn-tê'],
            ['ÁRVORE', 'ÁR-VO-RE', '🌳', 'meio', 1, 'ár-vô-rê'],
            ['OVO', 'O-VO', '🥚', 'fim', 1, 'ô-vô'],
            ['POLVO', 'POL-VO', '🐙', 'fim', 1, 'pôl-vô'],
            ['TREVO', 'TRE-VO', '🍀', 'fim', 1, 'trê-vô'],
            ['NOVO', 'NO-VO', '✨', 'fim', 1, 'nô-vô']
          ]
        },
        {
          id: 'VU',
          label: 'VU',
          words: [
            ['VULCÃO', 'VUL-CÃO', '🌋', 'inicio', 0, 'vúl-cão'],
            ['VULTO', 'VUL-TO', '👤', 'inicio', 0, 'vúl-tô'],
            ['VUCO', 'VU-CO', '🎉', 'inicio', 0, 'vú-cô'],
            ['VUVUZELA', 'VU-VU-ZE-LA', '📣', 'inicio', 0, 'vú-vú-zé-lá'],
            ['REVULU', 'RE-VU-LU', '🌀', 'meio', 1, 'rê-vú-lú']
          ]
        }
      ]
    },

    // ==================== NÍVEL 19: LETRA W ====================
    {
      level: 19,
      id: 'w',
      title: 'Letra W',
      shortLabel: 'W',
      color: '#4CC9F0',
      groups: [
        {
          id: 'WA',
          label: 'WA',
          words: [
            ['WAFFLE', 'WAF-FLE', '🧇', 'inicio', 0, 'uá-flê'],
            ['WALLY', 'WAL-LY', '👦', 'inicio', 0, 'uá-lí'],
            ['WAGNER', 'WAG-NER', '🎵', 'inicio', 0, 'vág-nêr']
          ]
        },
        {
          id: 'WE',
          label: 'WE',
          words: [
            ['WEB', 'WEB', '🌐', 'inicio', 0, 'uéb'],
            ['WENDY', 'WEN-DY', '👧', 'inicio', 0, 'uẽn-dí'],
            ['WEBCAM', 'WEB-CAM', '📷', 'inicio', 0, 'uéb-cãm']
          ]
        },
        {
          id: 'WI',
          label: 'WI',
          words: [
            ['WIFI', 'WI-FI', '📶', 'inicio', 0, 'uái-fái'],
            ['WILLY', 'WIL-LY', '🐋', 'inicio', 0, 'uí-lí'],
            ['KIWI', 'KI-WI', '🥝', 'fim', 1, 'quí-ví']
          ]
        },
        {
          id: 'WO',
          label: 'WO',
          words: [
            ['WOODY', 'WOO-DY', '🤠', 'inicio', 0, 'uú-dí'],
            ['WOLF', 'WOLF', '🐺', 'inicio', 0, 'uólf']
          ]
        }
      ]
    },

    // ==================== NÍVEL 20: LETRA X ====================
    {
      level: 20,
      id: 'x',
      title: 'Letra X',
      shortLabel: 'X',
      color: '#7B61FF',
      groups: [
        {
          id: 'XA',
          label: 'XA',
          words: [
            ['XALE', 'XA-LE', '🧣', 'inicio', 0, 'xá-lê'],
            ['XADREZ', 'XA-DREZ', '♟️', 'inicio', 0, 'xá-drêz'],
            ['XAROPE', 'XA-RO-PE', '🧴', 'inicio', 0, 'xá-ró-pê'],
            ['CAIXA', 'CAI-XA', '📦', 'fim', 1, 'cái-xá'],
            ['FAIXA', 'FAI-XA', '🎗️', 'fim', 1, 'fái-xá'],
            ['AMEIXA', 'A-MEI-XA', '🍇', 'fim', 2, 'á-mêi-xá'],
            ['BRUXA', 'BRU-XA', '🧙', 'fim', 1, 'brú-xá'],
            ['COXA', 'CO-XA', '🍗', 'fim', 1, 'cô-xá']
          ]
        },
        {
          id: 'XE',
          label: 'XE',
          words: [
            ['XERIFE', 'XE-RI-FE', '🤠', 'inicio', 0, 'xê-rí-fê'],
            ['XERETA', 'XE-RE-TA', '👀', 'inicio', 0, 'xê-rê-tá'],
            ['PEIXE', 'PEI-XE', '🐟', 'fim', 1, 'pêi-xê'],
            ['MEXER', 'ME-XER', '🥄', 'fim', 1, 'mê-xêr'],
            ['ENXER', 'EN-XER', '💧', 'fim', 1, 'ẽn-xêr'],
            ['LIXEIRA', 'LI-XEI-RA', '🗑️', 'meio', 1, 'lí-xêi-rá']
          ]
        },
        {
          id: 'XI',
          label: 'XI',
          words: [
            ['XÍCARA', 'XÍ-CA-RA', '☕', 'inicio', 0, 'xí-cá-rá'],
            ['XILOFONE', 'XI-LO-FO-NE', '🎹', 'inicio', 0, 'xí-lô-fô-nê'],
            ['ABACAXI', 'A-BA-CA-XI', '🍍', 'fim', 3, 'á-bá-cá-xí'],
            ['MEXIRICA', 'ME-XI-RI-CA', '🍊', 'meio', 1, 'mê-xí-rí-cá'],
            ['PEIXINHO', 'PEI-XI-NHO', '🐠', 'meio', 1, 'pêi-xí-nhô'],
            ['TÁXI', 'TÁ-XI', '🚕', 'fim', 1, 'tá-ksí']
          ]
        },
        {
          id: 'XO',
          label: 'XO',
          words: [
            ['XODÓ', 'XO-DÓ', '❤️', 'inicio', 0, 'xô-dó'],
            ['XÔ', 'XÔ', '✋', 'inicio', 0, 'xô'],
            ['LIXO', 'LI-XO', '🗑️', 'fim', 1, 'lí-xô'],
            ['ROXO', 'RO-XO', '🟣', 'fim', 1, 'rô-xô'],
            ['LUXO', 'LU-XO', '💎', 'fim', 1, 'lú-xô'],
            ['PEIXOTO', 'PEI-XO-TO', '🐟', 'meio', 1, 'pêi-xô-tô']
          ]
        },
        {
          id: 'XU',
          label: 'XU',
          words: [
            ['XUXA', 'XU-XA', '👧', 'inicio', 0, 'xú-xá'],
            ['XUXINHA', 'XU-XI-NHA', '🎀', 'inicio', 0, 'xú-xí-nhá'],
            ['CAXUMBA', 'CA-XUM-BA', '🤒', 'meio', 1, 'cá-xũm-bá'],
            ['ENXUTO', 'EN-XU-TO', '🧺', 'meio', 1, 'ẽn-xú-tô'],
            ['XUCRO', 'XU-CRO', '🐴', 'inicio', 0, 'xú-crô']
          ]
        }
      ]
    },

    // ==================== NÍVEL 21: LETRA Y ====================
    {
      level: 21,
      id: 'y',
      title: 'Letra Y',
      shortLabel: 'Y',
      color: '#FF9F1C',
      groups: [
        {
          id: 'YA',
          label: 'YA',
          words: [
            ['YAKULT', 'YA-KULT', '🥛', 'inicio', 0, 'iá-cúlt'],
            ['YAKISOBA', 'YA-KI-SO-BA', '🍜', 'inicio', 0, 'iá-quí-sô-bá'],
            ['YASMIN', 'YAS-MIN', '🌸', 'inicio', 0, 'iás-mĩn']
          ]
        },
        {
          id: 'YE',
          label: 'YE',
          words: [
            ['YETI', 'YE-TI', '🐾', 'inicio', 0, 'ié-tí'],
            ['YEN', 'YEN', '💴', 'inicio', 0, 'iẽn']
          ]
        },
        {
          id: 'YO',
          label: 'YO',
          words: [
            ['YOGA', 'YO-GA', '🧘', 'inicio', 0, 'ió-gá'],
            ['YOYO', 'YO-YO', '🪀', 'inicio', 0, 'iô-iô'],
            ['YOUTUBE', 'YOU-TU-BE', '▶️', 'inicio', 0, 'iú-tú-bê']
          ]
        },
        {
          id: 'YU',
          label: 'YU',
          words: [
            ['YURI', 'YU-RI', '👦', 'inicio', 0, 'iú-rí'],
            ['YUKI', 'YU-KI', '❄️', 'inicio', 0, 'iú-quí']
          ]
        }
      ]
    },

    // ==================== NÍVEL 22: LETRA Z ====================
    {
      level: 22,
      id: 'z',
      title: 'Letra Z',
      shortLabel: 'Z',
      color: '#2EC4B6',
      groups: [
        {
          id: 'ZA',
          label: 'ZA',
          words: [
            ['ZANGA', 'ZAN-GA', '😠', 'inicio', 0, 'zãn-gá'],
            ['ZAP', 'ZAP', '💬', 'inicio', 0, 'záp'],
            ['PIZZA', 'PIZ-ZA', '🍕', 'fim', 1, 'pí-zá'],
            ['BELEZA', 'BE-LE-ZA', '✨', 'fim', 2, 'bê-lê-zá'],
            ['NATUREZA', 'NA-TU-RE-ZA', '🌳', 'fim', 3, 'ná-tú-rê-zá'],
            ['CINZA', 'CIN-ZA', '🌫️', 'fim', 1, 'sĩn-zá'],
            ['REZA', 'RE-ZA', '🙏', 'fim', 1, 'ré-zá']
          ]
        },
        {
          id: 'ZE',
          label: 'ZE',
          words: [
            ['ZEBRA', 'ZE-BRA', '🦓', 'inicio', 0, 'zê-brá'],
            ['ZERO', 'ZE-RO', '0️⃣', 'inicio', 0, 'zé-rô'],
            ['AZEITE', 'A-ZEI-TE', '🫒', 'meio', 1, 'á-zêi-tê'],
            ['DOZE', 'DO-ZE', '🔢', 'fim', 1, 'dô-zê'],
            ['TREZE', 'TRE-ZE', '🔢', 'fim', 1, 'trê-zê'],
            ['QUINZE', 'QUIN-ZE', '🔢', 'fim', 1, 'quĩn-zê']
          ]
        },
        {
          id: 'ZI',
          label: 'ZI',
          words: [
            ['ZÍPER', 'ZÍ-PER', '🧥', 'inicio', 0, 'zí-pêr'],
            ['VIZINHO', 'VI-ZI-NHO', '🏘️', 'meio', 1, 'ví-zí-nhô'],
            ['COZINHA', 'CO-ZI-NHA', '🍳', 'meio', 1, 'cô-zí-nhá'],
            ['BUZINA', 'BU-ZI-NA', '📯', 'meio', 1, 'bú-zí-ná'],
            ['DÚZIA', 'DÚ-ZI-A', '🥚', 'meio', 1, 'dú-zí-á'],
            ['AZIA', 'A-ZI-A', '🔥', 'meio', 1, 'á-zí-á']
          ]
        },
        {
          id: 'ZO',
          label: 'ZO',
          words: [
            ['ZONA', 'ZO-NA', '🗺️', 'inicio', 0, 'zô-ná'],
            ['ZORRO', 'ZOR-RO', '🎭', 'inicio', 0, 'zôr-rô'],
            ['ZOOLÓGICO', 'ZO-O-LÓ-GI-CO', '🦁', 'inicio', 0, 'zô-ô-ló-jí-cô'],
            ['ZOMBIE', 'ZOM-BIE', '🧟', 'inicio', 0, 'zõm-bí'],
            ['AZOTO', 'A-ZO-TO', '🧪', 'meio', 1, 'á-zó-tô'],
            ['GOZO', 'GO-ZO', '😄', 'fim', 1, 'gô-zô']
          ]
        },
        {
          id: 'ZU',
          label: 'ZU',
          words: [
            ['AZUL', 'A-ZUL', '🔵', 'fim', 1, 'á-zúl'],
            ['ZUMBI', 'ZUM-BI', '🧟', 'inicio', 0, 'zũm-bí'],
            ['ZUNIDO', 'ZU-NI-DO', '🐝', 'inicio', 0, 'zú-ní-dô'],
            ['ZURRO', 'ZUR-RO', '🫏', 'inicio', 0, 'zúr-rô'],
            ['AZULÃO', 'A-ZU-LÃO', '🐦', 'meio', 1, 'á-zú-lão']
          ]
        }
      ]
    }
  );
})(window);
