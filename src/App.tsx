import { useEffect, type ComponentType } from "react";
import { Layout } from "@/components/Layout";
import { Home } from "@/pages/Home";
import { Confidentialite, MentionsLegales } from "@/pages/Legal";

const ROUTES: Record<string, { title: string; view: ComponentType }> = {
  "/": { title: "Kayzen DESIGN.md · Générateur DESIGN.md gratuit et open source", view: Home },
  "/mentions-legales": { title: "Mentions légales · Kayzen DESIGN.md", view: MentionsLegales },
  "/confidentialite": { title: "Confidentialité · Kayzen DESIGN.md", view: Confidentialite },
};

export const App = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const route = ROUTES[path] ?? ROUTES["/"]!;
  useEffect(() => {
    document.title = route.title;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${path}`;
  }, [route, path]);
  const View = route.view;
  return (
    <Layout>
      <View />
    </Layout>
  );
};
