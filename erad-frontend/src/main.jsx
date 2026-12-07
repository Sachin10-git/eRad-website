import { ViteReactSSG } from 'vite-react-ssg';
import routes from './routes.jsx';

// ViteReactSSG pre-renders every route in routes.jsx to static HTML at build
// time (`npm run build`), giving crawlers real content without running a
// Node SSR server in production. `npm run dev` still serves a normal SPA.
// HelmetProvider is set up inside App.jsx so it applies identically across
// dev, SSG build, and client-side hydration.
export const createRoot = ViteReactSSG({ routes });
