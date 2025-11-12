import ReactQueryProvider from "./_components/react-query.provider";
import { ThemeProvider } from "./_components/theme.provider";

/**
 * Providers component for the entire application.
 * @param children - The children to render.
 * @returns The children wrapped in the providers.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        {children}
      </ThemeProvider>
    </ReactQueryProvider>
  );
}
