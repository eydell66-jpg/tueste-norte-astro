
/** @typedef {'claro' | 'medio' | 'medio-oscuro' | 'oscuro'} NivelTueste */
/** @type {{ nombre: string, origen: string, notas: string, tueste: NivelTueste, precio: number }[]} */    
export const cafes = [

    {
        nombre: 'Brasil Cerrado',
        origen: 'Brasil',
        notas: 'Avellana, chocolate nueces',
        tueste: 'medio',
        precio: 11.90
    },
    {
        nombre: 'Colombia Huila',
        origen: 'Colombia',
        notas: 'Chocolate, caramelo y frutos rojos',
        tueste: 'medio-socuro',
        precio: 12.50
    },
    {
        nombre: 'Etiopía Yirgacheffe',
        origen: 'Etiopía',
        notas: 'Cítricos, naranaja y jazmín',
        tueste: 'claro',
        precio: 13.20
    },
    {
        nombre: 'Guatemala Antigua',
        origen: 'Guatemala',
        notas: 'Cacao, especias y naranja',
        tueste: 'medio',
        precio: 13.20

    }
];