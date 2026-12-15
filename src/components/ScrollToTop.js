import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const sectionPaths = {
  "/": "home",
  "/about": "about",
  "/projects": "projects",
  "/articles": "articles",
  "/contact": "contact",
};

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const targetId = hash ? hash.slice(1) : sectionPaths[pathname];
    const target = targetId && document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;
