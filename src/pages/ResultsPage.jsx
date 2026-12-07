import Transformations from "../components/Transformations.jsx";
import TestimonialGallery from "../components/TestimonialGallery.jsx";
import usePageTitle from "../usePageTitle.js";

export default function ResultsPage() {
  usePageTitle("النتائج وآراء العملاء");
  return (
    <>
      <Transformations />
      <TestimonialGallery />
    </>
  );
}
