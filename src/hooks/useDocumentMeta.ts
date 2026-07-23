import { useEffect } from "react";

/**
 * Sets the document title and meta description for the current page.
 * A tiny hand-rolled substitute for react-helmet - this app has few enough
 * routes that a full head-management library would be unnecessary weight.
 */
export function useDocumentMeta(title: string, description?: string): void {
  useEffect(() => {
    document.title = title;

    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);
}
