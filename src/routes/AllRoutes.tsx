import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Home } from '../pages/Home';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer'
import { NotFound } from '../pages/NotFound';
import { labProjects } from '../pages/Lab/projects';

// Projetos (Swiper + imagens) e Sobre carregam sob demanda, fora do bundle inicial
const Projects = lazy(() => import('../pages/Projects').then(m => ({ default: m.Projects })));
const About = lazy(() => import('../pages/About').then(m => ({ default: m.About })));
const Lab = lazy(() => import('../pages/Lab').then(m => ({ default: m.Lab })));
const Wall = lazy(() => import('../pages/Wall').then(m => ({ default: m.Wall })));

export default function AllRoutes() {
    return (
        <div className='h-full'>
            <BrowserRouter>
                <Header />
                <Suspense fallback={null}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<Projects />} />
                        {labProjects.length > 0 && <Route path="/lab" element={<Lab />} />}
                        <Route path="/wall" element={<Wall />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/*" element={<NotFound/>} />
                    </Routes>
                </Suspense>
                <Footer />
            </BrowserRouter>
        </div>
    )
}