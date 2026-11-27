import { Archivo, Plus_Jakarta_Sans } from "next/font/google"

// Archivo at its widest setting stands in for the expanded display face in the Shop.co file
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
})
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
})
