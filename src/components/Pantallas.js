import React from 'react'

const esCel = (n) => n.includes('-cel')

export const Captura = ({ nombre, alt = '', prioridad, sizes }) => {
    const cel = esCel(nombre)
    const [chica, grande] = cel ? [300, 600] : [720, 1440]
    const ruta = `/images/proyectos/${nombre}`
    return (
        <img
            className={cel ? 'captura captura-cel' : 'captura captura-pc'}
            src={`${ruta}-${chica}.webp`}
            srcSet={`${ruta}-${chica}.webp ${chica}w, ${ruta}-${grande}.webp ${grande}w`}
            sizes={sizes || (cel ? '220px' : '(max-width: 700px) 90vw, 760px')}
            width={grande}
            height={cel ? 1298 : 900}
            alt={alt}
            {...(prioridad ? { fetchpriority: 'high' } : { loading: 'lazy' })}
        />
    )
}

// Portada: el color del proyecto con su pantalla de escritorio y de celular
export const Portada = ({ proyecto, alt, prioridad, celulares = 2 }) => {
    const { pantallas, fondo, lenguajes } = proyecto
    const pc = pantallas.find(n => !esCel(n))
    const cels = pantallas.filter(esCel)
    const conPc = pc && !esCel(pantallas[0])
    return (
        <div className={`portada ${conPc ? '' : 'portada-cels'}`} style={{ backgroundColor: fondo }}>
            {pantallas.length === 0 && <p className='portada-texto' aria-hidden='true'>{lenguajes.join(' + ')}</p>}
            {conPc && <Captura nombre={pc} alt={alt} prioridad={prioridad} />}
            {cels.slice(0, conPc ? 1 : celulares).map((n, i) =>
                <Captura key={n} nombre={n} alt={!conPc && i === 0 ? alt : ''} prioridad={prioridad && !conPc && i === 0} />)}
        </div>
    )
}
