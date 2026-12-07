import Assessment from "../components/assessment/Assessment.jsx";
import usePageTitle from "../usePageTitle.js";

export default function AssessmentPage() {
  usePageTitle("التقييم المجاني");
  return <Assessment />;
}
