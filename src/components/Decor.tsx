import Svg, { Circle, Ellipse, Path, Polygon, Rect } from "react-native-svg"
import { DecorKind } from "@/constants/shop"

export default function Decor({ kind, size = 80 }: { kind: DecorKind; size?: number }) {
  return (
    <Svg width={size} height={(size * 80) / 64} viewBox="0 0 64 80">
      <Ellipse cx={32} cy={75} rx={24} ry={4} fill="#000" opacity={0.15} />

      {kind === "bench" && (
        <>
          <Rect x={13} y={50} width={5} height={20} rx={2} fill="#7A4B2A" />
          <Rect x={46} y={50} width={5} height={20} rx={2} fill="#7A4B2A" />
          <Rect x={9} y={30} width={46} height={7} rx={2} fill="#B98B5E" />
          <Rect x={9} y={39} width={46} height={7} rx={2} fill="#B98B5E" />
          <Rect x={7} y={47} width={50} height={8} rx={2} fill="#A9744A" />
        </>
      )}

      {kind === "lantern" && (
        <>
          <Circle cx={32} cy={26} r={20} fill="#FDE68A" opacity={0.35} />
          <Rect x={29} y={32} width={6} height={40} rx={2} fill="#4B5563" />
          <Rect x={22} y={14} width={20} height={20} rx={4} fill="#FCD34D" />
          <Path d="M19 15 L32 5 L45 15Z" fill="#374151" />
          <Rect x={24} y={69} width={16} height={6} rx={2} fill="#374151" />
        </>
      )}

      {kind === "flowers" && (
        <>
          <Ellipse cx={32} cy={66} rx={27} ry={9} fill="#7A4B2A" />
          <Ellipse cx={32} cy={64} rx={24} ry={7} fill="#8F5B34" />
          {[
            [16, 60, "#FF8FB1"],
            [28, 54, "#FFD166"],
            [40, 58, "#C4A8FF"],
            [49, 64, "#FF8FB1"],
            [22, 66, "#FFFFFF"],
            [35, 66, "#FFD166"]
          ].map(([x, y, c], i) => (
            <Circle key={i} cx={x as number} cy={y as number} r={5} fill={c as string} />
          ))}
          {[[16, 60], [28, 54], [40, 58], [49, 64]].map(([x, y], i) => (
            <Path key={i} d={`M${x} ${y + 4} L${x} 66`} stroke="#2F7A45" strokeWidth={1.5} />
          ))}
        </>
      )}

      {kind === "fountain" && (
        <>
          <Ellipse cx={32} cy={66} rx={29} ry={10} fill="#9CA3AF" />
          <Ellipse cx={32} cy={64} rx={25} ry={8} fill="#5BB4F0" />
          <Rect x={29} y={34} width={6} height={30} fill="#9CA3AF" />
          <Ellipse cx={32} cy={36} rx={14} ry={5} fill="#9CA3AF" />
          <Ellipse cx={32} cy={35} rx={11} ry={3.5} fill="#7CC4F5" />
          <Path d="M32 33 Q32 14 21 22" stroke="#CDEBFF" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <Path d="M32 33 Q32 14 43 22" stroke="#CDEBFF" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <Path d="M32 33 L32 16" stroke="#CDEBFF" strokeWidth={2.5} strokeLinecap="round" />
        </>
      )}

      {kind === "hut" && (
        <>
          <Rect x={10} y={40} width={44} height={32} fill="#D6A56B" />
          <Polygon points="4,42 32,14 60,42" fill="#B4553A" />
          <Rect x={27} y={52} width={11} height={20} rx={2} fill="#7A4B2A" />
          <Rect x={15} y={48} width={9} height={9} rx={1} fill="#BFE3FF" />
          <Rect x={42} y={48} width={8} height={9} rx={1} fill="#BFE3FF" />
          <Rect x={42} y={22} width={7} height={14} fill="#8B5E3C" />
        </>
      )}
    </Svg>
  )
}