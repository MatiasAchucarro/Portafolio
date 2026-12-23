import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import './HeaderNav.css'

const paginas = [
    ['/portafolio', 'Trabajos'],
    ['/servicio', 'Servicios'],
    ['/curriculum', 'Currículum'],
    ['/contacto', 'Contacto']
]

const sistemaOscuro = () => window.matchMedia('(prefers-color-scheme: dark)').matches

// Solo se guarda el tema si difiere del sistema; si coincide, el sitio vuelve a seguirlo
const cambiarTema = () => {
    const meta = document.querySelector('meta[name="color-scheme"]')
    const oscuro = meta.content === 'light dark' ? sistemaOscuro() : meta.content === 'dark'
    const nuevo = oscuro ? 'light' : 'dark'
    const igualAlSistema = (nuevo === 'dark') === sistemaOscuro()
    meta.content = igualAlSistema ? 'light dark' : nuevo
    try {
        if (igualAlSistema) localStorage.removeItem('color-scheme')
        else localStorage.setItem('color-scheme', nuevo)
    } catch { /* sin almacenamiento: vale solo para esta visita */ }
}

export const HeaderNav = () => {
    const [abierto, setAbierto] = useState(false)
    const cerrar = () => setAbierto(false)

    useEffect(() => {
        const alCambiar = (e) => {
            if (e.key === 'color-scheme') document.querySelector('meta[name="color-scheme"]').content = e.newValue ?? 'light dark'
        }
        const alTeclear = (e) => { if (e.key === 'Escape') setAbierto(false) }
        window.addEventListener('storage', alCambiar)
        window.addEventListener('keydown', alTeclear)
        return () => {
            window.removeEventListener('storage', alCambiar)
            window.removeEventListener('keydown', alTeclear)
        }
    }, [])

    return (
        <header className='header'>
            <div className='header-fila'>
                <Link to='/inicio' className='marca' onClick={cerrar}>Matias Achucarro</Link>
                <nav id='menu' className={abierto ? 'nav nav-abierto' : 'nav'} aria-label='Principal'>
                    {paginas.map(([ruta, nombre]) => <NavLink key={ruta} to={ruta} onClick={cerrar}>{nombre}</NavLink>)}
                </nav>
                <button className='icono tema' onClick={cambiarTema}>
                    <span className='a-oscuro'><Moon size={20} aria-hidden='true' /><span className='oculto'>Cambiar a tema oscuro</span></span>
                    <span className='a-claro'><Sun size={20} aria-hidden='true' /><span className='oculto'>Cambiar a tema claro</span></span>
                </button>
                <button className='icono menu' aria-expanded={abierto} aria-controls='menu' onClick={() => setAbierto(!abierto)}>
                    {abierto ? <X size={24} aria-hidden='true' /> : <Menu size={24} aria-hidden='true' />}
                    <span className='oculto'>Menú</span>
                </button>
            </div>
        </header>
    )
}
