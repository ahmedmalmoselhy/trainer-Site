import { useEffect } from "react";
import { trainer } from "./data.js";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${trainer.name}` : `${trainer.name} | مدرب شخصي`;
  }, [title]);
}
