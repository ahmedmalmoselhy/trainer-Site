import { Link } from "react-router-dom";
import usePageTitle from "../usePageTitle.js";

export default function NotFound() {
  usePageTitle("الصفحة مش موجودة");
  return (
    <section className="section">
      <div className="container narrow center">
        <h1 className="nf-code">404</h1>
        <p className="lead">الصفحة اللي بتدور عليها مش موجودة.</p>
        <Link className="btn btn-primary" to="/">
          الرجوع للرئيسية
        </Link>
      </div>
    </section>
  );
}
