import { useEffect, useState } from "react";

export default function useDarkMode() {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ? true : false
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark"); // <html> पर dark class
      localStorage.setItem("theme", "dark");          // save setting
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return [dark, setDark]; // बाहर use करने के लिए return कर दिया
}
