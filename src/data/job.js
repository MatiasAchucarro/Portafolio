// pantallas: archivos de public/images/proyectos; las que dicen "-cel" son de celular.
// La primera es la portada. fondo: color del propio proyecto detrás de las capturas.
export const job = [
    {
        id: 'tienda-infantil',
        nombre: 'Tienda de ropa infantil',
        tipo: 'cliente',
        rubro: 'Tienda online',
        lenguajes: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
        fondo: '#7dbdb0',
        pantallas: ['tienda-1', 'tienda-cel', 'tienda-2'],
        descripcion: 'Catálogo online para bebés y chicos, con pedidos por WhatsApp y un panel para la dueña.',
        necesidad: 'Un negocio de ropa infantil necesitaba mostrar su catálogo con talles y colores, y poder actualizarlo sin depender de un programador.',
        hice: [
            'Catálogo con filtros por edad, talle y categoría, y guía de talles.',
            'Carrito que termina en un pedido armado por WhatsApp.',
            'Panel para cambiar precios, ofertas, stock, fotos y destacados.'
        ]
    },
    {
        id: 'taller-autoelevadores',
        nombre: 'Taller de autoelevadores',
        tipo: 'cliente',
        rubro: 'Web con turnos y panel',
        lenguajes: ['React', 'Material UI', 'C#', '.NET', 'Entity Framework', 'SQL Server'],
        fondo: '#f7682c',
        pantallas: ['taller-1', 'taller-cel', 'taller-2', 'taller-3'],
        descripcion: 'Sitio donde los clientes piden turno y siguen el trabajo desde su cuenta.',
        necesidad: 'Un taller que trabaja a domicilio necesitaba presentar sus servicios y ordenar los turnos, los clientes y las facturas en un solo lugar.',
        hice: [
            'Sitio público con servicios, trabajos y contacto.',
            'Solicitud de turnos y cuentas de usuario con inicio de sesión por JWT.',
            'Panel de administración para turnos, clientes, documentos y facturas.'
        ]
    },
    {
        id: 'capacitacion-transito',
        nombre: 'Capacitación en tránsito',
        tipo: 'cliente',
        rubro: 'Plataforma de capacitación',
        lenguajes: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL'],
        fondo: '#ffcc00',
        pantallas: ['capacitacion-1', 'capacitacion-cel', 'capacitacion-2'],
        descripcion: 'Práctica de actas de tránsito desde el celular, con cursos, tareas y corrección automática.',
        necesidad: 'Quienes se capacitan necesitaban practicar la confección de actas antes de salir a la calle, y sus capacitadores, corregirlas sin papel.',
        hice: [
            'Formulario de acta pensado para completarse desde el celular.',
            'Comparación automática de cada acta con los datos correctos, y puntaje.',
            'Cursos y tareas que los capacitadores crean y corrigen.'
        ],
        nota: 'Las actas son de práctica y no tienen validez legal.'
    },
    {
        id: 'habitos',
        nombre: '1% mejor',
        tipo: 'propio',
        rubro: 'App web y Android',
        sitio: 'https://habitos-beryl-beta.vercel.app',
        lenguajes: ['JavaScript', 'HTML', 'CSS', 'Capacitor', 'Java'],
        fondo: '#9fcdb2',
        pantallas: ['habitos-cel', 'habitos-cel-2', 'habitos-cel-3'],
        descripcion: 'App para seguir hábitos diarios y ver el clima, con widgets para la pantalla de inicio de Android.',
        necesidad: 'Quería una app de hábitos que motive a volver cada día y que se vea de un vistazo, sin abrirla.',
        hice: [
            'Registro diario, rachas, niveles y una mascota que se personaliza.',
            'Recordatorios con notificaciones en el teléfono.',
            'Widgets de hábitos y de clima programados en Java.'
        ]
    },
    {
        id: 'bot-atencion',
        nombre: 'Bot de atención con IA',
        tipo: 'propio',
        rubro: 'Bot de WhatsApp',
        estado: 'En desarrollo',
        lenguajes: ['Python', 'FastAPI', 'API de Claude'],
        fondo: '#25303b',
        pantallas: [],
        descripcion: 'Bot que responde consultas por WhatsApp, pensado para varias empresas con su propia configuración.',
        necesidad: 'Muchos negocios reciben siempre las mismas preguntas. La idea es que el bot responda esas y pase el resto a una persona.',
        hice: [
            'Configuración separada para cada empresa.',
            'Pase a una persona: el bot se pausa en ese chat y después vuelve solo.',
            'Pruebas automáticas con pytest y un chat de prueba sin WhatsApp.'
        ],
        nota: 'Todavía no está en producción: falta el alta en WhatsApp y probarlo con clientes reales.'
    },
    {
        id: 'InicioCineMati',
        nombre: 'CineMati',
        tipo: 'propio',
        rubro: 'Gestión de películas',
        repo: 'https://github.com/MatiasAchucarro/CineMati',
        lenguajes: ['React', 'JavaScript', 'Bootstrap', 'C#', '.NET', 'Entity Framework', 'SQL Server'],
        fondo: '#b9c8f2',
        pantallas: ['cinemati-1', 'cinemati-2'],
        descripcion: 'Catálogo de películas con usuarios, donde se agregan, editan, borran y buscan títulos.',
        necesidad: 'Fue mi proyecto para practicar una aplicación completa: pantalla, API propia y base de datos.',
        hice: [
            'Registro e inicio de sesión con JWT.',
            'Alta, edición y baja de películas con imágenes.',
            'Búsqueda por título.'
        ]
    },
    {
        id: 'ListaDeTarea',
        nombre: 'Lista de tareas',
        tipo: 'propio',
        rubro: 'Aplicación web',
        sitio: 'https://matiasachucarro.github.io/ListaDeTarea/',
        lenguajes: ['HTML', 'CSS', 'JavaScript'],
        fondo: '#12a99f',
        pantallas: ['tareas-cel', 'tareas-1'],
        descripcion: 'Lista de pendientes que guarda las tareas en el navegador y saluda según la hora.',
        necesidad: 'Uno de mis primeros proyectos, hecho con JavaScript sin librerías.',
        hice: [
            'Agregar, completar y borrar tareas.',
            'Guardado en el navegador para no perderlas al cerrar.'
        ]
    },
    {
        id: 'spotify',
        nombre: 'Reproductor de música',
        tipo: 'propio',
        rubro: 'Aplicación web',
        sitio: 'https://matiasachucarro.github.io/SpotifyA/',
        lenguajes: ['HTML', 'CSS', 'JavaScript'],
        fondo: '#b9bdc3',
        pantallas: ['spotify-cel', 'spotify-1'],
        descripcion: 'Reproductor con lista de temas, inspirado en Spotify.',
        necesidad: 'Un ejercicio para manejar audio con JavaScript sin librerías.',
        hice: [
            'Reproducir, pausar y cambiar de tema.',
            'Barra para adelantar o retroceder dentro de la canción.'
        ]
    }
]

export const conocimientos = {
    'Frontend': ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Material UI'],
    'Backend': ['C#', '.NET', 'Entity Framework', 'Node.js', 'Express', 'Python', 'FastAPI'],
    'Bases de datos': ['SQL Server', 'PostgreSQL'],
    'Herramientas': ['Git', 'GitHub', 'Postman', 'Visual Studio', 'VS Code', 'Vercel']
}

export const contacto = {
    email: 'achucarroacevedo2002@gmail.com',
    linkedin: 'https://www.linkedin.com/in/matias-achucarro-a94235233/',
    github: 'https://github.com/MatiasAchucarro',
    whatsapp: 'https://wa.me/541132544969?text=Hola%20Matias%2C%20vi%20tu%20portafolio%20y%20quer%C3%ADa%20hacerte%20una%20consulta.'
}

export const conTecnologia = (tec) => job.filter(p => p.lenguajes.includes(tec))
