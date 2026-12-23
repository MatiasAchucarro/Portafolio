import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contacto } from '../../data/job'
import './Footer.css'

export const Footer = () => {
    const { pathname } = useLocation()
    return (
        <footer className='footer'>
            <div className='footer-interior'>
                {pathname !== '/contacto' && <div className='footer-llamado'>
                    <h2>¿Buscás un desarrollador o tenés un proyecto?</h2>
                    <Link to='/contacto' className='boton'>Escribirme</Link>
                </div>}
                <div className='footer-fila'>
                    <p>© {new Date().getFullYear()} Matias Achucarro</p>
                    <a href={contacto.github} target='_blank' rel='noopener noreferrer'>GitHub</a>
                    <a href={contacto.linkedin} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
                    <a href={contacto.whatsapp} target='_blank' rel='noopener noreferrer'>WhatsApp</a>
                </div>
            </div>
        </footer>
    )
}
