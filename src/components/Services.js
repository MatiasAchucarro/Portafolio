import React from 'react'
import { Link } from 'react-router-dom'
import { job } from '../data/job'
import { Portada } from './Pantallas'
import './Services.css'

const servicios = [
    {
        titulo: 'Tiendas y catálogos online',
        texto: 'Tu catálogo con precios, talles y fotos que podés cambiar vos, y pedidos que te llegan por WhatsApp.',
        ejemplo: 'tienda-infantil'
    },
    {
        titulo: 'Sitios con turnos y panel propio',
        texto: 'Una web que presenta tu negocio, recibe turnos y ordena clientes y facturas en un solo lugar.',
        ejemplo: 'taller-autoelevadores'
    },
    {
        titulo: 'Aplicaciones a medida',
        texto: 'Cuando lo que necesitás no existe hecho: usuarios, reglas propias y uso cómodo desde el celular.',
        ejemplo: 'capacitacion-transito'
    }
]

export const Services = () => (
    <div className='page'>
        <h1 className='heading'>Qué puedo hacer por tu negocio</h1>
        <p className='bajada'>Diseño y desarrollo completo, desde la pantalla hasta la base de datos. Todo se adapta al celular y queda preparado para aparecer en los buscadores.</p>
        <ul className='servicios'>
            {servicios.map(s => {
                const p = job.find(j => j.id === s.ejemplo)
                return (
                    <li key={s.titulo}>
                        <div>
                            <h2>{s.titulo}</h2>
                            <p>{s.texto}</p>
                            <Link to={`/proyecto/${p.id}`} className='enlace'>Ver ejemplo: {p.nombre}</Link>
                        </div>
                        <Portada proyecto={p} />
                    </li>
                )
            })}
        </ul>
        <Link to='/contacto' className='boton'>Contame tu proyecto</Link>
    </div>
)
