import fs from 'fs'
import { job, conTecnologia } from './job'

test('ids únicos y capturas existentes en sus dos tamaños', () => {
    expect(new Set(job.map(p => p.id)).size).toBe(job.length)
    job.flatMap(p => p.pantallas).forEach(n =>
        (n.includes('-cel') ? [300, 600] : [720, 1440]).forEach(w =>
            expect(fs.existsSync(`public/images/proyectos/${n}-${w}.webp`)).toBe(true)))
})

test('filtrar por Java no trae los de JavaScript', () => {
    expect(conTecnologia('Java').map(p => p.id)).toEqual(['habitos'])
})
