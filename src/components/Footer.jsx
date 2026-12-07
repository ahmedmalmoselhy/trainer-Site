import { trainer } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {trainer.name}. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
