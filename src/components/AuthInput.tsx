import { useState } from "react"
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from "react-native"
import Svg, { Circle, Line, Path } from "react-native-svg"

const EyeIcon = ({ off }: { off: boolean }) => (
  <Svg
    width={22}
    height={22}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#94A3B8"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {off ? (
      <>
        <Path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <Line x1={1} y1={1} x2={23} y2={23} />
      </>
    ) : (
      <>
        <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <Circle cx={12} cy={12} r={3} />
      </>
    )}
  </Svg>
)

type Props = TextInputProps & {
  label: string
  password?: boolean
}

export default function AuthInput({ label, password, ...rest }: Props) {
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)

  return (
    <View className="mb-4">
      <Text
        className={`mb-1 font-bold ${focused ? "text-primary" : "text-ink"}`}
      >
        {label}
      </Text>
      <View
        className={`flex-row items-center rounded-xl border-2 px-4 ${
          focused ? "border-primary bg-card/90" : "border-line/40 bg-card/60"
        }`}
      >
        <TextInput
          {...rest}
          secureTextEntry={password ? !visible : rest.secureTextEntry}
          autoCapitalize={password ? "none" : rest.autoCapitalize}
          placeholderTextColor="#94A3B8"
          onFocus={(e) => {
            setFocused(true)
            rest.onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            rest.onBlur?.(e)
          }}
          className="flex-1 py-3 text-ink"
        />
        {password && (
          <TouchableOpacity
            onPress={() => setVisible(!visible)}
            accessibilityLabel={visible ? "Hide password" : "Show password"}
            hitSlop={10}
          >
            <EyeIcon off={visible} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}