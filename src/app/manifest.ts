import type { MetadataRoute } from 'next'
 
// This function will return a manifest in the format Next.js expects.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DoorVi',
    short_name: 'DoorVi',
    description: 'A Progressive Web App built with Next.js',
    start_url: '/',
    id:'/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  }
}