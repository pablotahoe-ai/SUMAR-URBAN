const sharedDetails = [
  "Aberturas: Carpintería DVH",
  "Pisos: Porcelanato rectificado",
  "Baño: Grifería FV + artefactos Ferrum/Roca",
  "Confort: Piso radiante",
  "Tecnología: Portero visor 7” + luz de cortesía",
  "Cocina: Mesada de granito + mobiliario de diseño"
];

const unitTemplates = [
  {
    code: "A",
    axoAsset: "./assets/units/unit-a.png",
    title: "Unidad A - 46,63 m²",
    areaM2: 46.63,
    areaLabel: "46,63 m²",
    typology: "2 ambientes",
    location: "Frente",
    floorsLabel: "Pisos 1 al 8"
  },
  {
    code: "B",
    axoAsset: "./assets/units/unit-b.png",
    title: "Unidad B - 47,60 m²",
    areaM2: 47.6,
    areaLabel: "47,60 m²",
    typology: "2 ambientes",
    location: "Contrafrente",
    floorsLabel: "Pisos 1 al 8"
  },
  {
    code: "C",
    axoAsset: "./assets/units/unit-c.png",
    title: "Unidad C - 51,25 m²",
    areaM2: 51.25,
    areaLabel: "51,25 m²",
    typology: "2 ambientes",
    location: "Frente",
    floorsLabel: "Pisos 1 al 8"
  }
];

const units = Array.from({ length: 8 }, (_, floorIndex) => {
  const floor = floorIndex + 1;
  return unitTemplates.map((template) => ({
    id: `P${String(floor).padStart(2, "0")}-${template.code}`,
    floor,
    unit: template.code,
    title: template.title,
    areaM2: template.areaM2,
    areaLabel: template.areaLabel,
    typology: template.typology,
    location: template.location,
    floorsLabel: template.floorsLabel,
    rooms: sharedDetails,
    status: "available",
    statusLabel: "Disponible",
    parking: true,
    parkingLabel: "Consultar",
    amenities: true,
    floorAsset: template.axoAsset
  }));
}).flat();

export const buildingData = {
  building: {
    id: "sumar_showroom",
    name: "URBAN",
    subtitle: "RESIDENCIAS",
    address: "Santiago del Estero 2450, Mar del Plata",
    floorsCount: 8,
    maxConfiguredFloors: 8,
    unitsPerFloor: 3,
    groundFloorAsset: "./assets/floors/ground-floor.png",
    buildingAssetBase: "./assets/building/building-main-00.png",
    buildingAssetPattern: "./assets/building/building-floor-{floor}.png"
  },
  summary: [
    "Ubicación estratégica.",
    "8 pisos de viviendas.",
    "3 unidades por planta.",
    "Cocheras + terraza común.",
    "Materiales de calidad.",
    "Seguridad y confort."
  ],
  agent: {
    name: "Alan Yorno",
    role: "Agente Comercial",
    phone: "+54 9 2235 47-6350",
    whatsapp: "+54 9 2235 47-6350",
    email: "info@liongsa.com"
  },
  units
};
