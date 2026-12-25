import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { setBuildPath } from "./currentPath";
import PreferencesProvider from "./preferences/PreferencesProvider";

/** The HTML of one address, for scripts/projectPages.ts. Same tree as main.tsx. */
export const renderPage = (path: string) => {
  setBuildPath(path);
  return renderToString(
    <StrictMode>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </StrictMode>,
  );
};
