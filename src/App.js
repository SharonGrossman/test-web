import Home from './pages/Home';
import Overview from './pages/Overview';
import ExercisePage from './pages/ExercisePage';
import NotFound from './pages/NotFound';
import { usePathname } from './router';
import { exercisesBySlug } from './system-design/exercises';

export default function App() {
  const path = usePathname();

  if (path === '/') return <Home />;
  if (path === '/system-design-interviews') return <Overview />;

  const prefix = '/system-design-interviews/';
  if (path.startsWith(prefix)) {
    const exercise = exercisesBySlug[path.slice(prefix.length)];
    if (exercise) return <ExercisePage exercise={exercise} />;
  }

  return <NotFound />;
}
