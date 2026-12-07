import About from "../components/About.jsx";
import usePageTitle from "../usePageTitle.js";

export default function AboutPage() {
  usePageTitle("عني");
  return <About />;
}
