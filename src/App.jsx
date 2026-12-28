import { Outlet } from "react-router";
import Home from "./pages/Home";
import styles from "./App.module.css";

function App() {
  return (
    <>
      <Outlet />
    </>
  );
}

export default App;
