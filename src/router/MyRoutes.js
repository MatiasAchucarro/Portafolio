import React, { useEffect, useRef } from 'react'
import { Routes, Route, BrowserRouter, Navigate, useLocation, useNavigationType } from "react-router-dom";
import { Start } from '../components/Start';
import { Briefcase } from '../components/Briefcase';
import { Contact } from '../components/Contact';
import { Curriculum } from '../components/Curriculum';
import { Services } from '../components/Services';
import { HeaderNav } from '../components/layout/HeaderNav';
import { Footer } from '../components/layout/Footer';
import { Projects } from '../components/layout/Projects';
import { NoEncontrada } from '../components/layout/NoEncontrada';
import { job } from '../data/job';

const titulos = {
    '/portafolio': 'Trabajos',
    '/contacto': 'Contacto',
    '/servicio': 'Servicios',
    '/curriculum': 'Currículum'
}

const Contenido = () => {
    const { pathname } = useLocation()
    const tipo = useNavigationType()
    const ref = useRef(null)
    const anterior = useRef(null)

    useEffect(() => {
        const proyecto = job.find(p => pathname === `/proyecto/${p.id}`)
        const titulo = proyecto?.nombre || titulos[pathname]
        document.title = titulo ? `${titulo} | Matias Achucarro` : 'Matias Achucarro | Desarrollador full stack'
        // Al cambiar de página, no en la primera carga: foco al contenido y arriba (salvo con Atrás)
        if (anterior.current && anterior.current !== '/' && anterior.current !== pathname) {
            ref.current.focus({ preventScroll: true })
            if (tipo !== 'POP') window.scrollTo(0, 0)
        }
        anterior.current = pathname
    }, [pathname, tipo])

    return (
        <main id='contenido' className='content' ref={ref} tabIndex={-1}>
            <Routes>
                <Route path='/' element={<Navigate to="/inicio" replace />} />
                <Route path='/inicio' element={<Start />} />
                <Route path='/portafolio' element={<Briefcase />} />
                <Route path='/contacto' element={<Contact />} />
                <Route path='/servicio' element={<Services />} />
                <Route path='/curriculum' element={<Curriculum />} />
                <Route path='/proyecto/:id' element={<Projects />} />
                <Route path='*' element={<NoEncontrada />} />
            </Routes>
        </main>
    )
}

export const MyRoutes = () => {
    return (
        <BrowserRouter>
            <a href='#contenido' className='saltar'>Ir al contenido</a>
            <HeaderNav />
            <Contenido />
            <Footer />
        </BrowserRouter>
    )
}
