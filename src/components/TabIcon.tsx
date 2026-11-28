import Svg, { Circle, Line, Path, Polyline } from "react-native-svg"

type Props = {
    name: "home" | "boss" | "focus" | "garden" | "profile"
    color: string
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
                    <Circle cx={12} cy={9} r={6} />
                    <Line x1={12} y1={15} x2={12} y2={22} />
                </>
            )}
            {name === "profile" && (
                <>
                    <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <Circle cx={12} cy={7} r={4} />
                </>
            )}
        </Svg>
    )
}