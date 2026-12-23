import React from 'react'
import { Link } from 'react-router-dom'
import { Printer } from 'lucide-react'
import { conocimientos, contacto } from '../data/job'
import './Curriculum.css'

const Item = ({ titulo, lugar, fecha, children }) => (
    <article className='cv-item'>
        <p className='dato'>{fecha}</p>
        <div>
            <h3>{titulo}</h3>
            {lugar && <p>{lugar}</p>}
            {children}
        </div>
    </article>
)

export const Curriculum = () => (
    <div className='page cv'>
        <header className='ficha-cabecera'>
            <div>
                <h1 className='heading'>Matias Achucarro</h1>
                <p className='bajada'>Desarrollador full stack junior, técnico en programación y estudiante de la Tecnicatura Universitaria en Programación en la UTN. Buenos Aires, Argentina.</p>
                <p className='solo-papel'>{contacto.email} | {contacto.linkedin} | {contacto.github}</p>
            </div>
            <button className='boton' onClick={() => window.print()}><Printer size={18} aria-hidden='true' /> Imprimir o guardar en PDF</button>
        </header>

        <section>
            <h2>Experiencia</h2>
            <Item titulo='Desarrollador web freelance' fecha='Dic. 2025 a hoy'>
                <ul className='lista'>
                    <li><Link to='/proyecto/tienda-infantil'>Tienda online de ropa infantil</Link>: catálogo con talles y colores, pedidos por WhatsApp y panel para precios, ofertas, stock y fotos.</li>
                    <li><Link to='/proyecto/taller-autoelevadores'>Web para un taller de autoelevadores</Link>: turnos, cuentas de usuario, facturación y panel de administración.</li>
                    <li><Link to='/proyecto/capacitacion-transito'>Simulador para capacitación en actas de tránsito</Link>: práctica desde el celular, tareas y corrección automática.</li>
                </ul>
            </Item>
            <Item titulo='Colaborador de código abierto' lugar='OnlyDust, voluntario' fecha='Ago. a dic. 2024'>
                <p>Correcciones de interfaz en Starknet Quest, aceptadas en el proyecto mediante un <a href='https://github.com/lfglabs-dev/starknet.quest/pull/824' target='_blank' rel='noopener noreferrer'>pull request</a>.</p>
            </Item>
        </section>

        <section>
            <h2>Educación</h2>
            <Item titulo='Tecnicatura Universitaria en Programación' lugar='Universidad Tecnológica Nacional (UTN)' fecha='Jul. 2025 a hoy' />
            <Item titulo='Técnico en Programación' lugar='E.E.S.T. N.º 7 José Hernández, Avellaneda' fecha='2015 a 2022' />
        </section>

        <section>
            <h2>Conocimientos</h2>
            {Object.entries(conocimientos).map(([grupo, lista]) => (
                <div key={grupo} className='cv-item'>
                    <h3>{grupo}</h3>
                    <p>{lista.join(', ')}</p>
                </div>
            ))}
        </section>

        <section>
            <h2>Idiomas</h2>
            <p>Español nativo. Inglés básico.</p>
        </section>
    </div>
)
