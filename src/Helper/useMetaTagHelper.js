import { useEffect } from 'react'

//need to be able to update titel tags and descriptions on individual pages
const useMetaTagHelper = (title, description) => {
  useEffect(() => {
    document.title = title || "Indigo Coffee Co.";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription){
        metaDescription.setAttribute("content",  description || "");
    } else if (description){
        metaDescription = document.createElement("meta");
        metaDescription.name = "description";
        metaDescription.content = description;
        document.head.appendChild(metaDescription);
    }
  }, [title, description]);
}

export default useMetaTagHelper