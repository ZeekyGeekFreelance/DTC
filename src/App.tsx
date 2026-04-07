import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AboutPage } from "./pages/AboutPage";
import { CataloguePage } from "./pages/CataloguePage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";

function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | Dharamdas Trading Company";
  }, []);

  return (
    <div className="page-top">
      <div className="container-page section-gap">
        <div className="surface-card p-8 md:p-12 text-center">
          <p className="eyebrow mx-auto justify-center">404</p>
          <h1 className="font-display text-4xl md:text-6xl text-balance">
            This page does not exist.
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-[color:var(--text-soft)]">
            The link may be outdated, or the page may have moved.
          </p>
          <a className="button button-primary mt-8" href="/">
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

function ScrollManager() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

export default function App() {
  return (
    <div className="site-shell">
      <ScrollManager />
      <Header />
      <main>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/products" component={ProductsPage} />
          <Route path="/catalogue" component={CataloguePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}
