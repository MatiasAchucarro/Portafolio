import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { contacto } from '../data/job'
import './Contact.css'

const redes = [
    { Icono: MessageCircle, titulo: 'WhatsApp', texto: 'Mandame un mensaje', link: contacto.whatsapp },
    { Icono: Linkedin, titulo: 'LinkedIn', texto: 'Mirá mi perfil profesional', link: contacto.linkedin },
    { Icono: Github, titulo: 'GitHub', texto: 'Mirá mi código público', link: contacto.github }
]

export const Contact = () => {
    const [aviso, setAviso] = useState('')

    const copiar = () => navigator.clipboard.writeText(contacto.email)
        .then(() => setAviso('Correo copiado'))
        .catch(() => setAviso('No se pudo copiar. Seleccioná el correo y copialo a mano.'))

    return (
        <div className='page'>
            <h1 className='heading'>Hablemos</h1>
            <p className='bajada'>Escribime por un puesto en tu equipo o para contarme qué necesita tu negocio.</p>

            <section className='correo'>
                <h2><Mail size={22} aria-hidden='true' /> Correo</h2>
                <a className='correo-direccion' href={`mailto:${contacto.email}`}>{contacto.email.split('@')[0]}<wbr />@{contacto.email.split('@')[1]}</a>
                <button className='boton' onClick={copiar}>
                    {aviso === 'Correo copiado' ? <Check size={18} aria-hidden='true' /> : <Copy size={18} aria-hidden='true' />} Copiar correo
                </button>
                <p role='status'>{aviso}</p>
            </section>

            <ul className='redes'>
                {redes.map(({ Icono, titulo, texto, link }) => (
                    <li key={titulo}>
                        <a href={link} target='_blank' rel='noopener noreferrer'>
                            <Icono size={26} aria-hidden='true' />
                            <span><strong>{titulo}</strong>{texto}</span>
                            <ArrowUpRight size={20} aria-hidden='true' />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
