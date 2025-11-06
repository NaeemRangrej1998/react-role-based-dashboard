import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ui/ProtectedRoute";

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route element={<ProtectedRoute roles={["admin", "user"]} />}>
        <Route path="/" element={<Dashboard />} />
      </Route>

      <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route path="/users" element={<Users />} />
        <Route path="/settings/*" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
