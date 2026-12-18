import type { ReactNode } from 'react';

/** Titik pada lingkaran berpusat di (100, 100), sudut dalam derajat. */
const point = (radius: number, angle: number) => {
  const rad = (angle * Math.PI) / 180;
  return [100 + radius * Math.cos(rad), 100 + radius * Math.sin(rad)] as const;
};

const ring = (count: number, draw: (angle: number, index: number) => ReactNode) =>
  Array.from({ length: count }, (_, index) => draw((360 / count) * index, index));

const slices: Record<string, ReactNode> = {
  semangka: (
    <>
      <circle cx="100" cy="100" r="94" fill="#2e7d3c" />
      <circle cx="100" cy="100" r="85" fill="#e4f4cb" />
      <circle cx="100" cy="100" r="77" fill="#ee4149" />
      {ring(9, (angle, i) => {
        const [x, y] = point(i % 2 ? 54 : 42, angle);
        return (
          <ellipse key={angle} cx={x} cy={y} rx="6.5" ry="3.6" fill="#2a1414" transform={`rotate(${angle} ${x} ${y})`} />
        );
      })}
    </>
  ),
  jeruk: (
    <>
      <circle cx="100" cy="100" r="94" fill="#ef7d0a" />
      <circle cx="100" cy="100" r="86" fill="#ffeac4" />
      {ring(10, (angle) => {
        const [x1, y1] = point(76, angle - 13);
        const [x2, y2] = point(76, angle + 13);
        const [cx, cy] = point(12, angle);
        return (
          <path
            key={angle}
            d={`M${cx} ${cy}L${x1} ${y1}A76 76 0 0 1 ${x2} ${y2}Z`}
            fill="#ff9a1f"
            stroke="#ff9a1f"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        );
      })}
    </>
  ),
  'buah-naga': (
    <>
      {ring(9, (angle) => (
        <path key={angle} d="M74 30Q92 22 100 1Q108 22 126 30Z" fill="#7fae3a" transform={`rotate(${angle} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="82" fill="#d4176c" />
      <circle cx="100" cy="100" r="72" fill="#fffafc" />
      {Array.from({ length: 85 }, (_, i) => {
        const [x, y] = point(7 * Math.sqrt(i + 0.5), i * 137.508);
        return <circle key={i} cx={x} cy={y} r="1.9" fill="#241a20" />;
      })}
    </>
  ),
  alpukat: (
    <>
      <path d="M100 5C126 5 134 34 143 62C152 88 172 100 172 132C172 170 140 195 100 195C60 195 28 170 28 132C28 100 48 88 57 62C66 34 74 5 100 5Z" fill="#2f4a1e" />
      <path d="M100 14C120 14 126 38 135 65C144 92 163 104 163 132C163 164 135 186 100 186C65 186 37 164 37 132C37 104 56 92 65 65C74 38 80 14 100 14Z" fill="#a9c74a" />
      <path d="M100 27C113 27 117 46 126 70C135 95 152 108 152 132C152 158 129 175 100 175C71 175 48 158 48 132C48 108 65 95 74 70C83 46 87 27 100 27Z" fill="#f1efa0" />
      <circle cx="100" cy="130" r="32" fill="#7c4a22" />
      <path d="M80 122A24 24 0 0 1 98 106" fill="none" stroke="#b9814f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  manggis: (
    <>
      <circle cx="100" cy="100" r="94" fill="#3f1030" />
      <circle cx="100" cy="100" r="85" fill="#8c2459" />
      <circle cx="100" cy="100" r="57" fill="#6d1946" />
      {ring(6, (angle) => (
        <path key={angle} d="M100 97C84 84 80 48 100 47C120 48 116 84 100 97Z" fill="#fff9f2" transform={`rotate(${angle} 100 100)`} />
      ))}
    </>
  ),
  kiwi: (
    <>
      <ellipse cx="100" cy="100" rx="94" ry="86" fill="#80592f" />
      <ellipse cx="100" cy="100" rx="87" ry="79" fill="#86b92c" />
      {ring(24, (angle) => (
        <path key={angle} d="M100 72L100 32" stroke="#b6da66" strokeWidth="4" strokeLinecap="round" transform={`rotate(${angle} 100 100)`} />
      ))}
      {ring(24, (angle) => (
        <ellipse key={angle} cx="100" cy="58" rx="2.8" ry="5" fill="#20240f" transform={`rotate(${angle + 7.5} 100 100)`} />
      ))}
      <ellipse cx="100" cy="100" rx="30" ry="24" fill="#f4f5d3" />
    </>
  ),
  mangga: (
    <g transform="rotate(-28 100 100)">
      <path d="M8 104C8 58 48 26 104 28C160 30 194 64 192 104C190 146 150 174 96 172C42 170 8 146 8 104Z" fill="#e8701a" />
      <path d="M17 104C17 64 53 35 104 37C154 39 185 69 183 104C181 141 145 165 97 163C47 161 17 141 17 104Z" fill="#ffbd1f" />
      <path d="M50 102C54 78 78 68 106 70C134 72 152 86 150 103C148 121 128 132 98 130C68 128 48 118 50 102Z" fill="#fbe7a8" />
      <path d="M70 92Q100 82 130 92M66 104H134M72 116Q100 124 126 116" fill="none" stroke="#e5c46e" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  kelapa: (
    <>
      <circle cx="100" cy="100" r="94" fill="#4f301a" />
      <circle cx="100" cy="100" r="84" fill="#8a5a33" />
      <circle cx="100" cy="100" r="78" fill="#fffef9" />
      <circle cx="100" cy="100" r="55" fill="#d3e3df" />
      <path d="M48 112A55 55 0 0 0 152 112Q126 102 100 112T48 112Z" fill="#b4cfca" />
    </>
  ),
};

/** Gambar buah terbelah. Hanya hiasan, karena nama buah selalu tertulis di sebelahnya. */
export function FruitSlice({ id, turns = 0 }: { id: string; turns?: number }) {
  return (
    <svg className="slice" viewBox="0 0 200 200" aria-hidden="true" style={{ rotate: `${turns * 40}deg` }}>
      {slices[id]}
    </svg>
  );
}
