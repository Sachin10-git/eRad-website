import App from './App.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import WhyChooseUs from './pages/WhyChooseUs.jsx';
import Testimonials from './pages/Testimonials.jsx';
import Contact from './pages/Contact.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import NotFound from './pages/NotFound.jsx';

// Route list doubles as the static-generation entry list for vite-react-ssg —
// every path here becomes a pre-rendered HTML file at build time.
const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'why-choose-us', element: <WhyChooseUs /> },
      { path: 'testimonials', element: <Testimonials /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      // Pre-rendered as 404.html — point your static host's "not found" page at this file.
      { path: '404', element: <NotFound /> },
      // Client-side fallback for any unmatched path after the app has hydrated.
      { path: '*', element: <NotFound /> },
    ],
  },
];

export default routes;
