import { Routes, Route, Navigate } from "react-router-dom";

import PlatformOperation from "./pages/operator/PlatformOperation";
import ContentEditor from "./pages/editor/ContentEditor";
import UploadContent from "./pages/editor/UploadContent";
import ScheduleRelease from "./pages/editor/ScheduleRelease";
import ContentLibrary from "./pages/editor/ContentLibrary";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/editor" replace />} />
      <Route
        path="/operator"
        element={<PlatformOperation />}
      />
      <Route
        path="/editor"
        element={<ContentEditor />}
      />
      <Route
        path="/editor/upload"
        element={<UploadContent />}
      />
      <Route
        path="/editor/schedule"
        element={<ScheduleRelease />}
      />
      <Route
        path="/editor/library"
        element={<ContentLibrary />}
      />
    </Routes>
  );
}

export default App;
