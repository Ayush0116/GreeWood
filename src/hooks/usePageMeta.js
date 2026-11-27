import { useEffect } from 'react';

/**
 * usePageMeta
 * Sets unique document.title and meta[name="description"] per page.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const defaultTitle = 'Greenwood Kitchen | Premium Modular Kitchens, Wardrobes & Office Furniture';
    const formattedTitle = title ? `${title} | Greenwood Kitchen` : defaultTitle;
    document.title = formattedTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

export default usePageMeta;
