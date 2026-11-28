import { createContext, ReactNode, useState } from "react"
import { ActivityIndicator, View } from "react-native"

interface LoaderContextType {
  isLoading: boolean
  showLoader: () => void
  hideLoader: () => void
}

export const LoaderContext = createContext<LoaderContextType>({
  isLoading: false,
  showLoader: () => {},
  hideLoader: () => {}
})

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <LoaderContext.Provider
      value={{
        isLoading,
        showLoader: () => setIsLoading(true),
        hideLoader: () => setIsLoading(false)
      }}
    >
      {children}
      {isLoading && (
        <View className="absolute inset-0 items-center justify-center bg-black/40">
          <ActivityIndicator size="large" color="#10B981" />
        </View>
      )}
    </LoaderContext.Provider>
  )
}