// Every main page, grouped. Used by the footer and the site map, so they always match.
export const linkGroups = [
  { title: 'Explore', links: [['Builds', '/projects'], ['Events', '/events'], ['List your event', '/events/list-your-event'], ['Journal', '/journal'], ['Media', '/media']] },
  { title: 'About us', links: [['About', '/about'], ['Our mission', '/mission'], ['Community', '/community'], ['Environmental responsibility', '/environmental-responsibility']] },
  { title: 'Work together', links: [['Partnership enquiries', '/partner'], ['Collaborations', '/collaborations'], ['Contact', '/contact']] },
  { title: 'Policies', links: [['All policies', '/policies'], ['Terms', '/terms'], ['Privacy and cookies', '/privacy'], ['Accessibility', '/accessibility'], ['Images and AI', '/image-and-ai-policy']] },
] as { title: string; links: [string, string][] }[];
