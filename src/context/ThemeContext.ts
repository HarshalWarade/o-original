import { createContext } from "react";
import type { ThemeContextType } from "../types/theme";

const ThemeContext = createContext<ThemeContextType | null>(null);

export default ThemeContext;
