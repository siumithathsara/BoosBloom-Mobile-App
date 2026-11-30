import Svg, { Circle, Ellipse, Path, Polygon, Rect } from "react-native-svg"
import { DecorKind } from "@/constants/shop"

export default function Decor({
  kind,
  size = 80
}: {
  kind: DecorKind
  size?: number
}) {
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

      {kind === "well" && (
        <>
          <Ellipse cx={32} cy={66} rx={22} ry={8} fill="#9CA3AF" />
          <Rect x={11} y={46} width={42} height={20} fill="#B6BDC6" />
          <Ellipse cx={32} cy={46} rx={21} ry={7} fill="#B6BDC6" />
          <Ellipse cx={32} cy={46} rx={16} ry={5} fill="#2B6CB0" />
          <Rect x={12} y={22} width={4} height={26} fill="#7A4B2A" />
          <Rect x={48} y={22} width={4} height={26} fill="#7A4B2A" />
          <Polygon points="6,26 32,10 58,26" fill="#B4553A" />
          <Path d="M32 26 L32 42" stroke="#6B4A33" strokeWidth={1.5} />
        </>
      )}

      {kind === "signpost" && (
        <>
          <Rect x={29} y={18} width={6} height={54} rx={2} fill="#7A4B2A" />
          <Polygon points="35,20 54,20 61,27 54,34 35,34" fill="#C99A68" />
          <Polygon points="29,38 10,38 3,45 10,52 29,52" fill="#D6A56B" />
          <Rect x={39} y={25} width={10} height={2} fill="#7A4B2A" />
          <Rect x={14} y={43} width={10} height={2} fill="#7A4B2A" />
        </>
      )}

      {kind === "swing" && (
        <>
          <Path d="M8 72 L22 16 M56 72 L42 16" stroke="#7A4B2A" strokeWidth={4} strokeLinecap="round" />
          <Rect x={18} y={13} width={28} height={5} rx={2} fill="#8A5A3C" />
          <Path d="M27 18 L27 50 M37 18 L37 50" stroke="#6B4A33" strokeWidth={1.5} />
          <Rect x={23} y={49} width={18} height={5} rx={2} fill="#C99A68" />
        </>
      )}

      {kind === "scarecrow" && (
        <>
          <Rect x={30} y={22} width={4} height={50} fill="#7A4B2A" />
          <Rect x={8} y={34} width={48} height={4} rx={2} fill="#7A4B2A" />
          <Polygon points="20,36 44,36 40,58 24,58" fill="#E05A47" />
          <Path d="M24 44 L40 44 M26 51 L38 51" stroke="#B91C1C" strokeWidth={1.5} />
          <Circle cx={32} cy={21} r={8} fill="#F2D399" />
          <Polygon points="22,17 42,17 38,5 26,5" fill="#8A5A3C" />
          <Rect x={19} y={16} width={26} height={3} rx={1} fill="#6B4A33" />
          <Path d="M8 37 L3 42 M8 37 L2 37 M56 37 L61 42 M56 37 L62 37" stroke="#E5C45A" strokeWidth={2} strokeLinecap="round" />
        </>
      )}

      {kind === "haystack" && (
        <>
          <Ellipse cx={32} cy={68} rx={25} ry={8} fill="#D4B040" />
          <Path d="M8 68 Q10 40 32 30 Q54 40 56 68 Z" fill="#F0D26A" />
          <Path d="M16 62 Q32 50 48 62 M20 52 Q32 42 44 52" stroke="#D4B040" strokeWidth={2} fill="none" />
        </>
      )}
    </Svg>
  )
}