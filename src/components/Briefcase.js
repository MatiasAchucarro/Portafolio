import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { ListJobs } from './ListJobs'
import { job, conTecnologia } from '../data/job'

const filtros = [...new Set(job.flatMap(p => p.lenguajes))].filter(t => conTecnologia(t).length > 1)

export const Briefcase = () => {
    const [params, setParams] = useSearchParams()
    const tec = params.get('tec')
    const proyectos = tec ? conTecnologia(tec) : job
    const opciones = tec && !filtros.includes(tec) ? [...filtros, tec] : filtros

    return (
        <div className='page'>
            <h1 className='heading'>Trabajos</h1>
            <p className='bajada'>Sitios para clientes, proyectos propios y los primeros que hice. En cada uno cuento qué hacía falta y qué construí.</p>
            <div className='filtros' role='group' aria-label='Filtrar por tecnología'>
                <button className='chip' aria-pressed={!tec} onClick={() => setParams({}, { replace: true })}>Todos</button>
                {opciones.map(t => (
                    <button key={t} className='chip' aria-pressed={tec === t} onClick={() => setParams({ tec: t }, { replace: true })}>{t}</button>
                ))}
            </div>
            <p className='dato' role='status'>{proyectos.length === 1 ? '1 trabajo' : `${proyectos.length} trabajos`}{tec && ` con ${tec}`}</p>
            {proyectos.length > 0
                ? <ListJobs proyectos={proyectos} />
                : <p>Todavía no publiqué un trabajo con esa tecnología. Tocá «Todos» para ver el resto.</p>}
        </div>
    )
}
