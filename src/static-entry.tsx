import { hydrateRoot } from "react-dom/client";
import { Portfolio } from "./components/portfolio";
import "./styles.css";

const root = document.getElementById("portfolio-root");
if (root) hydrateRoot(root, <Portfolio />);
