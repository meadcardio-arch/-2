import { useId } from 'react';
import {
  PersonaConfig,
  getOutfitById,
} from '../data/identityGameData';

interface EditorialPersonaSvgProps {
  config: PersonaConfig;
  skinTone?: 'fair' | 'warm' | 'olive' | 'deep';
  hairColor?: string;
  filterCss?: string;
  highlighted?: boolean;
  className?: string;
  ariaLabel?: string;
}

const SKIN_PALETTES = {
  fair: {
    light: '#E6CEC0',
    mid: '#D5B6A4',
    shadow: '#AC8876',
    lip: '#9A6962',
  },
  warm: {
    light: '#DBBA9E',
    mid: '#C79F81',
    shadow: '#977057',
    lip: '#88564B',
  },
  olive: {
    light: '#D2B59A',
    mid: '#BA997C',
    shadow: '#8B6D55',
    lip: '#7E554B',
  },
  deep: {
    light: '#8E654E',
    mid: '#76503C',
    shadow: '#4E3224',
    lip: '#4F2E28',
  },
};

export function EditorialPersonaSvg({
  config,
  skinTone = 'warm',
  hairColor = '#1B1A1D',
  filterCss,
  highlighted = false,
  className = '',
  ariaLabel = '人物造型实时预览',
}: EditorialPersonaSvgProps) {
  const uid = useId().replace(/:/g, '');
  const skin = SKIN_PALETTES[skinTone];
  const outfit = getOutfitById(config.outfitId);

  const isWalking = config.poseId === 'walking';
  const isPockets = config.poseId === 'hands-in-pockets';
  const isCrossed = config.poseId === 'crossed-arms';

  const hasLongCoat =
    outfit.silhouette === 'trench-coat' || outfit.silhouette === 'graffiti-coat';
  const hasShorts = outfit.silhouette === 'mesh-jersey';
  const isFlared = outfit.silhouette === 'corduroy-blazer' || outfit.silhouette === 'camp-shirt';
  const hasHoodie =
    outfit.silhouette === 'hoodie-vest' || outfit.silhouette === 'coach-hoodie';

  // Head & facial expression coordinates (face center x=180, y=82)
  const renderFaceAndEyes = () => {
    const exp = config.expressionId;
    const browOffsetL =
      exp === 'serious' ? 2.5 : exp === 'smile' ? -1.5 : exp === 'detached' ? 0.5 : 0;
    const browTilt =
      exp === 'serious' ? 2.2 : exp === 'smile' ? -1.2 : 0;
    const eyeHeight = exp === 'detached' ? 2.2 : exp === 'smile' ? 2.7 : 3.2;

    return (
      <g>
        {/* Eyebrows */}
        <path
          d={`M 164 ${74 + browOffsetL - browTilt * 0.5} Q 169 ${71.5 + browOffsetL} 175 ${73.5 + browOffsetL + browTilt}`}
          fill="none"
          stroke={hairColor}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d={`M 185 ${73.5 + browOffsetL + browTilt} Q 191 ${71.5 + browOffsetL} 196 ${74 + browOffsetL - browTilt * 0.5}`}
          fill="none"
          stroke={hairColor}
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Subtle eye socket shading */}
        <ellipse cx="169.5" cy="79.5" rx="5.6" ry="3.4" fill={skin.shadow} fillOpacity="0.28" />
        <ellipse cx="190.5" cy="79.5" rx="5.6" ry="3.4" fill={skin.shadow} fillOpacity="0.28" />

        {/* Sclera & Iris */}
        <ellipse cx="169.5" cy="79.5" rx="4.4" ry={eyeHeight} fill="#EFECE6" />
        <ellipse cx="190.5" cy="79.5" rx="4.4" ry={eyeHeight} fill="#EFECE6" />
        <circle cx="169.8" cy="79.5" r="2.2" fill="#1C1917" />
        <circle cx="190.2" cy="79.5" r="2.2" fill="#1C1917" />
        <circle cx="170.5" cy="78.8" r="0.65" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="190.9" cy="78.8" r="0.65" fill="#FFFFFF" fillOpacity="0.85" />

        {/* Upper eyelid crease */}
        <path
          d={
            exp === 'detached'
              ? 'M 164.8 77.5 Q 169.5 76.8 174.2 78.0'
              : 'M 164.8 78.2 Q 169.5 75.8 174.2 78.2'
          }
          fill="none"
          stroke="#2A201B"
          strokeWidth={exp === 'detached' ? '1.6' : '1.25'}
          strokeLinecap="round"
        />
        <path
          d={
            exp === 'detached'
              ? 'M 185.8 78.0 Q 190.5 76.8 195.2 77.5'
              : 'M 185.8 78.2 Q 190.5 75.8 195.2 78.2'
          }
          fill="none"
          stroke="#2A201B"
          strokeWidth={exp === 'detached' ? '1.6' : '1.25'}
          strokeLinecap="round"
        />

        {/* Nose bridge & tip shadow */}
        <path
          d="M 180 77 L 178.4 91.2 L 182.2 92.2"
          fill="none"
          stroke={skin.shadow}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 176.8 92.6 Q 180 94.1 183.2 92.6"
          fill="none"
          stroke={skin.shadow}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />

        {/* Cheekbone contour / smile lines */}
        {exp === 'smile' && (
          <g stroke={skin.shadow} strokeWidth="0.85" strokeOpacity="0.45" fill="none">
            <path d="M 165 92 Q 167 96 170 98" />
            <path d="M 195 92 Q 193 96 190 98" />
          </g>
        )}

        {/* Mouth */}
        {exp === 'smile' ? (
          <g>
            <path
              d="M 171.5 100.5 Q 180 106.5 188.5 100.5 Q 180 102.8 171.5 100.5 Z"
              fill="#EFEAE0"
              stroke={skin.lip}
              strokeWidth="1.15"
            />
            <path
              d="M 173 100.8 Q 180 103 187 100.8"
              fill="none"
              stroke={skin.lip}
              strokeWidth="0.9"
            />
          </g>
        ) : exp === 'serious' ? (
          <g>
            <path
              d="M 173 102 Q 180 101 187 102"
              fill="none"
              stroke={skin.lip}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 176 104.2 Q 180 104.8 184 104.2"
              fill="none"
              stroke={skin.shadow}
              strokeWidth="0.85"
            />
          </g>
        ) : exp === 'detached' ? (
          <g>
            <path
              d="M 173.5 102.2 L 186.5 101.4"
              fill="none"
              stroke={skin.lip}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g>
            <path
              d="M 173 101.2 Q 180 103.2 187 101.2"
              fill="none"
              stroke={skin.lip}
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d="M 176.2 103.3 Q 180 104.2 183.8 103.3"
              fill="none"
              stroke={skin.shadow}
              strokeWidth="0.8"
              strokeOpacity="0.6"
            />
          </g>
        )}
      </g>
    );
  };

  const renderBackHair = () => {
    switch (config.hairstyleId) {
      case 'wavy-bob':
        return (
          <path
            d="M 150 68 C 144 92 146 116 154 128 L 206 128 C 214 116 216 92 210 68 C 204 44 156 44 150 68 Z"
            fill={hairColor}
          />
        );
      case 'low-bun':
        return (
          <g>
            <circle cx="180" cy="112" r="14" fill={hairColor} />
            <circle
              cx="180"
              cy="112"
              r="11"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </g>
        );
      case 'retro-part':
        return (
          <path
            d="M 148 64 C 141 96 140 132 149 148 L 211 148 C 220 132 219 96 212 64 C 204 38 156 38 148 64 Z"
            fill={hairColor}
          />
        );
      default:
        return null;
    }
  };

  const renderFrontHair = () => {
    switch (config.hairstyleId) {
      case 'short-textured':
        return (
          <g>
            <path
              d="M 152 76 C 150 56 161 42 180 42 C 199 42 210 56 208 76 C 206 66 201 59 194 58 C 188 63 179 65 170 61 C 162 63 156 67 152 76 Z"
              fill={hairColor}
            />
            <path
              d="M 162 51 Q 178 46 196 53"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
          </g>
        );
      case 'slicked-back':
        return (
          <g>
            <path
              d="M 153 77 C 151 54 162 40 181 40 C 200 40 209 55 207 77 C 205 63 196 54 180 54 C 164 54 156 62 153 77 Z"
              fill={hairColor}
            />
            <path
              d="M 166 47 C 176 44 190 46 199 52"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="1.3"
            />
          </g>
        );
      case 'wavy-bob':
        return (
          <g>
            <path
              d="M 151 82 C 148 56 161 42 180 42 C 199 42 212 56 209 82 C 208 102 204 116 198 124 C 203 106 204 82 197 64 C 188 58 179 56 174 62 C 166 64 157 76 157 104 C 157 115 160 120 162 124 C 156 116 152 102 151 82 Z"
              fill={hairColor}
            />
            <path
              d="M 161 52 Q 180 46 198 54"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.13"
              strokeWidth="1.2"
            />
          </g>
        );
      case 'low-bun':
        return (
          <g>
            <path
              d="M 153 78 C 151 54 162 41 180 41 C 198 41 209 54 207 78 C 204 62 195 55 180 54 C 165 55 156 62 153 78 Z"
              fill={hairColor}
            />
            <line
              x1="180"
              y1="42"
              x2="180"
              y2="54"
              stroke={skin.light}
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
          </g>
        );
      case 'spiky-fringe':
        return (
          <g>
            <path
              d="M 151 77 L 146 61 L 156 58 L 154 41 L 168 47 L 175 33 L 185 44 L 197 36 L 198 49 L 212 45 L 205 60 L 213 67 L 207 78 C 202 65 196 60 190 65 L 183 56 L 176 67 L 169 57 L 160 68 Z"
              fill={hairColor}
            />
          </g>
        );
      case 'retro-part':
        return (
          <g>
            <path
              d="M 150 82 C 148 53 160 40 180 40 C 200 40 212 53 210 82 C 211 106 207 128 202 142 C 203 118 202 88 196 67 C 190 59 183 57 180 61 C 177 57 170 59 164 67 C 158 88 157 118 158 142 C 153 128 149 106 150 82 Z"
              fill={hairColor}
            />
            <line
              x1="180"
              y1="41"
              x2="180"
              y2="60"
              stroke={skin.light}
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          </g>
        );
    }
  };

  const renderHeadwear = () => {
    switch (config.headwearId) {
      case 'beanie':
        return (
          <g>
            <path
              d="M 149 67 C 149 41 163 32 180 32 C 197 32 211 41 211 67 Z"
              fill="#26252A"
              stroke="#3B3A42"
              strokeWidth="1"
            />
            <rect
              x="148"
              y="56"
              width="64"
              height="13"
              rx="4"
              fill="#1E1D22"
              stroke="#3F3E46"
              strokeWidth="1"
            />
            <g stroke="#323138" strokeWidth="1">
              <line x1="158" y1="57" x2="158" y2="68" />
              <line x1="168" y1="57" x2="168" y2="68" />
              <line x1="178" y1="57" x2="178" y2="68" />
              <line x1="188" y1="57" x2="188" y2="68" />
              <line x1="198" y1="57" x2="198" y2="68" />
            </g>
          </g>
        );
      case 'bucket-hat':
        return (
          <g>
            <path
              d="M 152 60 L 156 39 C 165 36 195 36 204 39 L 208 60 Z"
              fill="#3A3832"
              stroke="#524F47"
              strokeWidth="1"
            />
            <path
              d="M 136 65 Q 180 56 224 65 Q 214 70 180 68 Q 146 70 136 65 Z"
              fill="#2E2C27"
              stroke="#524F47"
              strokeWidth="1"
            />
          </g>
        );
      case 'cap':
        return (
          <g>
            <path
              d="M 151 64 C 151 41 164 34 180 34 C 196 34 209 41 209 64 Z"
              fill="#20252C"
              stroke="#3A424D"
              strokeWidth="1"
            />
            <path
              d="M 150 63 Q 182 55 218 67 Q 194 69 152 66 Z"
              fill="#171B20"
              stroke="#3A424D"
              strokeWidth="1"
            />
            <circle cx="180" cy="34" r="2.2" fill="#464E59" />
          </g>
        );
      case 'beret':
        return (
          <g>
            <path
              d="M 145 58 C 142 40 162 31 188 33 C 210 35 220 46 210 61 C 196 58 164 58 145 58 Z"
              fill="#2B2324"
              stroke="#4A3B3D"
              strokeWidth="1"
            />
            <path d="M 184 32 L 186 27" stroke="#2B2324" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderEyewear = () => {
    switch (config.eyewearId) {
      case 'metal-glasses':
        return (
          <g stroke="#CBB07A" strokeWidth="1.25" fill="rgba(220,232,245,0.08)">
            <rect x="160" y="74.5" width="17" height="10" rx="2.5" />
            <rect x="183" y="74.5" width="17" height="10" rx="2.5" />
            <line x1="177" y1="78.5" x2="183" y2="78.5" />
            <line x1="154" y1="78" x2="160" y2="78.5" />
            <line x1="200" y1="78.5" x2="206" y2="78" />
          </g>
        );
      case 'dark-shades':
        return (
          <g>
            <rect
              x="159"
              y="74"
              width="19"
              height="11.5"
              rx="2"
              fill="#0D0D10"
              fillOpacity="0.93"
              stroke="#3B3B44"
              strokeWidth="1.2"
            />
            <rect
              x="182"
              y="74"
              width="19"
              height="11.5"
              rx="2"
              fill="#0D0D10"
              fillOpacity="0.93"
              stroke="#3B3B44"
              strokeWidth="1.2"
            />
            <line x1="178" y1="77.5" x2="182" y2="77.5" stroke="#3B3B44" strokeWidth="1.8" />
            <line x1="162" y1="76.5" x2="168" y2="83" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
            <line x1="185" y1="76.5" x2="191" y2="83" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
          </g>
        );
      case 'aviator-tint':
        return (
          <g>
            <path
              d="M 159 75 L 177.5 75 L 176 84 C 173 87 162 87 159.5 83 Z"
              fill="#8D6538"
              fillOpacity="0.52"
              stroke="#CBB07A"
              strokeWidth="1.2"
            />
            <path
              d="M 182.5 75 L 201 75 L 200.5 83 C 198 87 187 87 184 84 Z"
              fill="#8D6538"
              fillOpacity="0.52"
              stroke="#CBB07A"
              strokeWidth="1.2"
            />
            <line x1="177.5" y1="75.8" x2="182.5" y2="75.8" stroke="#CBB07A" strokeWidth="1.2" />
            <line x1="177" y1="78.5" x2="183" y2="78.5" stroke="#CBB07A" strokeWidth="1" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderEarrings = () => {
    switch (config.earringId) {
      case 'silver-hoops':
        return (
          <g fill="none" stroke="#D4D2CC" strokeWidth="1.6">
            <circle cx="151.5" cy="95" r="4.5" />
            <circle cx="208.5" cy="95" r="4.5" />
          </g>
        );
      case 'stud-piercing':
        return (
          <g fill="#E5E2D9">
            <circle cx="152.5" cy="91.5" r="1.4" />
            <circle cx="152" cy="87.5" r="1.1" />
            <circle cx="207.5" cy="91.5" r="1.4" />
            <circle cx="208" cy="87.5" r="1.1" />
          </g>
        );
      case 'sculptural-drop':
        return (
          <g fill="#CBB07A" stroke="#18181C" strokeWidth="0.6">
            <polygon points="152,92 149.5,103 154.5,103" />
            <polygon points="208,92 205.5,103 210.5,103" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderNeckwear = () => {
    switch (config.neckwearId) {
      case 'chain-necklace':
        return (
          <g fill="none" stroke="#D2CFC7" strokeWidth="2.2" strokeDasharray="3 1.5">
            <path d="M 164 134 Q 180 156 196 134" />
            <path d="M 167 136 Q 180 163 193 136" strokeWidth="1.4" />
          </g>
        );
      case 'silk-tie':
        return (
          <g>
            <polygon points="175,138 185,138 182.5,147 177.5,147" fill="#18181C" stroke="#42403C" strokeWidth="0.7" />
            <polygon points="177.5,147 182.5,147 185,204 180,213 175,204" fill="#222026" stroke="#CBB07A" strokeOpacity="0.35" strokeWidth="0.7" />
          </g>
        );
      case 'vintage-scarf':
        return (
          <g>
            <path
              d="M 163 131 Q 180 144 197 131 L 194 146 Q 180 154 166 146 Z"
              fill="#8D493A"
              stroke="#CBB07A"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />
            <polygon points="172,144 183,144 176,178 167,170" fill="#7D3E31" />
          </g>
        );
      case 'lanyard-badge':
        return (
          <g>
            <path d="M 167 131 L 180 185 L 193 131" fill="none" stroke="#2D3B4D" strokeWidth="2.4" />
            <rect x="172" y="185" width="16" height="22" rx="1.5" fill="#ECE8DF" stroke="#454A54" strokeWidth="1" />
            <rect x="175" y="189" width="10" height="4" fill="#84A3C4" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderLegsAndShoes = () => {
    const legStroke = '#0C0C0E';
    if (isWalking) {
      return (
        <g>
          {/* Trailing Right Leg */}
          <path
            d={
              isFlared
                ? 'M 183 286 L 210 286 L 242 465 L 210 471 Z'
                : 'M 183 286 L 209 286 L 234 466 L 210 469 Z'
            }
            fill={outfit.trouserColor}
            stroke={legStroke}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {hasShorts && (
            <g>
              <path d="M 183 286 L 209 286 L 219 362 L 193 365 Z" fill={outfit.trouserColor} />
              <path d="M 196 364 L 216 362 L 231 464 L 212 466 Z" fill={skin.shadow} />
              <path d="M 207 430 L 226 428 L 231 464 L 212 466 Z" fill="#EAE6DC" />
            </g>
          )}
          {/* Trailing Shoe */}
          <path
            d="M 210 466 L 235 462 L 248 480 L 211 482 Z"
            fill={outfit.shoeColor}
            stroke="#0A0A0C"
            strokeWidth="0.9"
          />

          {/* Forward Left Leg */}
          <path
            d={
              isFlared
                ? 'M 150 286 L 182 286 L 160 488 L 122 488 Z'
                : 'M 150 286 L 182 286 L 158 488 L 130 488 Z'
            }
            fill={outfit.trouserColor}
            stroke={legStroke}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {hasShorts && (
            <g>
              <path d="M 150 286 L 182 286 L 173 368 L 142 365 Z" fill={outfit.trouserColor} />
              <path d="M 145 365 L 169 367 L 156 485 L 135 485 Z" fill={skin.mid} />
              <path d="M 140 444 L 159 445 L 156 485 L 135 485 Z" fill="#EAE6DC" />
            </g>
          )}
          {/* Forward Shoe */}
          <path
            d="M 130 485 L 160 485 L 163 502 L 118 502 C 118 493 125 489 130 485 Z"
            fill={outfit.shoeColor}
            stroke="#0A0A0C"
            strokeWidth="0.9"
          />
        </g>
      );
    }

    // Poised / Pockets / Crossed-Arms stance
    const stanceSpread = isPockets ? 6 : 2;
    return (
      <g>
        {/* Left Leg */}
        <path
          d={
            isFlared
              ? `M 148 286 L 179 286 L ${174 - stanceSpread} 488 L ${133 - stanceSpread} 488 Z`
              : `M 148 286 L 179 286 L ${172 - stanceSpread} 488 L ${142 - stanceSpread} 488 Z`
          }
          fill={outfit.trouserColor}
          stroke={legStroke}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Right Leg */}
        <path
          d={
            isFlared
              ? `M 181 286 L 212 286 L ${227 + stanceSpread} 488 L ${186 + stanceSpread} 488 Z`
              : `M 181 286 L 212 286 L ${218 + stanceSpread} 488 L ${188 + stanceSpread} 488 Z`
          }
          fill={outfit.trouserColor}
          stroke={legStroke}
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {hasShorts && (
          <g>
            {/* Exposed calves + crew socks for mesh-jersey */}
            <path d={`M ${146 - stanceSpread} 368 L ${174 - stanceSpread} 368 L ${169 - stanceSpread} 486 L ${145 - stanceSpread} 486 Z`} fill={skin.mid} />
            <path d={`M ${186 + stanceSpread} 368 L ${214 + stanceSpread} 368 L ${215 + stanceSpread} 486 L ${191 + stanceSpread} 486 Z`} fill={skin.mid} />
            <rect x={144 - stanceSpread} y="444" width="26" height="42" fill="#EAE6DC" />
            <rect x={190 + stanceSpread} y="444" width="26" height="42" fill="#EAE6DC" />
          </g>
        )}

        {/* Tartan subtle lines for punk-vest */}
        {outfit.silhouette === 'punk-vest' && (
          <g stroke="#141418" strokeOpacity="0.45" strokeWidth="1">
            <line x1="156" y1="292" x2="152" y2="484" />
            <line x1="204" y1="292" x2="208" y2="484" />
            <line x1="145" y1="350" x2="176" y2="350" />
            <line x1="184" y1="350" x2="215" y2="350" />
            <line x1="143" y1="415" x2="175" y2="415" />
            <line x1="185" y1="415" x2="217" y2="415" />
          </g>
        )}

        {/* Shoes */}
        <path
          d={`M ${142 - stanceSpread} 486 L ${172 - stanceSpread} 486 L ${175 - stanceSpread} 504 L ${128 - stanceSpread} 504 C ${128 - stanceSpread} 495 ${136 - stanceSpread} 490 ${142 - stanceSpread} 486 Z`}
          fill={outfit.shoeColor}
          stroke="#0A0A0C"
          strokeWidth="0.9"
        />
        <path
          d={`M ${188 + stanceSpread} 486 L ${218 + stanceSpread} 486 C ${224 + stanceSpread} 490 ${232 + stanceSpread} 495 ${232 + stanceSpread} 504 L ${185 + stanceSpread} 504 Z`}
          fill={outfit.shoeColor}
          stroke="#0A0A0C"
          strokeWidth="0.9"
        />
      </g>
    );
  };

  const renderTorsoAndGarment = () => {
    const s = outfit.silhouette;

    return (
      <g>
        {/* Inner shirt / base torso */}
        <path
          d="M 134 148 L 164 134 L 196 134 L 226 148 L 215 292 L 145 292 Z"
          fill={outfit.innerColor}
        />

        {/* Hoodie hood behind neck if applicable */}
        {hasHoodie && (
          <path
            d="M 152 135 Q 180 120 208 135 L 200 150 Q 180 144 160 150 Z"
            fill={outfit.innerColor}
            stroke="#111114"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        )}

        {/* Neckwear inside jacket before outer lapels */}
        {renderNeckwear()}

        {/* Outer Jacket / Garment Shell */}
        {s === 'minimal-tee' ? (
          <path
            d="M 134 148 L 164 134 Q 180 143 196 134 L 226 148 L 216 292 L 144 292 Z"
            fill={outfit.primaryColor}
            stroke="#141418"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        ) : s === 'punk-vest' ? (
          <g>
            {/* Sleeveless vest over dark longsleeve */}
            <path
              d="M 138 146 L 164 134 L 176 154 L 176 290 L 144 290 Z"
              fill={outfit.primaryColor}
              stroke="#3A3842"
              strokeWidth="1"
            />
            <path
              d="M 222 146 L 196 134 L 184 154 L 184 290 L 216 290 Z"
              fill={outfit.primaryColor}
              stroke="#3A3842"
              strokeWidth="1"
            />
            {/* Safety pins & patches */}
            <line x1="153" y1="184" x2="164" y2="186" stroke={outfit.accentColor} strokeWidth="1.5" />
            <line x1="196" y1="212" x2="207" y2="210" stroke={outfit.accentColor} strokeWidth="1.5" />
            <rect x="193" y="168" width="16" height="10" fill="#5D2D2A" />
          </g>
        ) : s === 'studio-apron' ? (
          <g>
            {/* Linen shirt + dark apron */}
            <path
              d="M 154 156 L 206 156 L 218 338 L 142 338 Z"
              fill={outfit.primaryColor}
              stroke="#383842"
              strokeWidth="1"
            />
            <line x1="163" y1="138" x2="161" y2="160" stroke={outfit.secondaryColor} strokeWidth="3.5" />
            <line x1="197" y1="138" x2="199" y2="160" stroke={outfit.secondaryColor} strokeWidth="3.5" />
            <rect x="157" y="236" width="46" height="34" fill={outfit.secondaryColor} stroke="#484852" strokeWidth="0.9" />
            {/* Subtle paint flecks */}
            <circle cx="164" cy="249" r="2.2" fill="#CBB07A" fillOpacity="0.7" />
            <circle cx="195" cy="285" r="2.6" fill="#C87868" fillOpacity="0.65" />
            <circle cx="155" cy="306" r="1.8" fill="#84A3C4" fillOpacity="0.65" />
          </g>
        ) : s === 'mesh-jersey' ? (
          <g>
            <path
              d="M 136 147 L 164 134 Q 180 148 196 134 L 224 147 L 215 294 L 145 294 Z"
              fill={outfit.primaryColor}
            />
            <text
              x="180"
              y="214"
              textAnchor="middle"
              fill={outfit.secondaryColor}
              fontSize="26"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
              opacity="0.88"
            >
              04
            </text>
          </g>
        ) : s === 'track-jacket' ? (
          <g>
            <path
              d="M 133 147 L 164 133 L 196 133 L 227 147 L 216 292 L 144 292 Z"
              fill={outfit.primaryColor}
            />
            {/* Zippered collar & center zipper */}
            <line x1="180" y1="142" x2="180" y2="292" stroke={outfit.secondaryColor} strokeWidth="1.6" />
            <path d="M 142 198 L 218 198" stroke={outfit.secondaryColor} strokeWidth="3" />
          </g>
        ) : s === 'oversized-knit' || s === 'retro-polo' ? (
          <g>
            <path
              d="M 131 149 L 163 134 Q 180 145 197 134 L 229 149 L 219 294 L 141 294 Z"
              fill={outfit.primaryColor}
              stroke="#121215"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
            {s === 'retro-polo' && (
              <g>
                <polygon points="164,134 180,152 170,154" fill={outfit.secondaryColor} />
                <polygon points="196,134 180,152 190,154" fill={outfit.secondaryColor} />
                <rect x="148" y="210" width="64" height="10" fill={outfit.secondaryColor} fillOpacity="0.55" />
              </g>
            )}
          </g>
        ) : (
          /* Structured Jacket / Blazer / Trench / Denim / Moto */
          <g>
            <path
              d={`M 132 147 L 164 134 L 175 162 L 175 ${hasLongCoat ? 392 : 296} L 141 ${hasLongCoat ? 392 : 296} Z`}
              fill={outfit.primaryColor}
              stroke="#111115"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d={`M 228 147 L 196 134 L 185 162 L 185 ${hasLongCoat ? 392 : 296} L 219 ${hasLongCoat ? 392 : 296} Z`}
              fill={outfit.primaryColor}
              stroke="#111115"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            {/* Lapels */}
            <polygon points="164,134 176,174 162,172" fill={outfit.secondaryColor} />
            <polygon points="196,134 184,174 198,172" fill={outfit.secondaryColor} />

            {/* Group-specific surface embellishments */}
            {s === 'moto-jacket' && (
              <g fill={outfit.accentColor}>
                <circle cx="165" cy="150" r="1.7" />
                <circle cx="164" cy="162" r="1.7" />
                <circle cx="195" cy="150" r="1.7" />
                <circle cx="196" cy="162" r="1.7" />
                <line x1="146" y1="224" x2="167" y2="235" stroke={outfit.accentColor} strokeWidth="1.4" />
                <rect x="143" y="280" width="74" height="8" fill="#111114" />
                <rect x="174" y="279" width="12" height="10" fill={outfit.accentColor} />
              </g>
            )}

            {(s === 'double-suit' || s === 'three-piece') && (
              <g>
                <circle cx="171" cy="212" r="2.1" fill={outfit.accentColor} />
                <circle cx="189" cy="212" r="2.1" fill={outfit.accentColor} />
                <circle cx="171" cy="236" r="2.1" fill={outfit.accentColor} />
                <circle cx="189" cy="236" r="2.1" fill={outfit.accentColor} />
                <polygon points="193,182 206,182 204,177 195,179" fill="#EAE6DD" />
              </g>
            )}

            {s === 'trench-coat' && (
              <g>
                <rect x="143" y="242" width="74" height="9" fill={outfit.secondaryColor} />
                <rect x="174" y="240" width="12" height="13" fill="none" stroke={outfit.accentColor} strokeWidth="1.3" />
              </g>
            )}

            {s === 'chore-jacket' && (
              <g>
                <rect x="147" y="236" width="22" height="26" fill={outfit.secondaryColor} stroke="#1B232D" strokeWidth="0.9" />
                <rect x="191" y="236" width="22" height="26" fill={outfit.secondaryColor} stroke="#1B232D" strokeWidth="0.9" />
                <circle cx="156" cy="250" r="2.3" fill="#CBB07A" fillOpacity="0.65" />
                <circle cx="204" cy="214" r="1.9" fill="#C87868" fillOpacity="0.6" />
              </g>
            )}

            {s === 'denim-jacket' && (
              <g stroke="#CBB07A" strokeOpacity="0.45" strokeWidth="0.9" fill="none">
                <rect x="149" y="184" width="18" height="19" fill={outfit.secondaryColor} />
                <rect x="193" y="184" width="18" height="19" fill={outfit.secondaryColor} />
                <line x1="168" y1="176" x2="168" y2="294" />
                <line x1="192" y1="176" x2="192" y2="294" />
              </g>
            )}

            {s === 'corduroy-blazer' && (
              <g stroke={outfit.secondaryColor} strokeOpacity="0.55" strokeWidth="1.2">
                <line x1="150" y1="154" x2="150" y2="290" />
                <line x1="158" y1="154" x2="158" y2="290" />
                <line x1="202" y1="154" x2="202" y2="290" />
                <line x1="210" y1="154" x2="210" y2="290" />
              </g>
            )}
          </g>
        )}

        {/* Directional garment lighting sheen */}
        <path
          d="M 134 148 L 164 134 L 196 134 L 226 148 L 216 292 L 144 292 Z"
          fill={`url(#garment-sheen-${uid})`}
          pointerEvents="none"
        />
      </g>
    );
  };

  const renderArmsAndBag = () => {
    const sleeveColor =
      outfit.silhouette === 'punk-vest' || outfit.silhouette === 'mesh-jersey'
        ? outfit.innerColor
        : outfit.primaryColor;

    // Crossbody strap behind/over torso before hands
    const renderBagStrap = () => {
      if (config.bagId === 'crossbody-strap') {
        return (
          <g>
            <path d="M 148 139 L 214 276" stroke="#18181D" strokeWidth="7" strokeLinecap="round" />
            <path d="M 148 139 L 214 276" stroke="#4D4D58" strokeWidth="1" strokeDasharray="4 4" />
            <rect
              x="196"
              y="246"
              width="28"
              height="20"
              rx="2.5"
              transform="rotate(-14 210 256)"
              fill="#1E1E24"
              stroke="#464652"
              strokeWidth="1"
            />
          </g>
        );
      }
      if (config.bagId === 'canvas-tote') {
        return (
          <g>
            <path d="M 142 141 L 128 286" stroke="#D9D2C4" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 150 142 L 135 286" stroke="#D9D2C4" strokeWidth="4.5" strokeLinecap="round" />
            <path
              d="M 110 282 L 154 282 L 158 344 L 106 344 Z"
              fill="#DDD6C7"
              stroke="#A39B8B"
              strokeWidth="1"
            />
            <line x1="118" y1="304" x2="146" y2="304" stroke="#6E685C" strokeWidth="1.2" />
            <line x1="118" y1="312" x2="138" y2="312" stroke="#6E685C" strokeWidth="1" />
          </g>
        );
      }
      if (config.bagId === 'duffel-sling') {
        return (
          <g>
            <path d="M 212 139 L 138 282" stroke="#22252B" strokeWidth="6" strokeLinecap="round" />
            <ellipse
              cx="134"
              cy="296"
              rx="24"
              ry="14"
              transform="rotate(-24 134 296)"
              fill="#272D36"
              stroke="#7EA99C"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>
        );
      }
      if (config.bagId === 'retro-camera-bag') {
        return (
          <g>
            <path d="M 211 139 L 134 274" stroke="#4D3222" strokeWidth="4.5" strokeLinecap="round" />
            <rect
              x="114"
              y="264"
              width="34"
              height="26"
              rx="2"
              fill="#5D3D2A"
              stroke="#CBB07A"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <rect x="114" y="264" width="34" height="10" rx="1.5" fill="#462D1E" />
            <circle cx="131" cy="274" r="2.2" fill="#CBB07A" />
          </g>
        );
      }
      return null;
    };

    const renderBriefcase = () => {
      if (config.bagId !== 'leather-briefcase') return null;
      return (
        <g>
          <path
            d="M 233 292 L 243 292 L 243 301 L 233 301 Z"
            fill="none"
            stroke="#221914"
            strokeWidth="2.4"
          />
          <rect
            x="217"
            y="300"
            width="44"
            height="34"
            rx="2"
            fill="#271D17"
            stroke="#594639"
            strokeWidth="1.1"
          />
          <line x1="217" y1="312" x2="261" y2="312" stroke="#594639" strokeWidth="1" />
          <rect x="236" y="310" width="6" height="5" fill="#CBB07A" />
        </g>
      );
    };

    return (
      <g>
        {isCrossed ? (
          <g>
            {/* Upper Arms */}
            <path
              d="M 134 147 L 112 214 L 133 224 L 146 176 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <path
              d="M 226 147 L 248 214 L 227 224 L 214 176 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Forearms Folded Across Torso */}
            <path
              d="M 114 209 L 214 218 L 212 238 L 122 232 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <path
              d="M 246 209 L 144 220 L 147 240 L 236 232 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            {/* Visible Hands resting on opposite sleeves */}
            <ellipse cx="144" cy="229" rx="8" ry="5.5" fill={skin.mid} />
            <ellipse cx="216" cy="227" rx="8" ry="5.5" fill={skin.shadow} />
          </g>
        ) : isPockets ? (
          <g>
            {/* Left Arm angled cleanly into pocket */}
            <path
              d="M 134 147 L 114 218 L 141 278 L 154 274 L 135 215 L 147 170 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Right Arm angled cleanly into pocket */}
            <path
              d="M 226 147 L 246 218 L 219 278 L 206 274 L 225 215 L 213 170 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Pocket slit accent */}
            <line x1="142" y1="276" x2="156" y2="273" stroke="#0C0C0E" strokeWidth="1.8" />
            <line x1="218" y1="276" x2="204" y2="273" stroke="#0C0C0E" strokeWidth="1.8" />
          </g>
        ) : isWalking ? (
          <g>
            {/* Left Arm swinging slightly forward */}
            <path
              d="M 134 147 L 109 224 L 122 292 L 138 289 L 130 225 L 146 172 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <path
              d="M 124 291 L 137 289 L 139 306 C 135 312 126 311 124 303 Z"
              fill={skin.mid}
            />
            {/* Right Arm swinging slightly back */}
            <path
              d="M 226 147 L 246 216 L 254 282 L 238 286 L 228 218 L 214 172 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <path
              d="M 238 285 L 252 282 L 255 299 C 251 305 242 304 240 296 Z"
              fill={skin.shadow}
            />
          </g>
        ) : (
          /* Standing naturally */
          <g>
            <path
              d="M 134 147 L 116 226 L 121 292 L 137 291 L 136 224 L 146 172 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <path
              d="M 122 291 L 136 291 L 136 308 C 132 314 123 313 122 305 Z"
              fill={skin.mid}
            />
            <path
              d="M 226 147 L 244 226 L 239 292 L 223 291 L 224 224 L 214 172 Z"
              fill={sleeveColor}
              stroke="#0F0F12"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <path
              d="M 224 291 L 238 291 L 238 305 C 237 313 228 314 224 308 Z"
              fill={skin.mid}
            />
          </g>
        )}

        {renderBagStrap()}
        {renderBriefcase()}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 360 540"
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={filterCss ? { filter: filterCss } : undefined}
    >
      <defs>
        <linearGradient id={`skin-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={skin.light} />
          <stop offset="55%" stopColor={skin.mid} />
          <stop offset="100%" stopColor={skin.shadow} />
        </linearGradient>

        <linearGradient id={`garment-sheen-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.09" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>

        <radialGradient id={`ground-shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#040406" stopOpacity="0.68" />
          <stop offset="65%" stopColor="#040406" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#040406" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle Ground Contact Shadow */}
      <ellipse cx="180" cy="504" rx={isWalking ? 84 : 68} ry="13" fill={`url(#ground-shadow-${uid})`} />

      {/* Protagonist Optional Highlight Frame in Group Scene */}
      {highlighted && (
        <g pointerEvents="none">
          <ellipse
            cx="180"
            cy="504"
            rx="78"
            ry="15"
            fill="none"
            stroke="#CBB07A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 110 38 L 110 24 L 124 24 M 250 38 L 250 24 L 236 24 M 110 494 L 110 508 L 124 508 M 250 494 L 250 508 L 236 508"
            fill="none"
            stroke="#CBB07A"
            strokeWidth="1.5"
          />
        </g>
      )}

      {/* 1. Back Hair */}
      {renderBackHair()}

      {/* 2. Legs & Footwear */}
      {renderLegsAndShoes()}

      {/* 3. Torso, Neck & Garment */}
      {renderTorsoAndGarment()}

      {/* 4. Neck & Collarbone */}
      <path
        d="M 168 112 L 192 112 L 195 138 Q 180 146 165 138 Z"
        fill={skin.shadow}
      />
      <path
        d="M 171 114 L 189 114 L 190 137 Q 180 144 170 137 Z"
        fill={`url(#skin-grad-${uid})`}
      />

      {/* 5. Arms & Bags */}
      {renderArmsAndBag()}

      {/* 6. Ears & Sculpted Adult Face */}
      <ellipse cx="153" cy="84" rx="4.2" ry="8.5" fill={skin.shadow} />
      <ellipse cx="207" cy="84" rx="4.2" ry="8.5" fill={skin.shadow} />
      {renderEarrings()}

      {/* Chin Shadow & Sculpted Jawline */}
      <path
        d="M 155 76 C 155 52 166 44 180 44 C 194 44 205 52 205 76 C 205 97 195 113 180 116 C 165 113 155 97 155 76 Z"
        fill={`url(#skin-grad-${uid})`}
        stroke={skin.shadow}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* 7. Eyes, Brows, Nose & Mouth */}
      {renderFaceAndEyes()}

      {/* 8. Front Hair */}
      {renderFrontHair()}

      {/* 9. Eyewear & Headwear */}
      {renderEyewear()}
      {renderHeadwear()}
    </svg>
  );
}
