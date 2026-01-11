import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { A11yAnnotatorProvider } from "../../src/A11yAnnotatorProvider.jsx"; // local plugin path

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <A11yAnnotatorProvider
      highlight={true} // show red outlines
      autoFix={false} // do not auto-fix for demo
      debounce={500} // wait 500ms before re-scanning
      severity={["critical", "serious"]} // only show serious issues
    >
      <App />
    </A11yAnnotatorProvider>
  </React.StrictMode>
);
