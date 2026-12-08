// Regiones y sus comunas: la comuna se sugiere según la región elegida.
export const REGIONES = [
  {
    id: 'rm',
    nombre: 'Región Metropolitana de Santiago',
    comunas: [
      { id: 'cerrillos', nombre: 'Cerrillos' },
      { id: 'santiago', nombre: 'Santiago' },
      { id: 'providencia', nombre: 'Providencia' },
      { id: 'nunoa', nombre: 'Ñuñoa' },
      { id: 'maipu', nombre: 'Maipú' },
      { id: 'puente-alto', nombre: 'Puente Alto' }
    ]
  },
  {
    id: 'araucania',
    nombre: 'Región de la Araucanía',
    comunas: [
      { id: 'temuco', nombre: 'Temuco' },
      { id: 'villarrica', nombre: 'Villarrica' },
      { id: 'pucon', nombre: 'Pucón' }
    ]
  },
  {
    id: 'nuble',
    nombre: 'Región de Ñuble',
    comunas: [
      { id: 'chillan', nombre: 'Chillán' },
      { id: 'san-carlos', nombre: 'San Carlos' }
    ]
  },
  {
    id: 'maule',
    nombre: 'Región del Maule',
    comunas: [
      { id: 'linares', nombre: 'Linares' },
      { id: 'longavi', nombre: 'Longaví' },
      { id: 'talca', nombre: 'Talca' }
    ]
  },
  {
    id: 'biobio',
    nombre: 'Región del Biobío',
    comunas: [
      { id: 'concepcion', nombre: 'Concepción' },
      { id: 'talcahuano', nombre: 'Talcahuano' }
    ]
  }
];

export function comunasDeRegion(regionId) {
  return REGIONES.find((r) => r.id === regionId)?.comunas ?? [];
}
