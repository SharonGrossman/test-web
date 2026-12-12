import Home from './pages/Home';
import Overview from './pages/Overview';
import ExercisePage from './pages/ExercisePage';
import NotFound from './pages/NotFound';
import NightInstrument from './theme/NightInstrument';
import { usePathname } from './router';
import { exercisesBySlug } from './system-design/exercises';

export default function App() {
  const path = usePathname();
  let page = <NotFound />;
  if (path === '/') page = <Home />;
  else if (path === '/system-design-interviews') page = <Overview />;
  else if (path.startsWith('/system-design-interviews/')) {
    const exercise = exercisesBySlug[path.slice('/system-design-interviews/'.length)];
    if (exercise) page = <ExercisePage exercise={exercise} />;
  }

  return (
    <>
      <NightInstrument />
      {page}
    </>
  );
}
