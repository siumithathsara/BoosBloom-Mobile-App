import { createContext, ReactNode, useState } from "react"

interface MenuContextType {
  open: boolean
  openMenu: () => void
  closeMenu: () => void
}

export const MenuContext = createContext<MenuContextType>({
  open: false,
  openMenu: () => {},
  closeMenu: () => {}
})

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false)

  return (
    <MenuContext.Provider
      value={{
        open,
        openMenu: () => setOpen(true),
        closeMenu: () => setOpen(false)
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}