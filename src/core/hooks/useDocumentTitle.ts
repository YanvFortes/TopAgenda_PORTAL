import { useEffect } from "react";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const baseTitle = "Top Agenda";
    document.title = title
      ? `${title} | ${baseTitle}`
      : baseTitle;
  }, [title]);
}