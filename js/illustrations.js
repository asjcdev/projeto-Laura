(function (global) {
  'use strict';

  function wrap(inner, bg = '#FFF5E4') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="100%" height="100%" aria-hidden="true">
      <rect x="6" y="6" width="228" height="188" rx="32" fill="${bg}"/>
      ${inner}
    </svg>`;
  }

  const SVGS = {
    laura: wrap(`
      <circle cx="38" cy="40" r="10" fill="#FFD166" opacity="0.7"/>
      <circle cx="204" cy="46" r="8" fill="#FF70A6" opacity="0.6"/>
      <path d="M196 142l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#FFD166"/>
      <path d="M40 130l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#4CC9F0"/>
      <!-- Pigtails -->
      <circle cx="64" cy="108" r="24" fill="#6D432B"/>
      <circle cx="176" cy="108" r="24" fill="#6D432B"/>
      <!-- Hair bows -->
      <ellipse cx="78" cy="84" rx="12" ry="7" transform="rotate(-25 78 84)" fill="#FF6B8B"/>
      <ellipse cx="162" cy="84" rx="12" ry="7" transform="rotate(25 162 84)" fill="#FF6B8B"/>
      <!-- Shoulders / dress -->
      <path d="M72 192 C72 156 168 156 168 192 Z" fill="#FF6B8B"/>
      <path d="M98 164 Q120 178 142 164 L138 154 L102 154 Z" fill="#FFFFFF"/>
      <!-- Head -->
      <circle cx="120" cy="104" r="46" fill="#F9C9A8"/>
      <!-- Hair bangs -->
      <path d="M74 102 C74 58 166 58 166 102 C154 78 134 76 120 86 C106 76 86 78 74 102 Z" fill="#6D432B"/>
      <!-- Blush -->
      <ellipse cx="92" cy="116" rx="9" ry="5" fill="#FF8FA3" opacity="0.55"/>
      <ellipse cx="148" cy="116" rx="9" ry="5" fill="#FF8FA3" opacity="0.55"/>
      <!-- Eyes -->
      <circle cx="102" cy="106" r="6" fill="#2B2D42"/>
      <circle cx="138" cy="106" r="6" fill="#2B2D42"/>
      <circle cx="104" cy="104" r="2.2" fill="#FFFFFF"/>
      <circle cx="140" cy="104" r="2.2" fill="#FFFFFF"/>
      <!-- Smile -->
      <path d="M104 124 Q120 140 136 124" stroke="#B5485D" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Crown star -->
      <path d="M120 26l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z" fill="#FFD166" stroke="#F4A261" stroke-width="2"/>
    `, '#FFF0F6'),

    bala: wrap(`
      <ellipse cx="120" cy="164" rx="64" ry="12" fill="#FFD6E0" opacity="0.7"/>
      <g transform="rotate(-18 120 100)">
        <!-- Left wrapper -->
        <polygon points="34,70 78,94 78,106 34,130 48,100" fill="#FFD166" stroke="#F4A261" stroke-width="4" stroke-linejoin="round"/>
        <line x1="48" y1="86" x2="74" y2="96" stroke="#E76F51" stroke-width="3" stroke-linecap="round"/>
        <line x1="48" y1="114" x2="74" y2="104" stroke="#E76F51" stroke-width="3" stroke-linecap="round"/>
        <!-- Right wrapper -->
        <polygon points="206,70 162,94 162,106 206,130 192,100" fill="#FFD166" stroke="#F4A261" stroke-width="4" stroke-linejoin="round"/>
        <line x1="192" y1="86" x2="166" y2="96" stroke="#E76F51" stroke-width="3" stroke-linecap="round"/>
        <line x1="192" y1="114" x2="166" y2="104" stroke="#E76F51" stroke-width="3" stroke-linecap="round"/>
        <!-- Candy body -->
        <rect x="72" y="64" width="96" height="72" rx="36" fill="#FF6B8B" stroke="#E0476D" stroke-width="5"/>
        <!-- Stripes -->
        <path d="M98 67 Q108 100 98 133" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.85"/>
        <path d="M126 67 Q136 100 126 133" stroke="#FFD166" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.9"/>
        <!-- Shine -->
        <ellipse cx="108" cy="80" rx="22" ry="7" fill="#FFFFFF" opacity="0.45"/>
      </g>
      <!-- Sparkles -->
      <path d="M50 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FF9F1C"/>
      <path d="M192 140l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#4CC9F0"/>
    `, '#FFF0F5'),

    bola: wrap(`
      <ellipse cx="120" cy="168" rx="52" ry="11" fill="#CBEFF0"/>
      <circle cx="120" cy="98" r="62" fill="#FFFFFF" stroke="#2B2D42" stroke-width="5"/>
      <!-- Center pentagon -->
      <polygon points="120,70 144,88 135,116 105,116 96,88" fill="#2EC4B6" stroke="#2B2D42" stroke-width="4" stroke-linejoin="round"/>
      <!-- Panels -->
      <path d="M120 70 V36" stroke="#2B2D42" stroke-width="4"/>
      <path d="M144 88 L176 74" stroke="#2B2D42" stroke-width="4"/>
      <path d="M135 116 L158 148" stroke="#2B2D42" stroke-width="4"/>
      <path d="M105 116 L82 148" stroke="#2B2D42" stroke-width="4"/>
      <path d="M96 88 L64 74" stroke="#2B2D42" stroke-width="4"/>
      <!-- Corner accents -->
      <path d="M95 42 A62 62 0 0 1 145 42 L120 52 Z" fill="#FF6B8B"/>
      <path d="M178 96 A62 62 0 0 1 164 142 L152 122 Z" fill="#FFD166"/>
      <path d="M62 96 A62 62 0 0 0 76 142 L88 122 Z" fill="#4CC9F0"/>
      <ellipse cx="96" cy="68" rx="12" ry="6" transform="rotate(-30 96 68)" fill="#FFFFFF" opacity="0.65"/>
    `, '#E9FBF9'),

    bolo: wrap(`
      <ellipse cx="120" cy="166" rx="76" ry="12" fill="#FDE2C8"/>
      <!-- Plate -->
      <ellipse cx="120" cy="158" rx="74" ry="14" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="4"/>
      <!-- Cake base -->
      <rect x="62" y="102" width="116" height="54" rx="12" fill="#F4A261" stroke="#C76D2E" stroke-width="4"/>
      <!-- Middle cream stripe -->
      <rect x="62" y="124" width="116" height="12" fill="#FFF3B0"/>
      <!-- Frosting drips -->
      <path d="M58 102 C58 84 182 84 182 102 C182 114 166 118 160 108 C154 124 138 122 134 108 C126 126 110 124 106 108 C98 122 82 122 76 108 C70 116 58 114 58 102 Z" fill="#FF70A6" stroke="#E0476D" stroke-width="4" stroke-linejoin="round"/>
      <!-- Sprinkles -->
      <rect x="86" y="96" width="8" height="4" rx="2" fill="#FFD166" transform="rotate(-20 86 96)"/>
      <rect x="116" y="92" width="8" height="4" rx="2" fill="#4CC9F0" transform="rotate(15 116 92)"/>
      <rect x="148" y="98" width="8" height="4" rx="2" fill="#52B788" transform="rotate(-12 148 98)"/>
      <!-- Candle -->
      <rect x="112" y="54" width="16" height="36" rx="5" fill="#4CC9F0" stroke="#2B7BB9" stroke-width="3"/>
      <line x1="112" y1="68" x2="128" y2="62" stroke="#FFFFFF" stroke-width="4"/>
      <line x1="112" y1="80" x2="128" y2="74" stroke="#FFFFFF" stroke-width="4"/>
      <!-- Flame -->
      <path d="M120 26 C132 40 130 52 120 54 C110 52 108 40 120 26 Z" fill="#FFD166" stroke="#FF9F1C" stroke-width="2"/>
      <ellipse cx="120" cy="45" rx="4" ry="7" fill="#FFF8D6"/>
    `, '#FFF4E6'),

    pato: wrap(`
      <!-- Water -->
      <path d="M26 154 Q52 142 78 154 T130 154 T182 154 T214 154 V178 Q214 188 200 188 H40 Q26 188 26 178 Z" fill="#4CC9F0" opacity="0.6"/>
      <!-- Body -->
      <path d="M58 124 C58 96 150 96 172 114 C188 106 196 102 198 112 C196 144 166 158 120 158 C78 158 58 144 58 124 Z" fill="#FFD166" stroke="#E09F1F" stroke-width="4" stroke-linejoin="round"/>
      <!-- Wing -->
      <path d="M98 126 C116 112 148 116 152 132 C136 146 108 142 98 126 Z" fill="#FFBE3D" stroke="#E09F1F" stroke-width="3.5"/>
      <!-- Head -->
      <circle cx="88" cy="80" r="32" fill="#FFD166" stroke="#E09F1F" stroke-width="4"/>
      <!-- Tuft -->
      <path d="M90 48 C96 36 108 38 102 52" fill="#FFD166" stroke="#E09F1F" stroke-width="4" stroke-linecap="round"/>
      <!-- Beak -->
      <path d="M58 80 C40 76 36 90 58 96 C66 94 66 84 58 80 Z" fill="#FF7B00" stroke="#CC5500" stroke-width="3.5"/>
      <!-- Eye -->
      <circle cx="78" cy="76" r="5.5" fill="#2B2D42"/>
      <circle cx="80" cy="74" r="2" fill="#FFFFFF"/>
      <!-- Blush -->
      <ellipse cx="92" cy="89" rx="7" ry="4" fill="#FF8FA3" opacity="0.6"/>
    `, '#EBF9FF'),

    gato: wrap(`
      <ellipse cx="120" cy="170" rx="56" ry="10" fill="#FDE1C3"/>
      <!-- Tail -->
      <path d="M164 148 C196 148 202 108 182 96" stroke="#FF9F1C" stroke-width="14" fill="none" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="120" cy="142" rx="48" ry="30" fill="#FF9F1C" stroke="#D97706" stroke-width="4"/>
      <ellipse cx="120" cy="148" rx="26" ry="20" fill="#FFF3D6"/>
      <!-- Ears -->
      <polygon points="74,78 68,36 104,58" fill="#FF9F1C" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="80,70 76,48 96,61" fill="#FFB3C6"/>
      <polygon points="166,78 172,36 136,58" fill="#FF9F1C" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="160,70 164,48 144,61" fill="#FFB3C6"/>
      <!-- Head -->
      <ellipse cx="120" cy="88" rx="50" ry="40" fill="#FF9F1C" stroke="#D97706" stroke-width="4"/>
      <!-- Forehead stripes -->
      <path d="M110 52 L114 66 M120 49 L120 64 M130 52 L126 66" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
      <!-- Eyes -->
      <circle cx="98" cy="86" r="7" fill="#2B2D42"/>
      <circle cx="142" cy="86" r="7" fill="#2B2D42"/>
      <circle cx="100" cy="83" r="2.5" fill="#FFFFFF"/>
      <circle cx="144" cy="83" r="2.5" fill="#FFFFFF"/>
      <!-- Nose & smile -->
      <polygon points="114,96 126,96 120,104" fill="#FF6B8B"/>
      <path d="M108 106 Q114 114 120 105 Q126 114 132 106" stroke="#2B2D42" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Whiskers -->
      <line x1="60" y1="92" x2="86" y2="96" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="104" x2="86" y2="102" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="180" y1="92" x2="154" y2="96" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="180" y1="104" x2="154" y2="102" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
    `, '#FFF4E0'),

    sapo: wrap(`
      <!-- Lily pad -->
      <ellipse cx="120" cy="158" rx="84" ry="20" fill="#40916C"/>
      <polygon points="172,152 210,142 204,164" fill="#E8FAF0"/>
      <!-- Back legs -->
      <ellipse cx="66" cy="144" rx="22" ry="14" transform="rotate(-15 66 144)" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <ellipse cx="174" cy="144" rx="22" ry="14" transform="rotate(15 174 144)" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <!-- Body -->
      <ellipse cx="120" cy="126" rx="54" ry="38" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <ellipse cx="120" cy="138" rx="34" ry="22" fill="#D8F3DC"/>
      <!-- Eyes bumps -->
      <circle cx="88" cy="76" r="24" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <circle cx="152" cy="76" r="24" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <circle cx="88" cy="76" r="14" fill="#FFFFFF"/>
      <circle cx="152" cy="76" r="14" fill="#FFFFFF"/>
      <circle cx="91" cy="76" r="7" fill="#2B2D42"/>
      <circle cx="149" cy="76" r="7" fill="#2B2D42"/>
      <circle cx="93" cy="73" r="2.5" fill="#FFFFFF"/>
      <circle cx="151" cy="73" r="2.5" fill="#FFFFFF"/>
      <!-- Cheeks & smile -->
      <ellipse cx="82" cy="112" rx="9" ry="5" fill="#FF8FA3" opacity="0.65"/>
      <ellipse cx="158" cy="112" rx="9" ry="5" fill="#FF8FA3" opacity="0.65"/>
      <path d="M88 112 Q120 132 152 112" stroke="#1B4332" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    `, '#E8FAF0'),

    dado: wrap(`
      <ellipse cx="120" cy="170" rx="58" ry="12" fill="#CBEFF9"/>
      <g transform="rotate(-12 120 98)">
        <rect x="64" y="42" width="112" height="112" rx="22" fill="#FFFFFF" stroke="#4CC9F0" stroke-width="6"/>
        <circle cx="92" cy="70" r="10" fill="#FF6B8B"/>
        <circle cx="148" cy="70" r="10" fill="#FF6B8B"/>
        <circle cx="120" cy="98" r="10" fill="#7B61FF"/>
        <circle cx="92" cy="126" r="10" fill="#FF6B8B"/>
        <circle cx="148" cy="126" r="10" fill="#FF6B8B"/>
      </g>
      <path d="M46 58l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD166"/>
      <path d="M196 130l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#52B788"/>
    `, '#ECF8FF'),

    vaca: wrap(`
      <ellipse cx="120" cy="168" rx="68" ry="12" fill="#D8F3DC"/>
      <!-- Ears -->
      <ellipse cx="60" cy="84" rx="20" ry="11" transform="rotate(-22 60 84)" fill="#FFFFFF" stroke="#2B2D42" stroke-width="4"/>
      <ellipse cx="180" cy="84" rx="20" ry="11" transform="rotate(22 180 84)" fill="#FFFFFF" stroke="#2B2D42" stroke-width="4"/>
      <!-- Horns -->
      <path d="M88 54 C80 34 94 34 100 50" fill="#FFD166" stroke="#D97706" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M152 54 C160 34 146 34 140 50" fill="#FFD166" stroke="#D97706" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Head -->
      <rect x="68" y="48" width="104" height="106" rx="46" fill="#FFFFFF" stroke="#2B2D42" stroke-width="4"/>
      <!-- Spots -->
      <ellipse cx="90" cy="74" rx="18" ry="14" fill="#3D405B"/>
      <ellipse cx="152" cy="88" rx="16" ry="20" fill="#3D405B"/>
      <!-- Eyes -->
      <circle cx="96" cy="94" r="6" fill="#2B2D42"/>
      <circle cx="144" cy="94" r="6" fill="#2B2D42"/>
      <circle cx="98" cy="92" r="2.2" fill="#FFFFFF"/>
      <circle cx="146" cy="92" r="2.2" fill="#FFFFFF"/>
      <!-- Snout -->
      <ellipse cx="120" cy="134" rx="42" ry="26" fill="#FFB3C6" stroke="#2B2D42" stroke-width="4"/>
      <circle cx="104" cy="130" r="5" fill="#7A3E4C"/>
      <circle cx="136" cy="130" r="5" fill="#7A3E4C"/>
      <path d="M106 144 Q120 154 134 144" stroke="#7A3E4C" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `, '#F2FBF4'),

    fada: wrap(`
      <!-- Wings -->
      <ellipse cx="78" cy="108" rx="42" ry="28" transform="rotate(-24 78 108)" fill="#C7F9FF" stroke="#4CC9F0" stroke-width="4" opacity="0.9"/>
      <ellipse cx="162" cy="108" rx="42" ry="28" transform="rotate(24 162 108)" fill="#C7F9FF" stroke="#4CC9F0" stroke-width="4" opacity="0.9"/>
      <ellipse cx="86" cy="142" rx="28" ry="18" transform="rotate(18 86 142)" fill="#FFE5F1" stroke="#FF70A6" stroke-width="3.5"/>
      <ellipse cx="154" cy="142" rx="28" ry="18" transform="rotate(-18 154 142)" fill="#FFE5F1" stroke="#FF70A6" stroke-width="3.5"/>
      <!-- Dress -->
      <polygon points="120,104 82,172 158,172" fill="#FF70A6" stroke="#E0476D" stroke-width="4" stroke-linejoin="round"/>
      <!-- Hair -->
      <circle cx="120" cy="76" r="32" fill="#FFD166"/>
      <!-- Head -->
      <circle cx="120" cy="80" r="26" fill="#F9C9A8" stroke="#E5A77E" stroke-width="2"/>
      <!-- Eyes & smile -->
      <circle cx="110" cy="78" r="4" fill="#2B2D42"/>
      <circle cx="130" cy="78" r="4" fill="#2B2D42"/>
      <path d="M112 90 Q120 98 128 90" stroke="#B5485D" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Wand -->
      <line x1="156" y1="126" x2="196" y2="66" stroke="#8D5524" stroke-width="5" stroke-linecap="round"/>
      <path d="M196 44l4 11 12 1-9 7 3 12-10-6-10 6 3-12-9-7 12-1z" fill="#FFD166" stroke="#F4A261" stroke-width="2"/>
      <path d="M48 50l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFD166"/>
    `, '#FFF0F8'),

    mala: wrap(`
      <ellipse cx="120" cy="170" rx="70" ry="11" fill="#F8DDD4"/>
      <!-- Handle -->
      <path d="M90 66 V48 Q90 36 102 36 H138 Q150 36 150 48 V66" stroke="#8D5524" stroke-width="10" fill="none" stroke-linecap="round"/>
      <!-- Suitcase body -->
      <rect x="44" y="64" width="152" height="98" rx="18" fill="#E76F51" stroke="#B5462D" stroke-width="5"/>
      <!-- Straps -->
      <rect x="78" y="64" width="14" height="98" fill="#FFD166"/>
      <rect x="148" y="64" width="14" height="98" fill="#FFD166"/>
      <!-- Buckles -->
      <rect x="74" y="106" width="22" height="16" rx="4" fill="#B5462D"/>
      <rect x="144" y="106" width="22" height="16" rx="4" fill="#B5462D"/>
      <!-- Stickers -->
      <circle cx="120" cy="108" r="16" fill="#4CC9F0" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M120 96l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#FFD166"/>
      <!-- Feet -->
      <rect x="64" y="160" width="16" height="8" rx="4" fill="#2B2D42"/>
      <rect x="160" y="160" width="16" height="8" rx="4" fill="#2B2D42"/>
    `, '#FFF1EC'),

    pipa: wrap(`
      <!-- String tail -->
      <path d="M126 146 C110 162 150 168 122 186" stroke="#2B2D42" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- Tail bows -->
      <polygon points="122,158 108,152 108,164" fill="#FF6B8B"/>
      <polygon points="122,158 136,152 136,164" fill="#FF6B8B"/>
      <polygon points="136,174 122,168 122,180" fill="#FFD166"/>
      <polygon points="136,174 150,168 150,180" fill="#FFD166"/>
      <!-- Diamond kite -->
      <g transform="rotate(14 120 88)">
        <polygon points="120,24 176,88 120,148 64,88" fill="#00BBF9" stroke="#2B2D42" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="120,24 176,88 120,88" fill="#FFD166" stroke="#2B2D42" stroke-width="3"/>
        <polygon points="120,88 64,88 120,148" fill="#FF6B8B" stroke="#2B2D42" stroke-width="3"/>
        <polygon points="120,88 176,88 120,148" fill="#52B788" stroke="#2B2D42" stroke-width="3"/>
        <line x1="120" y1="24" x2="120" y2="148" stroke="#2B2D42" stroke-width="3.5"/>
        <line x1="64" y1="88" x2="176" y2="88" stroke="#2B2D42" stroke-width="3.5"/>
      </g>
      <!-- Clouds -->
      <ellipse cx="48" cy="54" rx="22" ry="12" fill="#FFFFFF" opacity="0.9"/>
      <ellipse cx="192" cy="48" rx="18" ry="10" fill="#FFFFFF" opacity="0.9"/>
    `, '#E6F7FF'),

    foca: wrap(`
      <ellipse cx="120" cy="166" rx="74" ry="14" fill="#CBEFF9"/>
      <!-- Body -->
      <path d="M54 154 C54 104 96 64 124 64 C152 64 166 106 176 138 C186 136 202 128 206 138 C206 154 186 164 162 164 H68 C58 164 54 160 54 154 Z" fill="#6C9AC4" stroke="#3A5F85" stroke-width="4" stroke-linejoin="round"/>
      <!-- Flipper -->
      <ellipse cx="116" cy="148" rx="26" ry="12" transform="rotate(-10 116 148)" fill="#527FA8" stroke="#3A5F85" stroke-width="3.5"/>
      <!-- Belly -->
      <path d="M84 114 C96 108 112 118 112 146 H74 C74 130 78 118 84 114 Z" fill="#BBD6EE" opacity="0.7"/>
      <!-- Snout -->
      <ellipse cx="102" cy="94" rx="18" ry="12" fill="#DCEAF7"/>
      <circle cx="96" cy="89" r="5" fill="#2B2D42"/>
      <!-- Eyes -->
      <circle cx="108" cy="76" r="5.5" fill="#2B2D42"/>
      <circle cx="110" cy="74" r="2" fill="#FFFFFF"/>
      <!-- Smile -->
      <path d="M92 98 Q100 104 108 98" stroke="#2B2D42" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Ball on nose! -->
      <circle cx="88" cy="48" r="20" fill="#FF6B8B" stroke="#E0476D" stroke-width="3"/>
      <path d="M74 36 Q90 48 102 60" stroke="#FFD166" stroke-width="6" fill="none"/>
      <circle cx="82" cy="42" r="4" fill="#FFFFFF" opacity="0.65"/>
    `, '#EAF6FF'),

    tatu: wrap(`
      <ellipse cx="120" cy="166" rx="74" ry="12" fill="#E8E1DC"/>
      <!-- Tail -->
      <path d="M174 138 Q206 144 214 156" stroke="#B5838D" stroke-width="10" stroke-linecap="round"/>
      <!-- Feet -->
      <rect x="80" y="144" width="16" height="20" rx="7" fill="#9D6B75" stroke="#6D454F" stroke-width="3.5"/>
      <rect x="136" y="144" width="16" height="20" rx="7" fill="#9D6B75" stroke="#6D454F" stroke-width="3.5"/>
      <!-- Shell -->
      <path d="M62 142 C62 82 178 82 178 142 Z" fill="#B5838D" stroke="#6D454F" stroke-width="4" stroke-linejoin="round"/>
      <!-- Shell bands -->
      <path d="M98 94 V142 M120 88 V142 M142 94 V142" stroke="#6D454F" stroke-width="5" stroke-linecap="round"/>
      <path d="M76 116 Q120 106 164 116" stroke="#E5989B" stroke-width="4" fill="none"/>
      <!-- Head -->
      <path d="M66 116 C38 118 26 132 34 142 C46 146 66 144 74 136 Z" fill="#D4A5AE" stroke="#6D454F" stroke-width="4" stroke-linejoin="round"/>
      <!-- Ear -->
      <ellipse cx="64" cy="108" rx="7" ry="14" transform="rotate(-18 64 108)" fill="#D4A5AE" stroke="#6D454F" stroke-width="3.5"/>
      <!-- Eye & nose -->
      <circle cx="52" cy="126" r="4" fill="#2B2D42"/>
      <circle cx="32" cy="137" r="4" fill="#6D454F"/>
    `, '#FBF2F3'),

    lata: wrap(`
      <ellipse cx="120" cy="168" rx="52" ry="11" fill="#CBEFF0"/>
      <!-- Cylinder body -->
      <rect x="74" y="48" width="92" height="114" rx="10" fill="#B8C4CC" stroke="#5C6B73" stroke-width="4"/>
      <!-- Label -->
      <rect x="74" y="76" width="92" height="62" fill="#2EC4B6" stroke="#5C6B73" stroke-width="3"/>
      <circle cx="120" cy="107" r="18" fill="#FFD166"/>
      <path d="M120 96l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#FF6B8B"/>
      <!-- Top rim -->
      <ellipse cx="120" cy="48" rx="46" ry="14" fill="#DCE4EA" stroke="#5C6B73" stroke-width="4"/>
      <ellipse cx="120" cy="48" rx="34" ry="8" fill="#9AAAB5"/>
      <!-- Bottom rim -->
      <path d="M74 162 A46 12 0 0 0 166 162" fill="none" stroke="#5C6B73" stroke-width="4"/>
      <!-- Shine -->
      <rect x="86" y="56" width="8" height="98" rx="4" fill="#FFFFFF" opacity="0.45"/>
    `, '#E9FAF8'),

    copo: wrap(`
      <ellipse cx="120" cy="170" rx="48" ry="10" fill="#C9F7E9"/>
      <!-- Straw -->
      <path d="M138 92 L152 30 L172 30" stroke="#FF6B8B" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Glass body -->
      <polygon points="74,64 166,64 152,164 88,164" fill="#FFFFFF" fill-opacity="0.85" stroke="#2B2D42" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Juice inside -->
      <polygon points="80,92 160,92 149,160 91,160" fill="#FFD166"/>
      <ellipse cx="120" cy="92" rx="40" ry="8" fill="#FFBE3D"/>
      <!-- Bubbles -->
      <circle cx="106" cy="118" r="5" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="132" cy="136" r="4" fill="#FFFFFF" opacity="0.7"/>
      <!-- Glass shine -->
      <line x1="90" y1="76" x2="98" y2="148" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
    `, '#EAFCF6'),

    boca: wrap(`
      <!-- Sparkle hearts -->
      <path d="M52 54 C46 44 34 48 38 60 L52 72 L66 60 C70 48 58 44 52 54 Z" fill="#FF70A6"/>
      <path d="M192 48 C187 40 177 44 180 54 L192 64 L204 54 C207 44 197 40 192 48 Z" fill="#FFD166"/>
      <!-- Outer lips -->
      <path d="M40 96 C66 64 98 62 120 78 C142 62 174 64 200 96 C192 146 156 164 120 164 C84 164 48 146 40 96 Z" fill="#EF476F" stroke="#B52248" stroke-width="5" stroke-linejoin="round"/>
      <!-- Open smile -->
      <path d="M58 98 C86 112 154 112 182 98 C174 134 148 146 120 146 C92 146 66 134 58 98 Z" fill="#7A1D36"/>
      <!-- Teeth -->
      <path d="M64 100 C92 111 148 111 176 100 L172 116 C144 123 96 123 68 116 Z" fill="#FFFFFF"/>
      <!-- Tongue -->
      <path d="M88 134 Q120 116 152 134 Q138 146 120 146 Q102 146 88 134 Z" fill="#FF8FA3"/>
      <!-- Gloss -->
      <ellipse cx="92" cy="80" rx="14" ry="5" transform="rotate(-12 92 80)" fill="#FFFFFF" opacity="0.5"/>
    `, '#FFF0F3'),

    banana: wrap(`
      <ellipse cx="122" cy="166" rx="64" ry="11" fill="#FBEBC0"/>
      <!-- Back banana -->
      <path d="M68 48 C56 102 96 144 168 146 C176 146 180 134 172 130 C118 122 86 92 84 48 Z" fill="#F4C430" stroke="#C99A00" stroke-width="4" stroke-linejoin="round"/>
      <!-- Front banana -->
      <path d="M84 44 C76 106 114 148 186 144 C194 144 196 132 188 128 C134 124 106 94 100 44 Z" fill="#FFD166" stroke="#C99A00" stroke-width="4" stroke-linejoin="round"/>
      <!-- Stem -->
      <rect x="74" y="32" width="22" height="18" rx="6" transform="rotate(-14 84 40)" fill="#8D5524"/>
      <!-- Tip -->
      <circle cx="190" cy="136" r="5" fill="#6D432B"/>
      <!-- Shine -->
      <path d="M104 72 C108 102 132 126 164 134" stroke="#FFF6CC" stroke-width="7" fill="none" stroke-linecap="round"/>
    `, '#FFFBE6'),

    macaco: wrap(`
      <!-- Ears -->
      <circle cx="58" cy="96" r="24" fill="#9C6644" stroke="#6F4518" stroke-width="4"/>
      <circle cx="58" cy="96" r="14" fill="#F3D5B5"/>
      <circle cx="182" cy="96" r="24" fill="#9C6644" stroke="#6F4518" stroke-width="4"/>
      <circle cx="182" cy="96" r="14" fill="#F3D5B5"/>
      <!-- Hair tuft -->
      <path d="M106 46 Q120 26 134 46" stroke="#6F4518" stroke-width="8" fill="none" stroke-linecap="round"/>
      <!-- Head -->
      <ellipse cx="120" cy="100" rx="58" ry="54" fill="#9C6644" stroke="#6F4518" stroke-width="4"/>
      <!-- Face mask -->
      <path d="M78 96 C78 66 116 66 120 84 C124 66 162 66 162 96 C168 128 148 148 120 148 C92 148 72 128 78 96 Z" fill="#F3D5B5"/>
      <!-- Eyes -->
      <circle cx="102" cy="94" r="7" fill="#2B2D42"/>
      <circle cx="138" cy="94" r="7" fill="#2B2D42"/>
      <circle cx="104" cy="91" r="2.5" fill="#FFFFFF"/>
      <circle cx="140" cy="91" r="2.5" fill="#FFFFFF"/>
      <!-- Blush -->
      <ellipse cx="86" cy="112" rx="8" ry="5" fill="#FF8FA3" opacity="0.5"/>
      <ellipse cx="154" cy="112" rx="8" ry="5" fill="#FF8FA3" opacity="0.5"/>
      <!-- Nose & smile -->
      <circle cx="114" cy="112" r="3" fill="#6F4518"/>
      <circle cx="126" cy="112" r="3" fill="#6F4518"/>
      <path d="M98 124 Q120 142 142 124" stroke="#6F4518" stroke-width="4" fill="none" stroke-linecap="round"/>
    `, '#FDF3E7'),

    cavalo: wrap(`
      <!-- Mane -->
      <path d="M126 38 C166 44 176 92 162 148 L136 140 Z" fill="#5C3A21" stroke="#3D2615" stroke-width="4" stroke-linejoin="round"/>
      <!-- Neck -->
      <path d="M100 100 L152 104 L164 176 H96 Z" fill="#B07D62" stroke="#6F4518" stroke-width="4"/>
      <!-- Ears -->
      <polygon points="94,54 88,24 114,44" fill="#B07D62" stroke="#6F4518" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="126,52 140,22 148,54" fill="#B07D62" stroke="#6F4518" stroke-width="4" stroke-linejoin="round"/>
      <!-- Head/Snout -->
      <path d="M96 52 C136 42 152 72 136 106 L88 134 C66 144 48 126 56 104 L76 66 Z" fill="#B07D62" stroke="#6F4518" stroke-width="4" stroke-linejoin="round"/>
      <!-- White blaze -->
      <path d="M92 70 Q76 100 68 118" stroke="#FFF3E0" stroke-width="10" stroke-linecap="round"/>
      <!-- Eye -->
      <circle cx="106" cy="80" r="6" fill="#2B2D42"/>
      <circle cx="108" cy="78" r="2.2" fill="#FFFFFF"/>
      <!-- Muzzle -->
      <ellipse cx="66" cy="122" rx="14" ry="18" transform="rotate(-24 66 122)" fill="#F3D5B5" stroke="#6F4518" stroke-width="3.5"/>
      <circle cx="62" cy="118" r="3.5" fill="#5C3A21"/>
      <path d="M62 132 Q74 134 80 128" stroke="#5C3A21" stroke-width="3" fill="none" stroke-linecap="round"/>
    `, '#FCF3EB'),

    pipoca: wrap(`
      <!-- Fluffy popcorn puffs -->
      <g fill="#FFF9E6" stroke="#E6B800" stroke-width="3.5">
        <circle cx="88" cy="74" r="18"/>
        <circle cx="114" cy="60" r="20"/>
        <circle cx="144" cy="66" r="19"/>
        <circle cx="160" cy="86" r="16"/>
        <circle cx="76" cy="92" r="15"/>
        <circle cx="104" cy="84" r="18"/>
        <circle cx="132" cy="88" r="18"/>
      </g>
      <!-- Striped bucket -->
      <polygon points="62,96 178,96 158,174 82,174" fill="#FFFFFF" stroke="#B52248" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="78,96 96,96 98,174 86,174" fill="#FF4D6D"/>
      <polygon points="112,96 128,96 126,174 114,174" fill="#FF4D6D"/>
      <polygon points="144,96 162,96 154,174 142,174" fill="#FF4D6D"/>
      <!-- Bucket rim -->
      <rect x="58" y="92" width="124" height="12" rx="6" fill="#FFD166" stroke="#E09F1F" stroke-width="3"/>
    `, '#FFF4E2'),

    boneca: wrap(`
      <!-- Hair back -->
      <circle cx="120" cy="80" r="40" fill="#6D432B"/>
      <circle cx="76" cy="92" r="16" fill="#6D432B"/>
      <circle cx="164" cy="92" r="16" fill="#6D432B"/>
      <!-- Bow -->
      <ellipse cx="104" cy="40" rx="14" ry="8" transform="rotate(-18 104 40)" fill="#FF6B8B"/>
      <ellipse cx="136" cy="40" rx="14" ry="8" transform="rotate(18 136 40)" fill="#FF6B8B"/>
      <circle cx="120" cy="42" r="7" fill="#FFD166"/>
      <!-- Arms -->
      <line x1="94" y1="126" x2="66" y2="144" stroke="#F9C9A8" stroke-width="12" stroke-linecap="round"/>
      <line x1="146" y1="126" x2="174" y2="144" stroke="#F9C9A8" stroke-width="12" stroke-linecap="round"/>
      <!-- Dress -->
      <path d="M96 112 H144 L168 176 H72 Z" fill="#FF6B8B" stroke="#E0476D" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 166 Q98 156 120 166 Q142 156 164 166" stroke="#FFD166" stroke-width="6" fill="none" stroke-linecap="round"/>
      <!-- Head -->
      <circle cx="120" cy="82" r="30" fill="#F9C9A8" stroke="#E5A77E" stroke-width="2"/>
      <!-- Bangs -->
      <path d="M90 78 C92 52 148 52 150 78 C138 66 102 66 90 78 Z" fill="#6D432B"/>
      <!-- Eyes, blush, smile -->
      <circle cx="108" cy="82" r="4.5" fill="#2B2D42"/>
      <circle cx="132" cy="82" r="4.5" fill="#2B2D42"/>
      <ellipse cx="100" cy="92" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.6"/>
      <ellipse cx="140" cy="92" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.6"/>
      <path d="M110 96 Q120 105 130 96" stroke="#B5485D" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `, '#FFF0F6'),

    panela: wrap(`
      <!-- Steam -->
      <path d="M96 58 Q86 44 96 32" stroke="#4CC9F0" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path d="M122 52 Q112 36 122 24" stroke="#4CC9F0" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path d="M148 58 Q138 44 148 32" stroke="#4CC9F0" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <!-- Handles -->
      <rect x="34" y="96" width="28" height="14" rx="7" fill="#FF6B8B" stroke="#C73E5F" stroke-width="3.5"/>
      <rect x="178" y="96" width="28" height="14" rx="7" fill="#FF6B8B" stroke="#C73E5F" stroke-width="3.5"/>
      <!-- Pot body -->
      <path d="M58 84 H182 V146 C182 162 166 170 120 170 C74 170 58 162 58 146 Z" fill="#4CC9F0" stroke="#2B7BB9" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Lid -->
      <path d="M54 84 C60 66 180 66 186 84 Z" fill="#72EFDD" stroke="#2B7BB9" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="120" cy="64" r="9" fill="#FF6B8B" stroke="#C73E5F" stroke-width="3"/>
      <!-- Shine -->
      <rect x="74" y="98" width="10" height="48" rx="5" fill="#FFFFFF" opacity="0.5"/>
    `, '#EAF8FF'),

    caneca: wrap(`
      <!-- Steam -->
      <path d="M98 54 Q110 40 98 28" stroke="#9B87F5" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path d="M126 52 Q138 38 126 26" stroke="#9B87F5" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <!-- Handle -->
      <path d="M158 82 C196 82 196 144 156 144" stroke="#7B61FF" stroke-width="14" fill="none" stroke-linecap="round"/>
      <!-- Mug body -->
      <rect x="58" y="64" width="102" height="102" rx="18" fill="#7B61FF" stroke="#4D35C7" stroke-width="4.5"/>
      <!-- Top liquid -->
      <ellipse cx="109" cy="66" rx="46" ry="10" fill="#6D432B" stroke="#4D35C7" stroke-width="3"/>
      <!-- Heart badge -->
      <path d="M109 108 C100 92 80 100 86 118 L109 140 L132 118 C138 100 118 92 109 108 Z" fill="#FFD166"/>
      <!-- Shine -->
      <rect x="72" y="84" width="8" height="62" rx="4" fill="#FFFFFF" opacity="0.35"/>
    `, '#F2EFFF'),

    tomate: wrap(`
      <ellipse cx="120" cy="170" rx="58" ry="11" fill="#F9D5DF"/>
      <!-- Body -->
      <ellipse cx="120" cy="112" rx="68" ry="56" fill="#EF476F" stroke="#B52248" stroke-width="4.5"/>
      <!-- Shine -->
      <ellipse cx="90" cy="96" rx="16" ry="9" transform="rotate(-24 90 96)" fill="#FFFFFF" opacity="0.45"/>
      <!-- Stem & leaves -->
      <path d="M120 62 C118 44 132 34 136 44" stroke="#2D6A4F" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M120 64 L88 52 L106 72 L78 80 L114 78 L120 96 L126 78 L162 80 L134 72 L152 52 Z" fill="#52B788" stroke="#2D6A4F" stroke-width="3" stroke-linejoin="round"/>
      <!-- Cute face -->
      <circle cx="100" cy="118" r="5" fill="#2B2D42"/>
      <circle cx="140" cy="118" r="5" fill="#2B2D42"/>
      <path d="M108 130 Q120 140 132 130" stroke="#2B2D42" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `, '#FFF0F3'),

    sapato: wrap(`
      <ellipse cx="122" cy="164" rx="78" ry="12" fill="#CBEFF0"/>
      <!-- Shoe body -->
      <path d="M46 144 V82 L94 74 C106 96 126 106 164 110 C192 114 202 128 198 148 Z" fill="#2EC4B6" stroke="#187E75" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- White sole -->
      <path d="M44 142 H200 C200 156 190 162 178 162 H56 C46 162 44 154 44 142 Z" fill="#FFFFFF" stroke="#187E75" stroke-width="4"/>
      <!-- Toe cap -->
      <path d="M168 111 C190 115 200 128 198 142 H164 Z" fill="#FFFFFF" stroke="#187E75" stroke-width="3.5"/>
      <!-- Laces -->
      <line x1="108" y1="88" x2="124" y2="82" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
      <line x1="118" y1="100" x2="134" y2="94" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
      <line x1="130" y1="110" x2="146" y2="104" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
      <!-- Star badge -->
      <path d="M84 118l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#FFD166"/>
    `, '#E9FAF8'),

    salada: wrap(`
      <!-- Greens & veggies peeking out -->
      <circle cx="80" cy="96" r="24" fill="#52B788" stroke="#2D6A4F" stroke-width="3.5"/>
      <circle cx="116" cy="86" r="26" fill="#74C69D" stroke="#2D6A4F" stroke-width="3.5"/>
      <circle cx="156" cy="96" r="24" fill="#52B788" stroke="#2D6A4F" stroke-width="3.5"/>
      <!-- Tomato slices -->
      <circle cx="96" cy="96" r="16" fill="#EF476F" stroke="#B52248" stroke-width="3"/>
      <circle cx="144" cy="92" r="15" fill="#EF476F" stroke="#B52248" stroke-width="3"/>
      <!-- Carrot coins -->
      <circle cx="122" cy="76" r="11" fill="#FF9F1C" stroke="#D97706" stroke-width="2.5"/>
      <circle cx="128" cy="100" r="10" fill="#FFD166" stroke="#E09F1F" stroke-width="2.5"/>
      <!-- Bowl -->
      <path d="M44 106 H196 C192 152 162 174 120 174 C78 174 48 152 44 106 Z" fill="#FFFFFF" stroke="#40916C" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M52 124 H188" stroke="#FF6B8B" stroke-width="8" stroke-linecap="round"/>
      <path d="M62 142 H178" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
    `, '#EDFBF2'),

    fallback: wrap(`
      <path d="M120 34l18 40 44 4-33 30 10 43-39-22-39 22 10-43-33-30 44-4z" fill="#FFD166" stroke="#F4A261" stroke-width="5" stroke-linejoin="round"/>
    `, '#FFF8E1')
  };

  function getIllustration(id) {
    return SVGS[id] || SVGS.fallback;
  }

  function hexToPastel(hex) {
    const map = {
      '#FF6B8B': '#FFF0F5',
      '#2EC4B6': '#E8FBF9',
      '#4CC9F0': '#EAF8FF',
      '#7B61FF': '#F2EFFF',
      '#FF70A6': '#FFF0F7',
      '#FF9F1C': '#FFF5E4',
      '#52B788': '#EAFBF1',
      '#F4A261': '#FFF3E8',
      '#EF476F': '#FFF0F3',
      '#00BBF9': '#E8F8FF',
      '#E76F51': '#FFF1EC',
      '#4895EF': '#ECF4FF',
      '#FFB703': '#FFF8E1',
      '#9B5DE5': '#F4ECFF',
      '#FF5D8F': '#FFF0F4'
    };
    return map[String(hex || '').toUpperCase()] || '#FFF7EA';
  }

  function getWordVisual(wordObj) {
    if (!wordObj) return SVGS.fallback;
    const art = String(wordObj.art || '');
    if (art.startsWith('svg:')) {
      return getIllustration(art.slice(4));
    }
    const accent = wordObj.color || '#FF6B8B';
    const bg = hexToPastel(accent);
    const safeEmoji = art || '⭐';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="100%" height="100%" aria-hidden="true">
      <rect x="6" y="6" width="228" height="188" rx="32" fill="${bg}" stroke="${accent}" stroke-opacity="0.28" stroke-width="4"/>
      <circle cx="42" cy="44" r="10" fill="${accent}" opacity="0.2"/>
      <circle cx="200" cy="42" r="14" fill="#FFD166" opacity="0.32"/>
      <path d="M196 144l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFD166" opacity="0.9"/>
      <path d="M40 138l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="${accent}" opacity="0.65"/>
      <ellipse cx="120" cy="158" rx="56" ry="12" fill="${accent}" opacity="0.16"/>
      <text x="120" y="128" text-anchor="middle" font-size="94" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${safeEmoji}</text>
    </svg>`;
  }

  global.LauraIllustrations = {
    getIllustration,
    getWordVisual,
    ids: Object.keys(SVGS).filter((k) => k !== 'fallback')
  };
})(window);
