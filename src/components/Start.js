import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, GitMerge } from 'lucide-react'
import { ListJobs } from './ListJobs'
import { Captura } from './Pantallas'
import { Tecnologias } from './Tecnologias'
import { job } from '../data/job'
import './Start.css'

export const Start = () => (
    <div className='home'>
        <section className='hero'>
            <div className='hero-texto'>
                <h1>Hago sitios y aplicaciones web para negocios.</h1>
                <p>Soy Matias Achucarro, desarrollador full stack junior de Buenos Aires. Busco un puesto en un equipo de desarrollo, en Argentina o remoto, y tomo proyectos freelance.</p>
                <div className='botones'>
                    <Link to='/portafolio' className='boton'>Ver trabajos</Link>
                    <Link to='/contacto' className='boton boton-borde'>Escribirme</Link>
                </div>
            </div>
            <div className='hero-obra'>
                <Link to='/proyecto/tienda-infantil' className='obra obra-1' aria-label='Ver el proyecto Tienda de ropa infantil'>
                    <Captura nombre='tienda-1' prioridad />
                </Link>
                <Link to='/proyecto/taller-autoelevadores' className='obra obra-2' aria-label='Ver el proyecto Taller de autoelevadores'>
                    <Captura nombre='taller-1' />
                </Link>
                <Link to='/proyecto/habitos' className='obra obra-3' aria-label='Ver el proyecto 1% mejor'>
                    <Captura nombre='habitos-cel' />
                </Link>
            </div>
        </section>

        <section className='page'>
            <h2 className='heading'>Trabajos para clientes</h2>
            <ListJobs proyectos={job.filter(p => p.tipo === 'cliente')} titulo='h3' destacar />
        </section>

        <section className='page'>
            <h2 className='heading'>Proyectos propios</h2>
            <ListJobs proyectos={job.filter(p => ['habitos', 'bot-atencion'].includes(p.id))} titulo='h3' />
            <Link to='/portafolio' className='enlace'>Ver todos los trabajos <ArrowRight size={18} aria-hidden='true' /></Link>
        </section>

        <section className='page'>
            <h2 className='heading'>Tecnologías que uso</h2>
            <p className='bajada'>Tocá una para ver en qué trabajos la usé.</p>
            <Tecnologias />
        </section>

        <section className='page'>
            <a className='aporte' href='https://github.com/lfglabs-dev/starknet.quest/pull/824' target='_blank' rel='noopener noreferrer'>
                <GitMerge size={36} aria-hidden='true' />
                <div>
                    <h2>Código abierto: Starknet Quest</h2>
                    <p>Correcciones de interfaz en 4 archivos, aceptadas en el proyecto en agosto de 2024.</p>
                </div>
                <span className='enlace'>Ver el pull request <ArrowUpRight size={18} aria-hidden='true' /></span>
            </a>
        </section>
    </div>
)
