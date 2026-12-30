import type { Journal } from "../lib/journal-sorting";

const inks = {
  42: ["#35219d", "#f2ecff"],
  103: ["#c4dafa", "#153f8f"],
  9: ["#105855", "#c7f6ee"],
  17: ["#ffde9d", "#593219"],
};

// Each cover is drawn in the same print area, from the thumbnail to the full sheet.
export function JournalCover({ journal }: { journal: Journal }) {
  const { id, volume, issue, title } = journal;
  const [paper, ink] = inks[id];
  const lines = Array.from({ length: 19 }, (_, i) => i);
  return <svg className="journal-cover" viewBox="0 0 180 240" aria-hidden="true">
    <path fill={paper} d="M0 0h180v240H0z"/>
    <g fill={ink} fontFamily="Inter, sans-serif">
      <text x="10" y="16" fontWeight="550" fontSize="6.5" letterSpacing=".4">VOL. {volume} / NO. {issue}</text>
      <text x="170" y="16" fontWeight="550" fontSize="6.5" textAnchor="end">06—26</text>
      <path d="M10 22H170V23H10Z"/>
      {(id === 103 ? ["Atlas of", "Cities"] : title.split(" ")).map((word, i) =>
        <text key={word} x="8" y={53 + 28 * i} fontSize="30" fontWeight="710" letterSpacing="-1.8">{word}</text>)}
      {id === 42 && lines.map(i => <path key={i} fill="none" stroke={ink} strokeWidth={1.3 + i * .11}
        d={`M-8 ${105+i*6} C44 ${161+i*4} 99 ${55+i*8} 190 ${111+i*7}`}/>)}
      {id === 103 && Array.from({length: 5}, (_, i) =>
        <path key={i} d={`M${12+34*i} 244v-110l26 -26v136Z`} transform={`translate(0 ${i%2 ? -14 : 10})`}/>)}
      {id === 9 && lines.map(i => <ellipse key={i} cx="89" cy="166" rx={7+i*5.1} ry={4+i*3.2}
        fill="none" strokeWidth="1.65" stroke={ink} transform={`rotate(${i*5-64} 89 166)`}/>)}
      {id === 17 && Array.from({length:48}, (_,i) =>
        <circle key={i} r={2+(i%8)*.99} cx={16+(i%8)*21} cy={111+Math.floor(i/8)*22}/>)}
    </g>
    <path opacity=".12" d="M0 0H4V240H0Z"/>
  </svg>;
}
