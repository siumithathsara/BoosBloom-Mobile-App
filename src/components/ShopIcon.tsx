import Svg, { Circle, Polygon, Rect } from "react-native-svg"

export default function ShopIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x={5} y={14} width={22} height={15} rx={1} fill="#FDE9C0" />
      <Rect x={13} y={19} width={6} height={10} rx={1} fill="#8A5A3C" />
      <Rect x={7} y={17} width={4} height={5} fill="#BFE3FF" />
      <Rect x={21} y={17} width={4} height={5} fill="#BFE3FF" />
      <Polygon points="3,14 6,5 26,5 29,14" fill="#F43F5E" />
      <Polygon points="10,5 15,5 14.5,14 9.5,14" fill="#FFFFFF" />
      <Polygon points="21,5 26,5 28,14 22.5,14" fill="#FFFFFF" />
      <Circle cx={6} cy={14.5} r={2.2} fill="#F43F5E" />
      <Circle cx={13} cy={14.5} r={2.2} fill="#FFFFFF" />
      <Circle cx={20} cy={14.5} r={2.2} fill="#F43F5E" />
      <Circle cx={27} cy={14.5} r={2.2} fill="#FFFFFF" />
    </Svg>
  )
}