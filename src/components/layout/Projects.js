import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { job } from '../../data/job'
import { Captura, Portada } from '../Pantallas'
import { NoEncontrada } from './NoEncontrada'
import './Projects.css'

export const Projects = () => {
    const { id } = useParams()
    const i = job.findIndex(p => p.id === id)
    if (i < 0) return <NoEncontrada titulo='Ese proyecto no existe' />

    const p = job[i]
    const siguiente = job[(i + 1) % job.length]
    const pc = p.pantallas.filter(n => !n.includes('-cel'))
    // Las que ya se ven en la portada no se repiten abajo
    const resto = p.pantallas[0]?.includes('-cel') ? pc : pc.slice(1)

    return (
        <article className='page ficha'>
            <Link to='/portafolio' className='enlace'><ArrowLeft size={18} aria-hidden='true' /> Todos los trabajos</Link>
            <header className='ficha-cabecera'>
                <div>
                    <p className='dato'>{p.rubro} {p.estado && <span className='estado'>{p.estado}</span>}</p>
                    <h1 className='heading'>{p.nombre}</h1>
                    <p className='bajada'>{p.descripcion}</p>
                </div>
                <div className='botones'>
                    {p.sitio && <a className='boton' href={p.sitio} target='_blank' rel='noopener noreferrer'>Abrir el sitio <ArrowUpRight size={18} aria-hidden='true' /></a>}
                    {p.repo && <a className='boton boton-borde' href={p.repo} target='_blank' rel='noopener noreferrer'><Github size={18} aria-hidden='true' /> Ver el código</a>}
                </div>
            </header>

            <Portada proyecto={p} alt={`Pantalla de inicio de ${p.nombre}`} prioridad celulares={3} />

            <div className='ficha-datos'>
                <section>
                    <h2>Qué hacía falta</h2>
                    <p>{p.necesidad}</p>
                    {p.nota && <p className='nota'>{p.nota}</p>}
                    {p.tipo === 'cliente' && <p className='nota'>Trabajo para un cliente: no publico su nombre ni el enlace.</p>}
                </section>
                <section>
                    <h2>Qué hice</h2>
                    <ul className='lista'>{p.hice.map(h => <li key={h}>{h}</li>)}</ul>
                </section>
                <section>
                    <h2>Con qué</h2>
                    <ul className='chips'>{p.lenguajes.map(t =>
                        <li key={t}><Link className='chip' to={`/portafolio?tec=${encodeURIComponent(t)}`}>{t}</Link></li>)}</ul>
                </section>
            </div>

            {resto.length > 0 && <div className='galeria'>
                {resto.map((n, k) => (
                    <div key={n} className='galeria-marco' style={{ backgroundColor: p.fondo }}>
                        <Captura nombre={n} alt={`Otra pantalla de ${p.nombre}, ${k + 1} de ${resto.length}`} />
                    </div>
                ))}
            </div>}

            <Link to={`/proyecto/${siguiente.id}`} className='siguiente'>
                <span>Siguiente trabajo</span>
                <strong>{siguiente.nombre} <ArrowRight aria-hidden='true' /></strong>
            </Link>
        </article>
    )
}
