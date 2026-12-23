import React from 'react'
import { Link } from 'react-router-dom'

export const NoEncontrada = ({ titulo = 'Esta página no existe' }) => (
    <div className='page'>
        <h1 className='heading'>{titulo}</h1>
        <p className='bajada'>Puede que el enlace esté mal escrito o que haya cambiado.</p>
        <Link to='/portafolio' className='boton'>Ver trabajos</Link>
    </div>
)
