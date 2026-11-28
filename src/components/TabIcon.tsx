import { ColorValue } from "react-native"
import Svg, { Circle, Path, Polyline } from "react-native-svg"

type Props = {
  name: "home" | "boss" | "focus" | "garden"
  color: ColorValue
  size?: number
}

export default function TabIcon({ name, color, size = 24 }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "home" && (
        <>
          <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <Polyline points="9 22 9 12 15 12 15 22" />
        </>
      )}
      {name === "boss" && (
        <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      )}
      {name === "focus" && (
        <>
          <Circle cx={12} cy={12} r={10} />
          <Polyline points="12 6 12 12 16 14" />
        </>
      )}
      {name === "garden" && (
        <>
          <Path d="M12 22V11" />
          <Path d="M12 14C12 10 9 7 5 7c0 4 3 7 7 7z" />
          <Path d="M12 11C12 7 15 4 19 4c0 4-3 7-7 7z" />
        </>
      )}
    </Svg>
  )
}