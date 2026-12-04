/*
 * Fuente única del catálogo público de clases.
 *
 * Para publicar una clase nueva:
 * 1. Crea su archivo HTML a partir de clases/plantilla-clase.html.
 * 2. Agrega aquí una entrada con published: true.
 *
 * `duration: "auto"` calcula el tiempo de lectura desde el contenido real.
 */
window.SUBJECT_LIBRARY = [
    {
        name: 'Redes de Comunicaciones',
        description: 'Fundamentos de conectividad, direccionamiento, modelos de red y configuración de dispositivos.'
    },
    {
        name: 'Administración de Servidores',
        description: 'Configuración, mantenimiento, seguridad y supervisión de servidores y sus servicios.'
    },
    {
        name: 'Sistemas Operativos',
        description: 'Procesos, memoria, almacenamiento, sistemas de archivos y administración de recursos.'
    },
    {
        name: 'Bases de Datos SQL',
        description: 'Modelado relacional, consultas SQL, normalización, transacciones y gestión de datos.'
    },
    {
        name: 'Bases de Datos II',
        description: 'Bases de datos NoSQL, MongoDB, Cassandra, distribución y modelado orientado a consultas.'
    },
    {
        name: 'Programación Orientada a Objetos',
        description: 'Clases, objetos, encapsulación, herencia, polimorfismo y diseño modular de programas.'
    },
    {
        name: 'Análisis y Diseño de Sistemas',
        description: 'Requisitos, ciclos de vida, modelado UML y diseño estructurado de soluciones informáticas.'
    },
    {
        name: 'Arquitectura de Software',
        description: 'Principios, patrones, componentes y decisiones para crear sistemas mantenibles y escalables.'
    }
];

window.CLASS_LIBRARY = [
    {
        title: 'Introducción a las Redes y Cisco',
        description: 'Conceptos iniciales de redes, ecosistema Cisco, modos de IOS y configuración básica.',
        topic: 'Redes de Comunicaciones', order: 1, duration: 'auto', published: true,
        slug: 'introduccion-redes-cisco', url: 'clases/redcom/clase1redes.html'
    },
    {
        title: 'Anatomía de las Redes Informáticas',
        description: 'Dispositivos, medios, topologías y elementos que forman una red informática.',
        topic: 'Redes de Comunicaciones', order: 2, duration: 'auto', published: true,
        slug: 'anatomia-redes', url: 'clases/redcom/clase2redes.html'
    },
    {
        title: 'Direccionamiento IPv4 y Sistema Binario',
        description: 'Fundamentos del direccionamiento IPv4, representación binaria y estructura de una dirección.',
        topic: 'Redes de Comunicaciones', order: 3, duration: 'auto', published: true,
        slug: 'direccionamiento-ipv4-binario', url: 'clases/redcom/clase3redes.html'
    },
    {
        title: 'Direccionamiento IPv4 y Configuración de Dispositivos',
        description: 'Configuración práctica de direcciones, interfaces y puertas de enlace en equipos de red.',
        topic: 'Redes de Comunicaciones', order: 4, duration: 'auto', published: true,
        slug: 'ipv4-configuracion-dispositivos', url: 'clases/redcom/clase4redes.html'
    },
    {
        title: 'Retroalimentación y Cableado Estructurado',
        description: 'Repaso de redes y práctica con cableado, conectores y estándares T568.',
        topic: 'Redes de Comunicaciones', order: 5, duration: 'auto', published: true,
        slug: 'cableado-estructurado', url: 'clases/redcom/clase5redes.html'
    },
    {
        title: 'Punto de Control: Evaluación de Aprendizajes',
        description: 'Ejercicios para comprobar y reforzar los conocimientos desarrollados en las clases iniciales.',
        topic: 'Redes de Comunicaciones', order: 6, duration: 'auto', published: true,
        slug: 'punto-control-redes', url: 'clases/redcom/clase6redes.html'
    },
    {
        title: 'División de Subredes de Longitud Fija (FLSM)',
        description: 'Método FLSM, cálculo de subredes y asignación uniforme de direcciones IPv4.',
        topic: 'Redes de Comunicaciones', order: 7, duration: 'auto', published: true,
        slug: 'subredes-flsm', url: 'clases/redcom/clase7redes.html'
    },
    {
        title: 'División de Subredes con Longitud Variable (VLSM)',
        description: 'Planificación eficiente de direcciones mediante subredes de diferentes tamaños.',
        topic: 'Redes de Comunicaciones', order: 8, duration: 'auto', published: true,
        slug: 'subredes-vlsm', url: 'clases/redcom/clase8redes.html'
    },
    {
        title: 'Panorama Completo del Modelo OSI',
        description: 'Capas, funciones, protocolos y relación entre los modelos OSI y TCP/IP.',
        topic: 'Redes de Comunicaciones', order: 9, duration: 'auto', published: true,
        slug: 'modelo-osi', url: 'clases/redcom/clase9redes.html'
    },
    {
        title: 'Panorama Completo del Modelo TCP/IP',
        description: 'Arquitectura TCP/IP, encapsulación y protocolos principales de cada capa.',
        topic: 'Redes de Comunicaciones', order: 10, duration: 'auto', published: true,
        slug: 'modelo-tcp-ip', url: 'clases/redcom/clase10redes.html'
    },
    {
        title: 'Repaso General y Preparación para el Examen Parcial',
        description: 'Síntesis guiada de los contenidos de redes vistos antes del examen parcial.',
        topic: 'Redes de Comunicaciones', order: 11, duration: 'auto', published: true,
        slug: 'repaso-parcial-redes', url: 'clases/redcom/clase11redes.html'
    },
    {
        title: 'Taller Práctico de Subnetting FLSM y VLSM',
        description: 'Taller aplicado para resolver ejercicios de subnetting con FLSM y VLSM.',
        topic: 'Redes de Comunicaciones', order: 12, duration: 'auto', published: true,
        slug: 'taller-flsm-vlsm', url: 'clases/redcom/clase12redes.html'
    },
    {
        title: 'Arquitectura LAN Conmutada y Configuración de Switches',
        description: 'Funcionamiento de una LAN conmutada y configuración inicial de switches.',
        topic: 'Redes de Comunicaciones', order: 13, duration: 'auto', published: true,
        slug: 'lan-conmutada-switches', url: 'clases/redcom/clase13redes.html'
    },
    {
        title: 'Redes Virtuales (VLAN) y Enlaces Troncales',
        description: 'Segmentación lógica con VLAN y comunicación entre switches mediante enlaces troncales.',
        topic: 'Redes de Comunicaciones', order: 14, duration: 'auto', published: true,
        slug: 'vlan-enlaces-troncales', url: 'clases/redcom/clase14redes.html'
    },
    {
        title: 'Operaciones VTP y Enrutamiento Inter-VLAN',
        description: 'Administración de VLAN con VTP y comunicación entre redes virtuales.',
        topic: 'Redes de Comunicaciones', order: 15, duration: 'auto', published: true,
        slug: 'vtp-enrutamiento-inter-vlan', url: 'clases/redcom/clase15redes.html'
    },
    {
        title: 'Redundancia en Capa 2 y Redes Convergentes',
        description: 'Disponibilidad, prevención de bucles y convergencia en redes conmutadas.',
        topic: 'Redes de Comunicaciones', order: 16, duration: 'auto', published: true,
        slug: 'redundancia-capa-2', url: 'clases/redcom/clase16redes.html'
    },
    {
        title: 'Servicios de Red y Seguridad Básica',
        description: 'Servicios esenciales de infraestructura y principios básicos para proteger una red.',
        topic: 'Redes de Comunicaciones', order: 17, duration: 'auto', published: true,
        slug: 'servicios-seguridad-red', url: 'clases/redcom/clase17redes.html'
    },
    {
        title: 'Introducción a NoSQL',
        description: 'Principios de las bases no relacionales, tipos de modelos y primeros pasos con MongoDB.',
        topic: 'Bases de Datos II', order: 1, duration: 'auto', published: true,
        slug: 'introduccion-nosql', url: 'clases/bd2/clase1db.html'
    },
    {
        title: 'Creación de Bases de Datos y Colecciones en MongoDB',
        description: 'Creación y organización de bases, colecciones y documentos en MongoDB.',
        topic: 'Bases de Datos II', order: 2, duration: 'auto', published: true,
        slug: 'mongodb-bases-colecciones', url: 'clases/bd2/clase2db.html'
    },
    {
        title: 'Operaciones de Lectura con MongoDB',
        description: 'Consultas con find, filtros y selección de documentos en MongoDB.',
        topic: 'Bases de Datos II', order: 3, duration: 'auto', published: true,
        slug: 'mongodb-lectura-filtros', url: 'clases/bd2/clase3db.html'
    },
    {
        title: 'CRUD Completo en MongoDB',
        description: 'Creación, lectura, actualización y eliminación de documentos en MongoDB.',
        topic: 'Bases de Datos II', order: 4, duration: 'auto', published: true,
        slug: 'mongodb-crud', url: 'clases/bd2/clase4db.html'
    },
    {
        title: 'Consultas Avanzadas y Operadores Lógicos',
        description: 'Filtros compuestos y operadores para resolver consultas avanzadas en MongoDB.',
        topic: 'Bases de Datos II', order: 5, duration: 'auto', published: true,
        slug: 'mongodb-consultas-avanzadas', url: 'clases/bd2/clase5db.html'
    },
    {
        title: 'Aggregation Pipeline Básico en MongoDB',
        description: 'Etapas y transformaciones para analizar datos con el pipeline de agregación.',
        topic: 'Bases de Datos II', order: 7, duration: 'auto', published: true,
        slug: 'mongodb-aggregation-pipeline', url: 'clases/bd2/clase7db.html'
    },
    {
        title: 'Modelado de Datos: Embebido vs. Referencias',
        description: 'Criterios para elegir entre documentos embebidos y relaciones por referencia.',
        topic: 'Bases de Datos II', order: 8, duration: 'auto', published: true,
        slug: 'mongodb-modelado-datos', url: 'clases/bd2/clase8db.html'
    },
    {
        title: 'Claves de Partición y Escalabilidad Horizontal',
        description: 'Distribución de datos, sharding y selección de claves de partición en MongoDB.',
        topic: 'Bases de Datos II', order: 9, duration: 'auto', published: true,
        slug: 'mongodb-particion-sharding', url: 'clases/bd2/clase9db.html'
    },
    {
        title: 'Diseño de Esquemas para Casos de Uso Reales',
        description: 'Decisiones de modelado y diseño de esquemas MongoDB aplicadas a escenarios reales.',
        topic: 'Bases de Datos II', order: 10, duration: 'auto', published: true,
        slug: 'mongodb-esquemas-casos-reales', url: 'clases/bd2/clase10db.html'
    },
    {
        title: 'Repaso y Conexión de Power BI con MongoDB',
        description: 'Repaso de MongoDB y taller para consultar sus datos desde Power BI.',
        topic: 'Bases de Datos II', order: 11, duration: 'auto', published: true,
        slug: 'mongodb-power-bi', url: 'clases/bd2/clase11db.html'
    },
    {
        title: 'Taller CRUD y Configuración de Sharding',
        description: 'Práctica integrada de operaciones CRUD y distribución horizontal de datos.',
        topic: 'Bases de Datos II', order: 12, duration: 'auto', published: true,
        slug: 'taller-crud-sharding', url: 'clases/bd2/clase12db.html'
    },
    {
        title: 'Instalación y Primeros Pasos en Cassandra',
        description: 'Preparación del entorno y conceptos iniciales para trabajar con Apache Cassandra.',
        topic: 'Bases de Datos II', order: 13, duration: 'auto', published: true,
        slug: 'introduccion-cassandra', url: 'clases/bd2/clase13db.html'
    },
    {
        title: 'CRUD y Claves en Cassandra',
        description: 'Operaciones CRUD y uso de claves de partición y agrupamiento en Cassandra.',
        topic: 'Bases de Datos II', order: 14, duration: 'auto', published: true,
        slug: 'cassandra-crud-claves', url: 'clases/bd2/clase14db.html'
    },
    {
        title: 'Taller CRUD y Modelado de Claves en Cassandra',
        description: 'Ejercicios prácticos de consultas, operaciones y diseño de claves en Cassandra.',
        topic: 'Bases de Datos II', order: 15, duration: 'auto', published: true,
        slug: 'taller-cassandra-crud', url: 'clases/bd2/clase15db.html'
    },
    {
        title: 'Modelado de Datos en Apache Cassandra',
        description: 'Diseño orientado a consultas y patrones de modelado para bases distribuidas.',
        topic: 'Bases de Datos II', order: 16, duration: 'auto', published: true,
        slug: 'cassandra-modelado-datos', url: 'clases/bd2/clase16db.html'
    },
    {
        title: 'Introducción al Diseño de Sistemas y Modelos SDLC',
        description: 'Fundamentos del diseño de sistemas, ciclo de vida del software y modelos de desarrollo.',
        topic: 'Análisis y Diseño de Sistemas', order: 1, duration: 'auto', published: true,
        slug: 'introduccion-diseno-sistemas-sdlc', url: 'clases/ads/clase1ads.html'
    },
    {
        title: 'Ejemplo de nueva clase',
        description: 'Plantilla de referencia para crear futuras clases con la estructura recomendada.',
        topic: 'Plantilla', order: 1, duration: 'auto', published: false,
        slug: 'ejemplo-nueva-clase', url: 'clases/plantilla-clase.html'
    }
];
