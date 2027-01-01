// Todo el contenido del sitio. Para cambiar un texto, una prenda o un dato, se edita SOLO este archivo.

export const NEGOCIO = {
  nombre: "CustomBrand",
  dominio: "https://custombrand.com.ar",
  whatsapp: "5491175012803",
  whatsappVisible: "+54 9 11 7501-2803",
  email: "correocustombrand@gmail.com",
  instagram: "custombrand.com.ar",
  minimo: 25,
};

// A CONFIRMAR: el sitio anterior no publica la lista de talles
export const TALLES = { adulto: ["S", "M", "L", "XL", "XXL"], chico: ["6", "8", "10", "12", "14"], unico: ["Único"] };

const HEX = {
  Negro: "#151515", "Azul marino": "#1b2747", Azul: "#1557c8", Rojo: "#cf1f24", Gris: "#85878a", Bordó: "#6d1f27", Topo: "#8a7f74",
  Crudo: "#efe3d0", Verde: "#7bb7a1", Marrón: "#5b4640", Blanco: "#ffffff",
  "Negro y amarillo": "#e8b51f", "Gris y rojo": "#c2262c", "Marino y azul": "#2257c4",
  "Rojo, blanco y gris": "#cf1f24", "Gris, blanco y azul": "#1a3f9c", "Azul, blanco y celeste": "#4aa3e0", "Negro, blanco y rojo": "#151515",
  "Gris y azul": "#6e7f9c", "Azul y gris": "#1f55b8",
};
export const hex = (c) => HEX[c] || "#999";

// fotos: [número de foto original, color o null, qué se ve]
const f = (n, color, que = "frente") => ({ n, color, que });

export const CATEGORIAS = [
  {
    faq: [["¿Cuántas camperas personalizadas tengo que pedir?", "El mínimo habitual es de 25 unidades por modelo, y dentro de esa cantidad podés mezclar talles y colores."], ["¿Hacen camperas bordadas con logo?", "Sí. En las camperas usamos bordado, en el pecho o en la espalda. Mandanos el logo y te decimos en qué tamaño queda mejor."], ["¿Y camperas estampadas?", "En nuestros modelos de campera el logo va bordado. Si buscás un estampado, lo hacemos en buzos y remeras con serigrafía o DTF."], ["¿Qué campera conviene para una empresa?", "La bomber es prolija para oficina y atención al público. Para trabajar afuera convienen el rompeviento o el anorak, y para el invierno, el camperón."], ["¿Cuánto tardan y hacen envíos?", "La producción lleva hasta 20 días hábiles, según la cantidad, y enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    slug: "camperas-personalizadas", nav: "Camperas", h1: "Camperas personalizadas",
    titulo: "Camperas personalizadas en Buenos Aires | CustomBrand",
    desc: "Camperas personalizadas y bordadas para empresas y egresados: bomber, puffer, camperón y rompeviento. Desde 25 unidades. Buenos Aires y envíos a todo el país.",
    intro: "Camperas con tu logo bordado para empresas, clubes, colegios y egresados. Nueve modelos: bomber, puffer, camperón y rompevientos, desde 25 unidades. Estamos en Buenos Aires y enviamos a todo el país.",
    portada: 27,
    guia: [
      ["Qué campera conviene para cada uso", "Para oficina y atención al público suele funcionar la bomber, que es prolija y no tiene capucha. Para trabajar o entrenar afuera convienen el rompeviento y el anorak, porque son livianos y secan rápido. Para el invierno, el camperón cubre más que una campera corta."],
      ["Camperas rompevientos personalizadas", "Hay dos modelos de adulto: la rompeviento unisex, con capucha ajustable, y el anorak, con bolsillo canguro. Los dos son impermeables, livianos y llevan tu logo bordado. Para chicos hay otros tres rompevientos."],
      ["Dónde va el logo", "Lo más pedido es un logo chico en el pecho y uno grande en la espalda. En las prendas con recortes de color podés usar los colores de tu escudo para que la campera se reconozca de lejos."],
    ],
  },
  {
    faq: [["¿Cuántos buzos personalizados tengo que pedir?", "El mínimo habitual es de 25 unidades por modelo, y dentro de esa cantidad podés mezclar talles y colores."], ["¿Con qué técnica estampan los buzos?", "Con serigrafía o DTF. La serigrafía rinde en cantidad y con pocos colores; el DTF permite muchos colores y detalles finos."], ["¿Hacen buzos de egresados?", "Sí. En la página de buzos y camperas de egresados están los modelos y cómo pedirlos."], ["¿Cuánto tardan y hacen envíos?", "La producción lleva hasta 20 días hábiles, según la cantidad, y enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    slug: "buzos-personalizados", nav: "Buzos", h1: "Buzos personalizados",
    titulo: "Buzos personalizados en Buenos Aires | CustomBrand",
    desc: "Buzos personalizados con tu logo: canguro, cuello redondo y largo con capucha, en frisa o rústico. Desde 25 unidades. Buenos Aires y envíos a todo el país.",
    intro: "Buzos estampados con tu logo para empresas, egresados, equipos y grupos. Canguro, cuello redondo o largo con capucha, en frisa o rústico. Estamos en Buenos Aires y enviamos a todo el país.",
    portada: 142,
    guia: [
      ["Frisa o rústico", "La frisa tiene el interior afelpado y abriga más, por eso se usa en invierno. El rústico no tiene felpa: es más fresco y sirve para media estación. Si el grupo lo va a usar todo el año, consultanos y vemos cuál conviene."],
      ["Con capucha o sin capucha", "El cuello redondo queda bien debajo de una campera y se ve más formal. El canguro suma bolsillo y capucha, y es el clásico para cursos, equipos y grupos."],
    ],
  },
  {
    faq: [["¿Cuántas remeras personalizadas tengo que pedir?", "El mínimo habitual es de 25 unidades por modelo, y dentro de esa cantidad podés mezclar talles y colores."], ["¿Serigrafía, DTF o sublimación?", "Serigrafía para cantidad y pocos colores, DTF para diseños con muchos colores y sublimación para poliéster claro. Si nos mandás el logo, te recomendamos una."], ["¿Sirven como uniforme para una empresa?", "Sí. También se usan para eventos, promociones y equipos, con el logo en el pecho, en la espalda o en la manga."], ["¿Cuánto tardan y hacen envíos?", "La producción lleva hasta 20 días hábiles, según la cantidad, y enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    slug: "remeras-personalizadas", nav: "Remeras", h1: "Remeras personalizadas",
    titulo: "Remeras personalizadas en Buenos Aires | CustomBrand",
    desc: "Remeras estampadas con el logo de tu empresa, evento o equipo, en serigrafía, DTF o sublimación. Desde 25 unidades. Buenos Aires y envíos a todo el país.",
    intro: "Remeras estampadas con tu logo para empresas, eventos y equipos. Elegís la tela, algodón o poliéster, y te ayudamos a elegir la técnica. Estamos en Buenos Aires y enviamos a todo el país.",
    portada: 163,
    guia: [
      ["Algodón o poliéster", "El algodón es más suave y se usa para todos los días, eventos y trabajo. El poliéster seca más rápido, por eso conviene para deporte."],
      ["Remeras publicitarias y para eventos", "Para una promoción, un lanzamiento o el equipo de un evento, lo más simple es una remera de un color con el logo al frente. Si el logo tiene pocos colores y son muchas unidades, suele convenir la serigrafía."],
      ["Serigrafía o DTF", "La serigrafía rinde mejor en cantidad y con pocos colores. El DTF permite degradados, fotos y muchos colores. Si nos mandás el diseño, te decimos cuál conviene."],
    ],
  },
  {
    faq: [["¿Cuántas gorras personalizadas tengo que pedir?", "El mínimo habitual es de 25 unidades por modelo, y dentro de esa cantidad podés mezclar talles y colores."], ["¿Hacen gorras bordadas?", "Sí, con bordado directo o con parche bordado. También se pueden estampar."], ["¿Hacen pilusos con logo?", "Sí. El piluso lleva el logo bordado y queda bien visible al frente."], ["¿Cuánto tardan y hacen envíos?", "La producción lleva hasta 20 días hábiles, según la cantidad, y enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    slug: "gorras-y-pilusos-personalizados", nav: "Gorras y pilusos", h1: "Gorras y pilusos personalizados",
    titulo: "Gorras personalizadas en Buenos Aires | CustomBrand",
    desc: "Gorras personalizadas bordadas o estampadas con tu logo, pilusos y gorros de lana. Desde 25 unidades por modelo. Buenos Aires y envíos a todo el país.",
    intro: "Gorras personalizadas, bordadas o estampadas con tu logo. También pilusos y gorros de lana, para empresas, eventos y clubes. Estamos en Buenos Aires y enviamos a todo el país.",
    portada: 172,
    guia: [
      ["Gorra, piluso o gorro de lana", "La gorra con visera viene curva o plana y se usa todo el año. El piluso protege del sol y queda bien en eventos al aire libre. El gorro de lana es para el invierno, con el logo bordado en la vuelta."],
      ["Bordado directo o parche", "El bordado directo se cose sobre la gorra y queda bien con logos simples. El parche se borda aparte y después se aplica, así que permite más detalle y un borde definido."],
    ],
  },
  {
    faq: [["¿Cuántas camperas tengo que pedir?", "El mínimo habitual es de 25 unidades por modelo, y dentro de esa cantidad podés mezclar talles y colores."], ["¿Se puede bordar el escudo del colegio?", "Sí, en el pecho o en la espalda. Mandanos el escudo y lo adaptamos a la prenda."], ["¿Qué talles hay para niños?", "Talles infantiles. Te enviamos la tabla de medidas de la campera que elijas para que las familias midan en casa."], ["¿Cuánto tardan y hacen envíos?", "La producción lleva hasta 20 días hábiles, según la cantidad, y enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    slug: "camperas-para-chicos", nav: "Chicos", h1: "Camperas personalizadas para chicos",
    titulo: "Camperas para niños y colegios con escudo | CustomBrand",
    desc: "Camperas escolares y rompevientos para niños con el escudo bordado de tu colegio o club. Talles infantiles, desde 25 unidades, envíos a toda la Argentina.",
    intro: "Camperas escolares y rompevientos para niños, con el escudo de tu colegio, club o escuelita de fútbol. Seis modelos en talles infantiles.",
    portada: 118,
    guia: [
      ["Abrigo o rompeviento", "Para el invierno están la campera de abrigo, el camperón matelaseado y la ciré con sherpa. Para educación física, torneos y salidas alcanza con un rompeviento liviano."],
      ["Cómo juntar los talles del grupo", "Te enviamos la tabla de medidas de la prenda que elijas. Conviene medir una campera que ya le quede bien a cada chico y comparar, en lugar de guiarse por la edad."],
    ],
  },
];

const AB = "adulto", CH = "chico";
export const PRENDAS = [
  { id: "bomber", breve: "Bomber", cat: 0, slug: "campera-bomber-impermeable", talle: AB, nombre: "Campera bomber impermeable", corto: "Impermeable, con forro matelaseado y puños tejidos.",
    texto: "Una campera de corte aviador, prolija para la oficina y resistente para la calle. El forro matelaseado abriga sin hacerla pesada.",
    datos: ["Tela impermeable, protege de la lluvia y del viento", "Forro interno matelaseado", "Puños tejidos y cintura elastizada", "Bolsillos laterales con cierre", "Cierre frontal resistente"],
    fotos: [f(25, "Negro"), f(24, "Azul marino"), f(23, "Azul"), f(22, "Topo"), f(19, "Bordó"), f(21, "Azul marino", "frente, prenda sola"), f(20, null, "espalda")] },
  { id: "puffer", breve: "Puffer", cat: 0, slug: "campera-puffer-con-recorte", talle: AB, nombre: "Campera puffer con recorte de color", corto: "Ciré acolchado e impermeable, con canesú blanco.",
    texto: "Campera inflada en ciré, con el canesú en otro color. El recorte ayuda a repetir los colores del club o de la marca.",
    datos: ["Exterior en ciré impermeable", "Relleno liviano y cálido", "Capucha integrada", "Cierre frontal completo", "Corte cómodo para moverse"],
    fotos: [f(27, "Negro"), f(31, "Azul marino"), f(30, "Azul"), f(29, "Rojo"), f(28, "Gris"), f(33, null, "espalda"), f(32, null, "detalle del cierre")] },
  { id: "cire", breve: "Ciré liviana", cat: 0, slug: "campera-cire-liviana", talle: AB, probador: "cire", nombre: "Campera ciré liviana", corto: "Unisex, forrada y con capucha.",
    texto: "Una campera unisex para los días frescos, con exterior de ciré liviano y un brillo suave. Pesa poco y se guarda fácil.",
    datos: ["Ciré liviano, suave y con brillo leve", "Forro interno suave", "Capucha integrada", "Bolsillos laterales"],
    fotos: [f(36, "Negro"), f(37, "Rojo"), f(39, "Azul"), f(40, "Azul marino"), f(38, "Gris"), f(41, null, "espalda")] },
  { id: "camperon", breve: "Camperón", cat: 0, slug: "camperon-liso-con-capucha", talle: AB, probador: "camperon", nombre: "Camperón liso con capucha", corto: "Impermeable, con forro interno.",
    texto: "Un camperón liso, sin recortes, para que lo que se vea sea tu logo. Se consigue en cinco colores y podés consultar por otros.",
    datos: ["Impermeable", "Forro interno", "Capucha integrada contra el viento", "Cierre frontal completo", "Bolsillos funcionales"],
    fotos: [f(44, "Negro"), f(48, "Azul marino"), f(47, "Azul"), f(45, "Rojo"), f(46, "Gris"), f(49, null, "espalda")] },
  { id: "camperon-largo", breve: "Camperón largo", cat: 0, slug: "camperon-largo-con-capucha", talle: AB, nombre: "Camperón largo con capucha", corto: "Más largo, impermeable y forrado.",
    texto: "La versión larga del camperón liso, para quienes pasan muchas horas afuera en invierno.",
    datos: ["Impermeable", "Forro interno", "Capucha integrada contra el viento", "Cierre frontal completo", "Bolsillos funcionales"],
    fotos: [f(74, "Negro"), f(78, "Azul marino"), f(77, "Azul"), f(76, "Rojo"), f(75, "Topo"), f(80, null, "espalda"), f(73, null, "detalle del cierre")] },
  { id: "rompeviento", breve: "Rompeviento", cat: 0, slug: "campera-rompeviento-unisex", talle: AB, nombre: "Campera rompeviento unisex", corto: "Liviana, de secado rápido, en dos colores.",
    texto: "Rompeviento liviano con canesú de otro color y capucha que se ajusta con tancas. Sirve para entrenar, viajar o trabajar afuera.",
    nota: "No se ve el canesú de otro color.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Capucha ajustable con tancas", "Bolsillos con cierre", "Corte cómodo"],
    fotos: [f(52, "Topo"), f(56, "Rojo"), f(53, "Azul"), f(54, "Azul marino"), f(55, "Gris"), f(57, null, "espalda")] },
  { id: "bitono", breve: "Bitono", cat: 0, slug: "camperon-bitono", talle: AB, nombre: "Camperón bitono con capucha", corto: "Forrado, con cierre y franjas a contratono.",
    texto: "Un camperón largo con cierre y franjas en un segundo color, pensado para equipos.",
    nota: "Se ve más corto y con el color en los hombros, no en franjas.",
    datos: ["Completamente forrado", "Relleno liviano y cálido", "Impermeable", "Cierre frontal a contratono", "Capucha integrada"],
    fotos: [f(60, "Negro y amarillo"), f(61, "Gris y rojo"), f(62, "Marino y azul"), f(63, null, "espalda")] },
  { id: "tricolor", breve: "Con recortes", cat: 0, slug: "camperon-con-recortes", talle: AB, nombre: "Camperón con recortes de color", corto: "Tres colores: vos elegís la combinación.",
    texto: "Tres colores en una misma prenda. Es el modelo que mejor copia una camiseta o un escudo, porque la combinación la elegís vos.",
    datos: ["Completamente forrado", "Relleno liviano y cálido", "Vos elegís la combinación de colores", "Cierre frontal a tono", "Capucha integrada"],
    fotos: [f(66, "Negro, blanco y rojo"), f(67, "Rojo, blanco y gris"), f(68, "Gris, blanco y azul"), f(69, "Azul, blanco y celeste"), f(70, null, "espalda")] },
  { id: "anorak", breve: "Anorak", cat: 0, slug: "rompeviento-anorak", talle: AB, probador: "anorak", nombre: "Rompeviento anorak", corto: "Impermeable, con bolsillo canguro.",
    texto: "Un anorak liso, cómodo y liviano, con bolsillo grande al frente. Deja mucho lugar libre para un logo grande en la espalda.",
    datos: ["Ligero y resistente al viento", "Impermeable, con acabado repelente al agua", "Capucha ajustable", "Bolsillo frontal tipo canguro", "Puños y cintura elásticos"],
    fotos: [f(83, "Azul marino"), f(85, "Azul"), f(89, "Rojo"), f(88, "Gris"), f(87, "Negro"), f(86, null, "espalda")] },

  { id: "canguro", breve: "Canguro", cat: 1, slug: "buzo-canguro-con-capucha", talle: AB, probador: "canguro", nombre: "Buzo canguro con capucha", corto: "Unisex, en frisa o rústico.",
    texto: "El buzo clásico de curso, equipo o grupo: capucha, bolsillo canguro y lugar para estampar adelante y atrás.",
    datos: ["En frisa o rústico", "Capucha y bolsillo canguro", "Corte relajado", "Costuras reforzadas", "Unisex"],
    fotos: [f(154, "Negro"), f(156, "Marrón"), f(161, "Blanco", "frente y espalda"), f(157, "Azul marino"), f(158, "Azul"), f(160, "Rojo"), f(159, "Crudo")] },
  { id: "redondo", breve: "Cuello redondo", cat: 1, slug: "buzo-cuello-redondo", talle: AB, probador: "redondo", nombre: "Buzo cuello redondo", corto: "En frisa o rústico, manga pegada.",
    texto: "Un buzo sin capucha, simple y prolijo. Va bien como uniforme de trabajo o debajo de una campera.",
    datos: ["En frisa o rústico", "Cuello redondo y manga pegada", "Corte relajado", "Costuras reforzadas", "Unisex"],
    fotos: [f(142, "Gris"), f(144, "Negro"), f(145, "Rojo", "frente y espalda"), f(147, "Azul", "frente y espalda"), f(148, "Azul marino", "frente y espalda"), f(146, "Verde", "frente y espalda")] },
  { id: "largo", breve: "Largo", cat: 1, slug: "buzo-largo-con-capucha", talle: AB, nombre: "Buzo largo con capucha", corto: "Corte largo y relajado.",
    texto: "Más largo que el canguro, con caída suelta. Tiene capucha y bolsillo al frente.",
    datos: ["En frisa o rústico", "Largo extendido", "Capucha y bolsillo canguro", "Costuras reforzadas"],
    fotos: [f(149, "Gris"), f(151, "Negro"), f(152, "Crudo")] },

  { id: "remera", breve: "Unisex", cat: 2, slug: "remera-unisex-estampada", talle: AB, nombre: "Remera unisex estampada", corto: "Algodón o poliéster, en serigrafía o DTF.",
    texto: "Remera de corte relajado con rib en el cuello. Elegís la tela y qué estampar.",
    datos: ["Algodón o poliéster, lo elegís vos", "Estampa en serigrafía o DTF", "Rib en el cuello y manga pegada", "Corte relajado", "Costuras reforzadas"],
    fotos: [f(166, "Blanco"), f(167, null, "espalda"), f(164, null, "en percha"), f(163, null, "varios colores en perchero")] },

  { id: "piluso", breve: "Piluso", cat: 3, slug: "piluso-personalizado", talle: "unico", nombre: "Piluso personalizado", corto: "Gorro pescador con tu logo bordado.",
    texto: "El gorro pescador que todos llaman piluso. Protege del sol y el logo queda bien visible al frente.",
    datos: ["Personalizado con bordado", "Protege del sol", "Para eventos, equipos y marcas"],
    fotos: [f(172, "Negro")] },
  { id: "gorra", breve: "Con visera", cat: 3, slug: "gorra-con-visera-personalizada", talle: "unico", nombre: "Gorra con visera", corto: "Curva o plana, bordada o estampada.",
    texto: "Gorra de visera curva con cierre ajustable, o snapback de visera plana con cierre a presión.",
    datos: ["Visera curva o plana", "Cierre ajustable o a presión", "Bordado o estampado"],
    fotos: [f(169, null, "visera plana")] },
  { id: "beanie", breve: "De lana", cat: 3, slug: "gorro-de-lana-personalizado", talle: "unico", nombre: "Gorro de lana", corto: "Con tu logo bordado en la vuelta.",
    texto: "Gorro de lana para el invierno, con el logo bordado en la parte doblada.",
    datos: ["Cálido y cómodo", "Personalizado con bordado"],
    fotos: [f(171, "Negro")] },

  { id: "k-corte", breve: "Con corte", cat: 4, slug: "rompeviento-bomber-con-corte-chicos", talle: CH, nombre: "Rompeviento bomber con corte de color", corto: "Liviano e impermeable, con canesú blanco.",
    texto: "El preferido para escuelitas de fútbol: el canesú blanco deja que el color del club se vea desde la tribuna.",
    nota: "El recorte blanco aparece en diagonal.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Bolsillos prácticos", "Cierre frontal", "Corte cómodo"],
    fotos: [f(118, "Azul"), f(121, "Rojo"), f(119, "Azul marino", "frente y espalda"), f(117, null, "espalda en azul"), f(120, null, "espalda en rojo")] },
  { id: "k-lisa", breve: "Lisa", cat: 4, slug: "rompeviento-liso-chicos", talle: CH, probador: "kids", nombre: "Rompeviento liso con vivo blanco", corto: "Impermeable, con vivo blanco en el corte.",
    texto: "Liso, con una línea blanca fina en el corte. Es fácil de combinar con cualquier uniforme.",
    datos: ["Ligero y resistente al viento", "Impermeable, con acabado repelente al agua", "Capucha ajustable", "Bolsillos frontales", "Puños elásticos"],
    fotos: [f(132, "Negro"), f(134, "Azul marino"), f(135, "Azul"), f(136, "Rojo"), f(133, "Gris"), f(137, null, "espalda")] },
  { id: "k-bomber", breve: "Bomber", cat: 4, slug: "rompeviento-bomber-chicos", talle: CH, nombre: "Rompeviento bomber bicolor", corto: "Dos colores, con cordones en la capucha.",
    texto: "Rompeviento de dos colores con cintura y puños elastizados.",
    nota: "No se ve la capucha con cordones.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Bolsillos prácticos", "Cierre frontal", "Corte cómodo"],
    fotos: [f(124, "Rojo"), f(129, "Azul marino"), f(128, "Azul y gris"), f(127, "Gris y azul"), f(126, null, "espalda"), f(130, null, "detalle del cierre")] },
  { id: "k-abrigo", breve: "De abrigo", cat: 4, slug: "campera-de-abrigo-chicos", talle: CH, nombre: "Campera de abrigo para chicos", corto: "Interior acolchado y capucha fija.",
    texto: "Campera de invierno con interior acolchado y cierre con solapa, para el patio y para la vuelta a casa.",
    datos: ["Exterior resistente al viento y al frío", "Interior forrado y acolchado", "Capucha fija con ajuste", "Cierre con solapa y bolsillos amplios", "Costuras reforzadas"],
    fotos: [f(92, "Negro"), f(94, "Azul"), f(93, "Rojo"), f(95, "Gris"), f(96, null, "espalda")] },
  { id: "k-bitono", breve: "Matelaseado", cat: 4, slug: "camperon-bitono-matelaseado-chicos", talle: CH, nombre: "Camperón bitono matelaseado", corto: "Largo, impermeable y con hombros blancos.",
    texto: "Camperón largo con hombros y capucha en blanco, para esperar en el banco sin pasar frío.",
    nota: "Los hombros aparecen en otro tono, no en blanco.",
    datos: ["Matelaseado, con relleno liviano y cálido", "Impermeable", "Largo pensado para el frío", "Capucha integrada", "Cierre frontal completo"],
    fotos: [f(99, "Azul marino"), f(102, "Azul"), f(101, "Rojo"), f(103, "Gris"), f(104, null, "espalda"), f(105, null, "detalle del cierre")] },
  { id: "k-sherpa", breve: "Con sherpa", cat: 4, slug: "campera-cire-con-sherpa-chicos", talle: CH, nombre: "Campera ciré forrada con sherpa", corto: "Exterior de ciré e interior de sherpa.",
    texto: "La más abrigada de la línea infantil: ciré por fuera y sherpa suave por dentro.",
    datos: ["Exterior en ciré", "Interior forrado en sherpa", "Capucha integrada", "Bolsillos laterales", "Puños y cintura elastizados"],
    fotos: [f(107, "Azul marino"), f(109, "Azul"), f(108, "Rojo"), f(110, "Gris"), f(111, "Negro"), f(112, null, "interior de sherpa"), f(113, null, "espalda")] },
];

export const RUBROS = [
  {
    slug: "camperas-para-clubes", nav: "Clubes", h1: "Camperas personalizadas para clubes y equipos", portada: 119,
    titulo: "Camperas para clubes deportivos con escudo | CustomBrand",
    desc: "Camperas para clubes y equipos deportivos: rompevientos y camperones con el escudo y los colores del club. Talles de chicos y adultos, desde 25 unidades.",
    intro: "Ropa para clubes y equipos: vestí a jugadores, cuerpo técnico y familias con los mismos colores. Hacemos modelos con recortes para repetir los de la camiseta.",
    puntos: [["Los colores del club", "En el camperón con recortes elegís la combinación de tres colores. En el puffer y en el rompeviento se combinan dos."], ["De la escuelita a la primera", "Hay modelos en talles infantiles y de adulto, así todas las categorías salen a la cancha con el mismo escudo."], ["Escudo adelante y atrás", "Mandanos el escudo como lo tengas y lo adaptamos a la prenda."]],
    faq: [["¿Cuántas camperas tiene que pedir el club?", "El mínimo habitual es de 25 unidades por modelo, con talles mezclados. Los modelos de chicos y de adultos son distintos, así que cada uno cuenta por separado."], ["¿Pueden hacerla con los colores de la camiseta?", "Hay modelos de uno, dos y tres colores. En el camperón con recortes elegís la combinación. Mandanos una foto de la camiseta y buscamos el modelo más parecido."], ["¿Cómo se aplica el escudo?", "En las camperas va bordado, en el pecho o en la espalda. Mandanos el escudo como lo tengas y lo adaptamos a la prenda."], ["¿Hacen camisetas y ropa de juego?", "Por ahora son productos a confirmar. Contanos el deporte y la cantidad, y te respondemos si se puede hacer."], ["¿Hacen envíos a clubes de otras provincias?", "Sí, a todo el país, por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    prendas: ["tricolor", "k-corte", "puffer", "rompeviento", "bitono", "k-bitono", "anorak", "piluso"],
  },
  {
    slug: "ropa-para-colegios", nav: "Colegios", h1: "Buzos y camperas escolares con escudo", portada: 107,
    titulo: "Indumentaria para colegios: buzos y camperas | CustomBrand",
    desc: "Buzos, camperas y rompevientos con el escudo del colegio, en talles infantiles y de adulto. Pedidos desde 25 unidades por modelo.",
    intro: "Camperas escolares, rompevientos y buzos con el escudo del colegio, para alumnos, docentes y personal. Talles infantiles y de adulto, desde 25 unidades por modelo.",
    puntos: [["Un solo pedido, todos los talles", "El mínimo habitual es de 25 unidades por modelo y podés mezclar talles y colores dentro de esa cantidad."], ["Tabla de medidas", "Te la enviamos según la prenda que elijas, para que las familias puedan medir en casa."], ["Tiempo de entrega", "La producción lleva hasta 20 días hábiles. Si necesitás las prendas para una fecha, avisanos al consultar."]],
    faq: [["¿Cuál es el pedido mínimo para un colegio?", "El mínimo habitual es de 25 unidades por modelo, con talles y colores mezclados."], ["¿Hay talles para primaria y secundaria?", "Sí. Los modelos de chicos van del 6 al 14 y los de adulto, de S a XXL. Te enviamos la tabla de medidas de cada prenda."], ["¿El escudo va bordado o estampado?", "En las camperas y rompevientos, bordado. En los buzos y remeras, estampado con serigrafía o DTF."], ["¿Con cuánto tiempo conviene pedir?", "La producción lleva hasta 20 días hábiles. Sumale el envío y unos días para juntar los talles de las familias."], ["¿Hacen buzos de egresados?", "Sí. En la página de egresados están los modelos y cómo se arma el pedido del curso."]],
    prendas: ["k-lisa", "k-abrigo", "canguro", "redondo", "k-sherpa", "k-bomber", "remera", "cire"],
  },
  {
    slug: "indumentaria-para-empresas", nav: "Empresas", h1: "Indumentaria y uniformes para empresas con tu logo", portada: 24,
    titulo: "Indumentaria para empresas y uniformes con logo | CustomBrand",
    desc: "Indumentaria corporativa con el logo de tu empresa: camperas, buzos, remeras y gorras para uniformes, eventos y regalos. Desde 25 unidades, a toda la Argentina.",
    intro: "Indumentaria corporativa y uniformes con logo para tu equipo de trabajo, para eventos o para regalar a clientes.",
    puntos: [["Prendas para cada puesto", "Bomber para atención al público, anorak o rompeviento para el trabajo afuera y remeras para eventos."], ["El logo, bien aplicado", "Según la prenda usamos bordado, serigrafía, DTF o sublimación. Te decimos cuál conviene antes de producir."], ["Pagos", "Transferencia bancaria o Mercado Pago. En pedidos grandes coordinamos seña y saldo contra entrega."]],
    faq: [["¿Cuántas prendas tiene que pedir la empresa?", "El mínimo habitual es de 25 unidades por modelo. Si combinás modelos, el mínimo se cuenta en cada uno."], ["¿Hacen uniformes con logo para distintos puestos?", "Sí. Podés combinar bomber para atención al público, buzo o remera para el día a día, y rompeviento o camperón para trabajar afuera, todos con el mismo logo. El mínimo se cuenta por modelo."], ["¿Conviene bordar o estampar el logo?", "En camperas y gorros va bordado. En remeras y buzos va estampado, con serigrafía si son pocos colores o con DTF si el logo tiene muchos."], ["¿Cómo mando el logo?", "Lo mejor es un archivo vectorial (AI, PDF o SVG). Si no lo tenés, mandanos la imagen más grande que encuentres y la revisamos."], ["¿Cómo se paga?", "Por transferencia bancaria o Mercado Pago. En pedidos grandes se puede coordinar una seña y el saldo contra entrega."], ["¿Envían a sucursales del interior?", "Sí, a todo el país, por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."]],
    prendas: ["bomber", "camperon", "cire", "redondo", "remera", "gorra", "anorak", "beanie"],
  },
  {
    // El año cambia con cada promo: actualizarlo en el título y la descripción
    slug: "buzos-de-egresados", nav: "Egresados", h1: "Buzos y camperas de egresados",
    titulo: "Buzos y camperas de egresados 2027 | CustomBrand",
    desc: "Buzos, camperas y remeras de egresados para la promo 2027, primaria y secundaria, con el diseño de tu curso. Desde 25 unidades, envíos a toda la Argentina.",
    intro: "Buzos, remeras y camperas para egresados de la promo 2027, con el diseño de tu curso. Para primaria y secundaria.",
    puntos: [["El diseño es de ustedes", "Mandanos una idea, un dibujo o una frase y lo adaptamos a la prenda. Si todavía no tienen diseño, los ayudamos a crearlo desde cero."], ["Un pedido para todo el curso", "El mínimo habitual es de 25 unidades por modelo, con talles mezclados. Te enviamos la tabla de medidas para que cada uno elija el suyo."], ["Pidan con tiempo", "La producción lleva hasta 20 días hábiles. Si tienen una fecha, avisanos al consultar."]],
    faq: [["¿Cuántos buzos de egresados hay que pedir?", "El mínimo habitual es de 25 unidades por modelo. Si el curso es más chico, consultanos."], ["¿Se puede poner el nombre de cada uno?", "Contanos la idea cuando nos escribas y te confirmamos cómo se puede hacer en la prenda que elijan."], ["¿Conviene buzo o campera?", "El buzo canguro tiene lugar para estampar adelante y atrás. La campera lleva el diseño bordado. Si dudan, pidan presupuesto por las dos."], ["¿Hacen envíos fuera de Buenos Aires?", "Sí, a todo el país, por el transporte o correo que elijan."], ["¿Cómo se paga?", "Por transferencia bancaria o Mercado Pago."]],
    prendas: ["canguro", "redondo", "largo", "bomber", "cire", "remera", "rompeviento", "piluso"],
  },
];

export const TECNICAS = [
  ["Serigrafía", "La tinta pasa por una malla y se imprime un color por vez. Es una opción firme para cantidades grandes con diseños de pocos colores.", "Remeras y buzos", "Pocos colores, mucha cantidad"],
  ["DTF", "El diseño se imprime en una película y se transfiere a la prenda con calor. Permite muchos colores, detalles finos y degradados.", "Remeras y buzos", "Diseños con muchos colores"],
  ["Bordado", "El logo se cose con hilo. Tiene relieve y soporta bien el uso. Los textos muy chicos y los degradados se simplifican.", "Gorras, gorros y camperas", "Logos simples y terminación con relieve"],
  ["Sublimación", "La tinta pasa a formar parte de la fibra y no se siente al tacto. Funciona sobre poliéster de colores claros.", "Remeras de poliéster y gorras", "Ropa deportiva clara"],
];

export const PASOS = [
  ["Elegís las prendas", "Sumás modelos, colores y cantidades a tu lista y nos pedís el presupuesto por WhatsApp. También podés escribirnos directo."],
  ["Nos mandás tu logo", "Un logo, un escudo, una frase o una idea. Lo adaptamos a la prenda y, si no tenés diseño, te ayudamos a crearlo desde cero."],
  ["Confirmamos talles y técnica", "Te enviamos la tabla de medidas y definimos cómo se aplica el logo."],
  ["Producimos", "El plazo habitual es de hasta 20 días hábiles, según la cantidad y el tipo de pedido."],
  ["Recibís el pedido", "Enviamos a todo el país por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."],
];

export const PREGUNTAS = [
  ["¿Cuál es el pedido mínimo?", "El mínimo habitual es de 25 unidades por modelo, y pueden ser de distintos talles y colores."],
  ["¿Cómo hago un pedido?", "Armás tu lista en el sitio y la enviás por WhatsApp. Ahí coordinamos el diseño, los talles y la entrega."],
  ["¿Puedo comprar o pagar en el sitio?", "No. El sitio sirve para armar tu lista y pedir el presupuesto. El pago se coordina después, por WhatsApp."],
  ["¿Puedo consultar sin tener todo definido?", "Sí. Contanos para qué es, cuántas personas son y la fecha, si tenés una. Te ayudamos a elegir la prenda y la técnica."],
  ["¿Qué diferencia hay entre un modelo disponible y una idea?", "Los modelos disponibles se pueden pedir con tu logo. Las ideas y los conceptos todavía no están confirmados: los consultás y te respondemos si se pueden hacer y en qué cantidad."],
  ["¿Las fotos son de los productos terminados?", "Las imágenes son ilustrativas y muestran logos de ejemplo. El producto final puede variar. Antes de producir confirmamos talles y técnica con vos."],
  ["¿Puedo enviar mi propio diseño?", "Sí. Mandanos tu logo, frase, escudo o idea y lo adaptamos a la prenda. También podemos crear el diseño desde cero."],
  ["¿Cuánto demora la entrega?", "Hasta 20 días hábiles, según la cantidad y el tipo de pedido. Si es urgente, consultanos y vemos cómo priorizarlo."],
  ["¿Qué talles tienen?", "Talles infantiles y de adulto. Te enviamos la tabla de medidas de la prenda que elijas."],
  ["¿Qué formas de pago aceptan?", "Transferencia bancaria y Mercado Pago. En pedidos grandes se puede coordinar una seña y el saldo contra entrega."],
  ["¿Hacen envíos?", "Sí, a todo el país, por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."],
];
