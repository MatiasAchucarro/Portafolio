import React from 'react'
import { Link } from 'react-router-dom'
import { Portada } from './Pantallas'

export const ListJobs = ({ proyectos, titulo: Titulo = 'h2', destacar }) => (
    <ul className={`trabajos ${destacar ? 'trabajos-destacados' : ''}`}>
        {proyectos.map(p => (
            <li key={p.id} className='trabajo'>
                <Portada proyecto={p} />
                <div className='trabajo-texto'>
                    <p className='dato'>{p.rubro} {p.estado && <span className='estado'>{p.estado}</span>}</p>
                    <Titulo className='trabajo-nombre'>
                        <Link to={`/proyecto/${p.id}`}>{p.nombre}</Link>
                    </Titulo>
                    <p>{p.descripcion}</p>
                    <p className='dato'>{p.lenguajes.join(', ')}</p>
                </div>
            </li>
        ))}
    </ul>
)
