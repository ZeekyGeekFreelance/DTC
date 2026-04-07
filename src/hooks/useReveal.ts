import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const observed = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -70px 0px",
      },
    );

    const observeElement = (element: HTMLElement) => {
      if (observed.has(element) || element.classList.contains("is-visible")) {
        return;
      }

      observed.add(element);
      observer.observe(element);
    };

    const collectRevealNodes = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches("[data-reveal]")) {
        observeElement(root);
      }

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observeElement);
    };

    collectRevealNodes(document);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            collectRevealNodes(node);
          }
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
