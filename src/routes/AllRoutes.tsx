import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Home } from '../pages/Home';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer'
import { Mouse } from '../components/Mouse/Mouse';
import { NotFound } from '../pages/NotFound';
import { useMouseContext } from '../context/mouseContext';
import { labProjects } from '../pages/Lab/projects';

// Projetos (Swiper + imagens) e Sobre carregam sob demanda, fora do bundle inicial
const Projects = lazy(() => import('../pages/Projects').then(m => ({ default: m.Projects })));
const About = lazy(() => import('../pages/About').then(m => ({ default: m.About })));
const Lab = lazy(() => import('../pages/Lab').then(m => ({ default: m.Lab })));
const Wall = lazy(() => import('../pages/Wall').then(m => ({ default: m.Wall })));

export default function AllRoutes() {
    const refMouse = React.useRef(null);
    const {setCursorVariant} = useMouseContext();

    return (
        <div className='h-full' ref={refMouse} onMouseEnter={() => setCursorVariant("default")} onMouseLeave={() => setCursorVariant("mouseOut")}>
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
                <Mouse refMouse={refMouse} />
            </BrowserRouter>
        </div>
    )
}