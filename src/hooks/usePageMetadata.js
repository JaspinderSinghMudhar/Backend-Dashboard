import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function updateMeta(attribute, key, content) {
    let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);

    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
    }

    tag.setAttribute('content', content);
}

function usePageMetadata(title, description) {
    const location = useLocation();

    useEffect(() => {
        const pageTitle = title ? `${title} | Doom Store` : 'Doom Store | Admin Dashboard';
        const pageDescription = description || 'Manage products, review sales, and track store performance from the Doom Store dashboard.';

        document.title = pageTitle;
        updateMeta('name', 'description', pageDescription);
        updateMeta('property', 'og:title', pageTitle);
        updateMeta('property', 'og:description', pageDescription);
        updateMeta('property', 'og:url', `${window.location.origin}${location.pathname}${location.search}${location.hash}`);
        updateMeta('name', 'twitter:title', pageTitle);
        updateMeta('name', 'twitter:description', pageDescription);
    }, [title, description, location]);
}

export default usePageMetadata;
