import Calculator from "../components/Calculator.jsx";
import usePageTitle from "../usePageTitle.js";

export default function CalculatorPage() {
  usePageTitle("حاسبة السعرات");
  return <Calculator />;
}
