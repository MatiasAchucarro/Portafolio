import React from 'react'
import { Link } from 'react-router-dom'
import { conocimientos, conTecnologia } from '../data/job'

export const Tecnologias = () => (
    <dl className='tecnologias'>
        {Object.entries(conocimientos).map(([grupo, lista]) => (
            <div key={grupo}>
                <dt>{grupo}</dt>
                {lista.map(t => {
                    const n = conTecnologia(t).length
                    return (
                        <dd key={t}>
                            {n > 0
                                ? <Link to={`/portafolio?tec=${encodeURIComponent(t)}`}>{t}<span>{n === 1 ? '1 trabajo' : `${n} trabajos`}</span></Link>
                                : t}
                        </dd>
                    )
                })}
            </div>
        ))}
    </dl>
)
