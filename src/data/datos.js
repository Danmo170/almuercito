export const cocineros = [

    {
        id: "c1",
        nombre: import.meta.env.VITE_COCINERO_1 || "Cocinero A"
    },
    {
        id: "c2",
        nombre: import.meta.env.VITE_COCINERO_2 || "Cocinero B"
    }

]

const recetasBase = [

  {
    nombre: "Tallarines rojos",
    cocineroId: "c1",
    principal: "tallarín",
    ingredientes: [
        { nombre: "tallarín" },
        { nombre: "pollo", corte: "presa" },
        { nombre: "tomate" },
        { nombre: "zanahoria" }
    ],
    extras: ["papa a la huancaína"],
    picante: "opcional",
    foto: "",
    ultimaVez: "2026-12-14",
  },
  {
    nombre: "Pollo saltado",
    cocineroId: "c1",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "pollo", corte: "cubos" },
        { nombre: "papa", tipo: "blanca", coccion: "fritas" },
        { nombre: "tomate" },
        { nombre: "cebolla" },
    ],
    extras: [],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Estofado de pollo",
    cocineroId: "c1",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "pollo", corte: "presa" },
        { nombre: "papa", tipo: "blanca", coccion: "sancochada" },
        { nombre: "tomate" },
        { nombre: "cebolla" },
        { nombre: "zanahoria" },
        { nombre: "arveja" }
    ],
    extras: [],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Arroz chaufa",
    cocineroId: "c1",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "pollo", corte: "cubos" },
        { nombre: "sillao" },
        { nombre: "hotdog" },
        { nombre: "chorizo" },
        { nombre: "cabanossi" },
        { nombre: "huevo", coccion: "sancochado" },
        { nombre: "plátano de freír" }
    ],
    extras: [],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Arroz a la jardinera",
    cocineroId: "c1",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "proteína", 
          opciones: [
            { nombre: "pollo", corte: "presa" },
            { nombre: "atún" }
          ]
         },
        { nombre: "papa", tipo: "blanca", coccion: "sancochada" },
        { nombre: "cebolla" },
        { nombre: "" },
        { nombre: "zanahoria" },
        { nombre: "arveja" }
    ],
    extras: [],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Tallarines verdes",
    cocineroId: "c2",
    principal: "tallarín",
    ingredientes: [
        { nombre: "tallarín" },
        { nombre: "chancho", corte: "filete" },
        { nombre: "albahaca" },
        { nombre: "leche" }
    ],
    extras: ["queso rallado"],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Arroz tapado",
    cocineroId: "c2",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "carne", corte: "picada" },
        { nombre: "plátano de freír" },
        { nombre: "cebolla" },
        { nombre: "pasas" },
        { nombre: "huevo", coccion: "sancochado" }
    ],
    extras: [],
    picante: "opcional",
    foto: "",
    ultimaVez: null,
  },
  {
    nombre: "Ají de gallina",
    cocineroId: "c2",
    principal: null,
    ingredientes: [
        { nombre: "arroz" },
        { nombre: "pollo", corte: "deshilachado" },
        { nombre: "papa", tipo: "blanca", coccion: "sancochada" },
        { nombre: "ají escabeche" },
        { nombre: "leche" },
        { nombre: "pan" },
        { nombre: "apio" },
        { nombre: "huevo", coccion: "sancochado" },
        { nombre: "lechuga" }
    ],
    extras: [],
    picante: "si",
    foto: "",
    ultimaVez: null,
  }

];

export const recetas = recetasBase.map((receta, indice) => ({

  id: indice + 1,
  ...receta

}));
