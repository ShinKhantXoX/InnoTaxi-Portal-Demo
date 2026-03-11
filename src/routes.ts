import { createBrowserRouter, redirect } from "react-router";
import { LoginForm } from "./components/LoginForm";
import { Dashboard } from "./components/Dashboard";
import { OverviewContent } from "./components/OverviewContent";
import { BloodTypeList } from "./components/BloodTypeList";
import { BloodTypeDetail } from "./components/BloodTypeDetail";
import { BloodTypeDatabaseDiagram } from "./components/BloodTypeDatabaseDiagram";
import { BloodTypeCSharpQueries } from "./components/BloodTypeCSharpQueries";
import { BloodTypeNodejsQueries } from "./components/BloodTypeNodejsQueries";
import { BloodTypeLaravelQueries } from "./components/BloodTypeLaravelQueries";
import { BloodTypePythonQueries } from "./components/BloodTypePythonQueries";
import { BloodTypeJavaQueries } from "./components/BloodTypeJavaQueries";
import { BloodTypeGolangQueries } from "./components/BloodTypeGolangQueries";

const authLoader = () => {
  const user = localStorage.getItem("innotaxi_user");
  if (!user) return redirect("/");
  return null;
};

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginForm,
    loader: () => {
      const user = localStorage.getItem("innotaxi_user");
      if (user) return redirect("/dashboard");
      return null;
    },
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    loader: authLoader,
    children: [
      { index: true, Component: OverviewContent },
      { path: "blood-types", Component: BloodTypeList },
      { path: "blood-types/database-diagram", Component: BloodTypeDatabaseDiagram },
      { path: "blood-types/query-statements/csharp", Component: BloodTypeCSharpQueries },
      { path: "blood-types/query-statements/nodejs", Component: BloodTypeNodejsQueries },
      { path: "blood-types/query-statements/laravel", Component: BloodTypeLaravelQueries },
      { path: "blood-types/query-statements/python", Component: BloodTypePythonQueries },
      { path: "blood-types/query-statements/java", Component: BloodTypeJavaQueries },
      { path: "blood-types/query-statements/golang", Component: BloodTypeGolangQueries },
      { path: "blood-types/:id", Component: BloodTypeDetail },
    ],
  },
  {
    path: "*",
    loader: () => redirect("/"),
  },
]);
