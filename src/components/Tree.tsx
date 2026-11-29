import Svg, { Circle, Ellipse, Path, Polygon, Rect } from "react-native-svg"

export type TreeKind =
  | "seed"
  | "sprout"
  | "small"
  | "big"
  | "pine"
  | "bloom"
  | "wilt"

const BROWN = "#8A5A3C"

const Trunk = ({ x = 28, y = 42, w = 8, h = 32 }) => (
  <Rect x={x} y={y} width={w} height={h} rx={3} fill={BROWN} />
)

export default function Tree({
  kind,
  size = 140
}: {
  kind: TreeKind
  size?: number
}) {
  const pink = [
    [24, 22],
    [38, 18],
    [44, 32],
    [16, 38],
    [30, 34],
    [48, 42],
    [22, 46]
  ]

  return (
    <Svg width={size} height={(size * 80) / 64} viewBox="0 0 64 80">
      <Ellipse cx={32} cy={75} rx={22} ry={4} fill="#000" opacity={0.15} />

      {kind === "seed" && <Ellipse cx={32} cy={70} rx={6} ry={4} fill={BROWN} />}

      {kind === "sprout" && (
        <>
          <Path
            d="M32 72V52"
            stroke="#6FCF97"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Path d="M32 60C24 60 18 56 16 50C24 50 30 54 32 60Z" fill="#6FCF97" />
          <Path d="M32 54C40 54 46 50 48 44C40 44 34 48 32 54Z" fill="#8FD9A8" />
        </>
      )}

      {kind === "small" && (
        <>
          <Trunk x={29} y={50} w={6} h={24} />
          <Circle cx={32} cy={44} r={15} fill="#6FCF97" />
          <Circle cx={27} cy={40} r={7} fill="#8FD9A8" />
        </>
      )}

      {(kind === "big" || kind === "bloom") && (
        <>
          <Trunk />
          <Circle cx={32} cy={30} r={20} fill="#4FB87D" />
          <Circle cx={19} cy={40} r={12} fill="#6FCF97" />
          <Circle cx={45} cy={40} r={12} fill="#6FCF97" />
          <Circle cx={32} cy={24} r={13} fill="#8FD9A8" />
        </>
      )}

      {kind === "bloom" &&
        pink.map(([x, y], i) => (
          <Circle key={i} cx={x} cy={y} r={3} fill="#F4A6C0" />
        ))}

      {kind === "pine" && (
        <>
          <Trunk x={29} y={56} w={6} h={18} />
          <Polygon points="32,6 50,32 14,32" fill="#4FB87D" />
          <Polygon points="32,20 54,50 10,50" fill="#6FCF97" />
          <Polygon points="32,34 58,64 6,64" fill="#4FB87D" />
        </>
      )}

      {kind === "wilt" && (
        <>
          <Path
            d="M32 74C32 60 36 52 42 46"
            stroke="#6B4A33"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          />
          <Ellipse cx={46} cy={44} rx={14} ry={9} fill="#B9A25A" />
          <Ellipse cx={34} cy={50} rx={10} ry={6} fill="#8A7A3C" />
          <Ellipse cx={54} cy={64} rx={3} ry={2} fill="#B9A25A" />
        </>
      )}
    </Svg>
  )
}