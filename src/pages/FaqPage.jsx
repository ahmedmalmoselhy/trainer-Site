import FAQ from "../components/FAQ.jsx";
import usePageTitle from "../usePageTitle.js";

export default function FaqPage() {
  usePageTitle("أسئلة شائعة");
  return <FAQ />;
}
