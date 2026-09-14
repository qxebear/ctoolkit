import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/theme/theme-context";
import { RootLayout } from "@/components/root-layout";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { Privacy } from "@/pages/privacy";
import { Terms } from "@/pages/terms";
import { ToolPage } from "@/pages/tool-page";
import { NotFound } from "./pages/not-found";

export function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="*" element={<NotFound />} />
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/tools/:section/:toolId" element={<ToolPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
