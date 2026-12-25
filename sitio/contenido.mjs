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
    slug: "camperas-personalizadas", nav: "Camperas", h1: "Camperas personalizadas",
    titulo: "Camperas personalizadas con tu logo | CustomBrand",
    desc: "Bombers, puffers, camperones y rompevientos con el logo de tu empresa, club o colegio. Desde 25 unidades, con envío a todo el país.",
    intro: "Nueve modelos para llevar tu logo en el pecho, en la espalda o en los dos lados. Hay opciones livianas para media estación y camperones largos para el invierno.",
    portada: 27,
    guia: [
      ["Qué campera conviene para cada uso", "Para oficina y atención al público suele funcionar la bomber, que es prolija y no tiene capucha. Para trabajar o entrenar afuera convienen el rompeviento y el anorak, porque son livianos y secan rápido. Para el invierno, el camperón cubre más que una campera corta."],
      ["Dónde va el logo", "Lo más pedido es un logo chico en el pecho y uno grande en la espalda. En las prendas con recortes de color podés usar los colores de tu escudo para que la campera se reconozca de lejos."],
    ],
  },
  {
    slug: "buzos-personalizados", nav: "Buzos", h1: "Buzos personalizados",
    titulo: "Buzos personalizados con tu logo por mayor | CustomBrand",
    desc: "Buzos canguro, cuello redondo y largos con capucha, en frisa o rústico. Estampados con tu logo desde 25 unidades.",
    intro: "Canguro, cuello redondo o largo con capucha. Todos son unisex y los podés pedir en frisa o en rústico.",
    portada: 142,
    guia: [
      ["Frisa o rústico", "La frisa tiene el interior afelpado y abriga más, por eso se usa en invierno. El rústico no tiene felpa: es más fresco y sirve para media estación. Si el grupo lo va a usar todo el año, consultanos y vemos cuál conviene."],
      ["Con capucha o sin capucha", "El cuello redondo queda bien debajo de una campera y se ve más formal. El canguro suma bolsillo y capucha, y es el clásico para cursos, equipos y grupos."],
    ],
  },
  {
    slug: "remeras-personalizadas", nav: "Remeras", h1: "Remeras personalizadas",
    titulo: "Remeras personalizadas por mayor con tu logo | CustomBrand",
    desc: "Remeras unisex de algodón o poliéster con tu diseño en serigrafía o DTF. Pedidos por mayor desde 25 unidades.",
    intro: "Remera unisex con tu diseño adelante, atrás o en los dos lados. Elegís la tela, algodón o poliéster, y te ayudamos a elegir la técnica.",
    portada: 163,
    guia: [
      ["Algodón o poliéster", "El algodón es más suave y se usa para todos los días, eventos y trabajo. El poliéster seca más rápido, por eso conviene para deporte."],
      ["Serigrafía o DTF", "La serigrafía rinde mejor en cantidad y con pocos colores. El DTF permite degradados, fotos y muchos colores. Si nos mandás el diseño, te decimos cuál conviene."],
    ],
  },
  {
    slug: "gorras-y-pilusos-personalizados", nav: "Gorras y pilusos", h1: "Gorras y pilusos personalizados",
    titulo: "Gorras y pilusos personalizados por mayor | CustomBrand",
    desc: "Pilusos, gorras con visera y gorros de lana con tu logo bordado o estampado. Por mayor, desde 25 unidades por modelo.",
    intro: "Pilusos, gorras de visera curva o plana y gorros de lana. Se personalizan con bordado directo, parche bordado, estampado o sublimación.",
    portada: 172,
    guia: [
      ["Bordado directo o parche", "El bordado directo se cose sobre la gorra y queda bien con logos simples. El parche se borda aparte y después se aplica, así que permite más detalle y un borde definido."],
    ],
  },
  {
    slug: "camperas-para-chicos", nav: "Chicos", h1: "Camperas personalizadas para chicos",
    titulo: "Camperas personalizadas para chicos y colegios | CustomBrand",
    desc: "Rompevientos, camperas de abrigo y camperones en talles infantiles, con el escudo de tu colegio o club. Desde 25 unidades.",
    intro: "Seis modelos en talles infantiles para colegios, escuelitas de fútbol y clubes, con el escudo adelante, atrás o en los dos lados.",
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
    nota: "En la imagen no se ve el canesú de otro color.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Capucha ajustable con tancas", "Bolsillos con cierre", "Corte cómodo"],
    fotos: [f(52, "Topo"), f(56, "Rojo"), f(53, "Azul"), f(54, "Azul marino"), f(55, "Gris"), f(57, null, "espalda")] },
  { id: "bitono", breve: "Bitono", cat: 0, slug: "camperon-bitono", talle: AB, nombre: "Camperón bitono con capucha", corto: "Forrado, con cierre y franjas a contratono.",
    texto: "Un camperón largo con cierre y franjas en un segundo color, pensado para equipos.",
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
    nota: "En la imagen el recorte blanco va en diagonal.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Bolsillos prácticos", "Cierre frontal", "Corte cómodo"],
    fotos: [f(118, "Azul"), f(121, "Rojo"), f(119, "Azul marino", "frente y espalda"), f(117, null, "espalda en azul"), f(120, null, "espalda en rojo")] },
  { id: "k-lisa", breve: "Lisa", cat: 4, slug: "rompeviento-liso-chicos", talle: CH, probador: "kids", nombre: "Rompeviento liso con vivo blanco", corto: "Impermeable, con vivo blanco en el corte.",
    texto: "Liso, con una línea blanca fina en el corte. Es fácil de combinar con cualquier uniforme.",
    datos: ["Ligero y resistente al viento", "Impermeable, con acabado repelente al agua", "Capucha ajustable", "Bolsillos frontales", "Puños elásticos"],
    fotos: [f(132, "Negro"), f(134, "Azul marino"), f(135, "Azul"), f(136, "Rojo"), f(133, "Gris"), f(137, null, "espalda")] },
  { id: "k-bomber", breve: "Bomber", cat: 4, slug: "rompeviento-bomber-chicos", talle: CH, nombre: "Rompeviento bomber bicolor", corto: "Dos colores, con cordones en la capucha.",
    texto: "Rompeviento de dos colores con cintura y puños elastizados.",
    datos: ["Tejido liviano y de secado rápido", "Impermeable", "Bolsillos prácticos", "Cierre frontal", "Corte cómodo"],
    fotos: [f(124, "Rojo"), f(129, "Azul marino"), f(128, "Azul y gris"), f(127, "Gris y azul"), f(126, null, "espalda"), f(130, null, "detalle del cierre")] },
  { id: "k-abrigo", breve: "De abrigo", cat: 4, slug: "campera-de-abrigo-chicos", talle: CH, nombre: "Campera de abrigo para chicos", corto: "Interior acolchado y capucha fija.",
    texto: "Campera de invierno con interior acolchado y cierre con solapa, para el patio y para la vuelta a casa.",
    datos: ["Exterior resistente al viento y al frío", "Interior forrado y acolchado", "Capucha fija con ajuste", "Cierre con solapa y bolsillos amplios", "Costuras reforzadas"],
    fotos: [f(92, "Negro"), f(94, "Azul"), f(93, "Rojo"), f(95, "Gris"), f(96, null, "espalda")] },
  { id: "k-bitono", breve: "Matelaseado", cat: 4, slug: "camperon-bitono-matelaseado-chicos", talle: CH, nombre: "Camperón bitono matelaseado", corto: "Largo, impermeable y con hombros blancos.",
    texto: "Camperón largo con hombros y capucha en blanco, para esperar en el banco sin pasar frío.",
    nota: "En la imagen los hombros van en otro tono, no en blanco.",
    datos: ["Matelaseado, con relleno liviano y cálido", "Impermeable", "Largo pensado para el frío", "Capucha integrada", "Cierre frontal completo"],
    fotos: [f(99, "Azul marino"), f(102, "Azul"), f(101, "Rojo"), f(103, "Gris"), f(104, null, "espalda"), f(105, null, "detalle del cierre")] },
  { id: "k-sherpa", breve: "Con sherpa", cat: 4, slug: "campera-cire-con-sherpa-chicos", talle: CH, nombre: "Campera ciré forrada con sherpa", corto: "Exterior de ciré e interior de sherpa.",
    texto: "La más abrigada de la línea infantil: ciré por fuera y sherpa suave por dentro.",
    datos: ["Exterior en ciré", "Interior forrado en sherpa", "Capucha integrada", "Bolsillos laterales", "Puños y cintura elastizados"],
    fotos: [f(107, "Azul marino"), f(109, "Azul"), f(108, "Rojo"), f(110, "Gris"), f(111, "Negro"), f(112, null, "interior de sherpa"), f(113, null, "espalda")] },
];

export const RUBROS = [
  {
    slug: "camperas-para-clubes", nav: "Clubes", h1: "Camperas para clubes y equipos", portada: 119,
    titulo: "Camperas para clubes deportivos con escudo | CustomBrand",
    desc: "Camperas, rompevientos y camperones con el escudo y los colores de tu club. Talles de chicos y adultos, desde 25 unidades por modelo.",
    intro: "Vestí a jugadores, cuerpo técnico y familias con los mismos colores. Hacemos modelos con recortes para repetir los de la camiseta.",
    puntos: [["Los colores del club", "En el camperón con recortes elegís la combinación de tres colores. En el puffer y en el rompeviento se combinan dos."], ["De la escuelita a la primera", "Hay modelos en talles infantiles y de adulto, así todas las categorías salen a la cancha con el mismo escudo."], ["Escudo adelante y atrás", "Mandanos el escudo como lo tengas y lo adaptamos a la prenda."]],
    prendas: ["tricolor", "k-corte", "puffer", "rompeviento", "bitono", "k-bitono", "anorak", "piluso"],
  },
  {
    slug: "ropa-para-colegios", nav: "Colegios", h1: "Buzos y camperas para colegios", portada: 107,
    titulo: "Buzos y camperas para colegios con escudo | CustomBrand",
    desc: "Buzos, camperas y rompevientos con el escudo del colegio, en talles infantiles y de adulto. Pedidos desde 25 unidades por modelo.",
    intro: "Abrigo con el escudo del colegio para alumnos, docentes y personal, en talles infantiles y de adulto.",
    puntos: [["Un solo pedido, todos los talles", "El mínimo habitual es de 25 unidades por modelo y podés mezclar talles y colores dentro de esa cantidad."], ["Tabla de medidas", "Te la enviamos según la prenda que elijas, para que las familias puedan medir en casa."], ["Tiempo de entrega", "La producción lleva hasta 20 días hábiles. Si necesitás la ropa para una fecha, avisanos al consultar."]],
    prendas: ["k-lisa", "k-abrigo", "canguro", "redondo", "k-sherpa", "k-bomber", "remera", "cire"],
  },
  {
    slug: "indumentaria-para-empresas", nav: "Empresas", h1: "Indumentaria personalizada para empresas", portada: 24,
    titulo: "Camperas e indumentaria con logo para empresas | CustomBrand",
    desc: "Camperas, buzos, remeras y gorras con el logo de tu empresa para uniformes, eventos y regalos. Desde 25 unidades, con envío a todo el país.",
    intro: "Uniformes para el equipo, ropa para eventos y regalos para clientes, con tu logo aplicado igual en todas las prendas.",
    puntos: [["Prendas para cada puesto", "Bomber para atención al público, anorak o rompeviento para el trabajo afuera y remeras para eventos."], ["El logo, bien aplicado", "Según la prenda usamos bordado, serigrafía, DTF o sublimación. Te decimos cuál conviene antes de producir."], ["Pagos", "Transferencia bancaria o Mercado Pago. En pedidos grandes coordinamos seña y saldo contra entrega."]],
    prendas: ["bomber", "camperon", "cire", "redondo", "remera", "gorra", "anorak", "beanie"],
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
  ["¿Cuál es el pedido mínimo?", "El mínimo habitual es de 25 unidades por modelo, y pueden ser de distintos talles y colores. Trabajamos solo por mayor."],
  ["¿Cómo hago un pedido?", "Armás tu lista en el sitio y la enviás por WhatsApp. Ahí coordinamos el diseño, los talles y la entrega."],
  ["¿Puedo enviar mi propio diseño?", "Sí. Mandanos tu logo, frase, escudo o idea y lo adaptamos a la prenda. También podemos crear el diseño desde cero."],
  ["¿Cuánto demora la entrega?", "Hasta 20 días hábiles, según la cantidad y el tipo de pedido. Si es urgente, consultanos y vemos cómo priorizarlo."],
  ["¿Qué talles tienen?", "Talles infantiles y de adulto. Te enviamos la tabla de medidas de la prenda que elijas."],
  ["¿Qué formas de pago aceptan?", "Transferencia bancaria y Mercado Pago. En pedidos grandes se puede coordinar una seña y el saldo contra entrega."],
  ["¿Las fotos son de productos reales?", "No. Son imágenes conceptuales hechas con inteligencia artificial, para mostrar la idea de cada prenda. El producto final puede variar, y antes de producir confirmamos con vos los detalles."],
  ["¿Hacen envíos?", "Sí, a todo el país, por el transporte o correo que elijas. También podés retirar en Buenos Aires con cita previa."],
];
