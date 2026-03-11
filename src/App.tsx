import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./components/auth-context";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
