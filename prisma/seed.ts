import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Settings
  await prisma.setting.upsert({ where: { key: 'whatsapp_number' }, update: { value: '529511234567' }, create: { key: 'whatsapp_number', value: '529511234567' } });
  await prisma.setting.upsert({ where: { key: 'restaurant_name' }, update: { value: 'Flor de Poleo' }, create: { key: 'restaurant_name', value: 'Flor de Poleo' } });
  await prisma.setting.upsert({ where: { key: 'currency' }, update: { value: '$' }, create: { key: 'currency', value: '$' } });
  await prisma.setting.upsert({ where: { key: 'address' }, update: { value: 'Centro, Tlacolula de Matamoros, Oaxaca' }, create: { key: 'address', value: 'Centro, Tlacolula de Matamoros, Oaxaca' } });
  await prisma.setting.upsert({ where: { key: 'phone' }, update: { value: '+52 951 123 4567' }, create: { key: 'phone', value: '+52 951 123 4567' } });
  await prisma.setting.upsert({ where: { key: 'map_coords' }, update: { value: '16.9544,-96.4706' }, create: { key: 'map_coords', value: '16.9544,-96.4706' } });
  await prisma.setting.upsert({ where: { key: 'reservation_max_guests' }, update: { value: '20' }, create: { key: 'reservation_max_guests', value: '20' } });
  await prisma.setting.upsert({ where: { key: 'reservation_time_slots' }, update: { value: '9:00,9:30,10:00,10:30,11:00,11:30,12:00,12:30,13:00,13:30,14:00,14:30,15:00,15:30,16:00,16:30,17:00,17:30,18:00,18:30,19:00,19:30,20:00' }, create: { key: 'reservation_time_slots', value: '9:00,9:30,10:00,10:30,11:00,11:30,12:00,12:30,13:00,13:30,14:00,14:30,15:00,15:30,16:00,16:30,17:00,17:30,18:00,18:30,19:00,19:30,20:00' } });

  // Delivery Zones
  await prisma.deliveryZone.create({ data: { name: 'Centro de Tlacolula', price: 0, active: true } });
  await prisma.deliveryZone.create({ data: { name: 'Barrios cercanos (hasta 2km)', price: 20, active: true } });
  await prisma.deliveryZone.create({ data: { name: 'Zona periférica (2-5km)', price: 40, active: true } });
  await prisma.deliveryZone.create({ data: { name: 'Comunidades cercanas (5-10km)', price: 60, active: true } });

  // ============ CATEGORÍAS ============
  const catDesayunos = await prisma.category.create({
    data: { name: 'Desayunos', description: 'Antojitos matutinos oaxaqueños para empezar el día con sabor', icon: '🌅', order: 1 },
  });
  const catComidas = await prisma.category.create({
    data: { name: 'Comidas', description: 'Platillos tradicionales de la cocina oaxaqueña', icon: '🍲', order: 2 },
  });
  const catBebidas = await prisma.category.create({
    data: { name: 'Bebidas', description: 'Bebidas tradicionales y refrescantes de Oaxaca', icon: '🥤', order: 3 },
  });
  const catPostres = await prisma.category.create({
    data: { name: 'Postres', description: 'Dulces tradicionales oaxaqueños', icon: '🍮', order: 4 },
  });
  const catHamburguesas = await prisma.category.create({
    data: { name: 'Hamburguesas', description: 'Hamburguesas artesanales con ingredientes frescos y sabores únicos', icon: '🍔', order: 5 },
  });
  const catSandwich = await prisma.category.create({
    data: { name: 'Sandwich', description: 'Sandwiches preparados con pan artesanal y los mejores ingredientes', icon: '🥪', order: 6 },
  });
  const catFocaccia = await prisma.category.create({
    data: { name: 'Focaccia', description: 'Focaccias frescas rellenas de sabor con ingredientes selectos', icon: '🫓', order: 7 },
  });
  const catBaguette = await prisma.category.create({
    data: { name: 'Baguette', description: 'Baguettes con sabores oaxaqueños y pan recién horneado', icon: '🥖', order: 8 },
  });

  // ============ INGREDIENTES ============
  // Ingredientes existentes (Oaxaqueños)
  const ingPollo = await prisma.ingredient.create({ data: { name: 'Pollo deshebrado', price: 20, group: 'proteína', available: true } });
  const ingHuevo = await prisma.ingredient.create({ data: { name: 'Huevo estrellado', price: 15, group: 'proteína', available: true } });
  const ingCecina = await prisma.ingredient.create({ data: { name: 'Cecina', price: 25, group: 'proteína', available: true } });
  const ingTasajo = await prisma.ingredient.create({ data: { name: 'Tasajo', price: 25, group: 'proteína', available: true } });
  const ingQuesillo = await prisma.ingredient.create({ data: { name: 'Quesillo Oaxaqueño', price: 15, group: 'lácteo', available: true } });
  const ingQuesoFresco = await prisma.ingredient.create({ data: { name: 'Queso Fresco', price: 12, group: 'lácteo', available: true } });
  const ingCrema = await prisma.ingredient.create({ data: { name: 'Crema', price: 8, group: 'lácteo', available: true } });
  const ingFrijoles = await prisma.ingredient.create({ data: { name: 'Frijoles negros', price: 0, group: 'base', available: true } });
  const ingSalsaRoja = await prisma.ingredient.create({ data: { name: 'Salsa Roja', price: 0, group: 'salsa', available: true } });
  const ingSalsaVerde = await prisma.ingredient.create({ data: { name: 'Salsa Verde', price: 0, group: 'salsa', available: true } });
  const ingGuacamole = await prisma.ingredient.create({ data: { name: 'Guacamole', price: 15, group: 'salsa', available: true } });
  const ingCebolla = await prisma.ingredient.create({ data: { name: 'Cebolla', price: 0, group: 'verdura', available: true } });
  const ingCilantro = await prisma.ingredient.create({ data: { name: 'Cilantro', price: 0, group: 'verdura', available: true } });
  const ingChorizo = await prisma.ingredient.create({ data: { name: 'Chorizo Oaxaqueño', price: 20, group: 'proteína', available: true } });
  const ingEpazote = await prisma.ingredient.create({ data: { name: 'Epazote', price: 0, group: 'verdura', available: true } });
  const ingAguacate = await prisma.ingredient.create({ data: { name: 'Aguacate', price: 15, group: 'verdura', available: true } });
  const ingChicharron = await prisma.ingredient.create({ data: { name: 'Chicharrón', price: 20, group: 'proteína', available: true } });

  // Ingredientes nuevos (para hamburguesas, sandwiches, etc.)
  const ingLechuga = await prisma.ingredient.create({ data: { name: 'Lechuga', price: 0, group: 'verdura', available: true } });
  const ingTomate = await prisma.ingredient.create({ data: { name: 'Tomate', price: 0, group: 'verdura', available: true } });
  const ingCebollaMorada = await prisma.ingredient.create({ data: { name: 'Cebolla Morada', price: 0, group: 'verdura', available: true } });
  const ingJamon = await prisma.ingredient.create({ data: { name: 'Jamón', price: 15, group: 'proteína', available: true } });
  const ingMayonesa = await prisma.ingredient.create({ data: { name: 'Mayonesa', price: 0, group: 'salsa', available: true } });
  const ingTocino = await prisma.ingredient.create({ data: { name: 'Tocino', price: 20, group: 'proteína', available: true } });
  const ingQuesoAmarillo = await prisma.ingredient.create({ data: { name: 'Queso Americano', price: 15, group: 'lácteo', available: true } });
  const ingQuesoCheddar = await prisma.ingredient.create({ data: { name: 'Queso Cheddar', price: 15, group: 'lácteo', available: true } });
  const ingQuesoManchego = await prisma.ingredient.create({ data: { name: 'Queso Manchego', price: 18, group: 'lácteo', available: true } });
  const ingQuesoMozzarella = await prisma.ingredient.create({ data: { name: 'Queso Mozzarella', price: 15, group: 'lácteo', available: true } });
  const ingQuesoParmesano = await prisma.ingredient.create({ data: { name: 'Queso Parmesano', price: 20, group: 'lácteo', available: true } });
  const ingPina = await prisma.ingredient.create({ data: { name: 'Piña asada', price: 12, group: 'fruta', available: true } });
  const ingSalchicha = await prisma.ingredient.create({ data: { name: 'Salchicha', price: 15, group: 'proteína', available: true } });
  const ingSalami = await prisma.ingredient.create({ data: { name: 'Salami', price: 18, group: 'proteína', available: true } });
  const ingMortadela = await prisma.ingredient.create({ data: { name: 'Mortadela', price: 15, group: 'proteína', available: true } });
  const ingAceiteAjo = await prisma.ingredient.create({ data: { name: 'Aceite de Ajo y Perejil', price: 5, group: 'salsa', available: true } });
  const ingSalsaBBQ = await prisma.ingredient.create({ data: { name: 'Salsa BBQ', price: 0, group: 'salsa', available: true } });
  const ingSalsaBuffalo = await prisma.ingredient.create({ data: { name: 'Salsa Buffalo', price: 0, group: 'salsa', available: true } });
  const ingMayonesaPicante = await prisma.ingredient.create({ data: { name: 'Mayonesa Picante', price: 5, group: 'salsa', available: true } });
  const ingMayonesaChapulin = await prisma.ingredient.create({ data: { name: 'Mayonesa de Chapulín', price: 10, group: 'salsa', available: true } });
  const ingPomarola = await prisma.ingredient.create({ data: { name: 'Salsa Pomarola', price: 5, group: 'salsa', available: true } });
  const ingEnsaladaCol = await prisma.ingredient.create({ data: { name: 'Ensalada de Col y Zanahoria', price: 10, group: 'verdura', available: true } });
  const ingTortaHuevo = await prisma.ingredient.create({ data: { name: 'Torta de Huevo', price: 15, group: 'proteína', available: true } });
  const ingPepino = await prisma.ingredient.create({ data: { name: 'Pepino', price: 5, group: 'verdura', available: true } });
  const ingPolloCrispy = await prisma.ingredient.create({ data: { name: 'Pollo Crispy', price: 25, group: 'proteína', available: true } });
  const ingPolloBuffalo = await prisma.ingredient.create({ data: { name: 'Pollo Buffalo', price: 25, group: 'proteína', available: true } });

  // ============ EXTRAS ============
  const extTortillas = await prisma.extra.create({ data: { name: 'Tortillas extra (5 pcs)', price: 10, group: 'acompañamiento', available: true } });
  const extArroz = await prisma.extra.create({ data: { name: 'Arroz rojo', price: 20, group: 'acompañamiento', available: true } });
  const extFrijolesExtra = await prisma.extra.create({ data: { name: 'Frijoles extras', price: 15, group: 'acompañamiento', available: true } });
  const extAgua = await prisma.extra.create({ data: { name: 'Agua del día (1L)', price: 25, group: 'bebida', available: true } });
  const extEnsalada = await prisma.extra.create({ data: { name: 'Ensalada verde', price: 20, group: 'acompañamiento', available: true } });
  const extPanDulce = await prisma.extra.create({ data: { name: 'Pan de yema con chocolate', price: 15, group: 'postre', available: true } });
  const extPapasFritas = await prisma.extra.create({ data: { name: 'Papas fritas', price: 30, group: 'acompañamiento', available: true } });
  const extCebollaCaramelizada = await prisma.extra.create({ data: { name: 'Cebolla caramelizada', price: 15, group: 'extra', available: true } });
  const extJalapeños = await prisma.extra.create({ data: { name: 'Jalapeños', price: 10, group: 'extra', available: true } });
  const extQuesoExtra = await prisma.extra.create({ data: { name: 'Queso extra', price: 20, group: 'extra', available: true } });
  const extDobleCarne = await prisma.extra.create({ data: { name: 'Doble carne', price: 45, group: 'extra', available: true } });

  // ============ DESAYUNOS ============
  const chilaquiles = await prisma.product.create({
    data: { name: 'Chilaquiles Oaxaqueños', description: 'Totopos bañados en salsa roja o verde con crema, cebolla y quesillo. El clásico desayuno de Tlacolula.', price: 65, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop', categoryId: catDesayunos.id, featured: true, bestSeller: true, order: 1 },
  });
  const memelas = await prisma.product.create({
    data: { name: 'Memelas con Asiento', description: 'Memelas tradicionales con asiento, salsa, quesillo fresco y el topping de tu elección. Hechas a mano en comal.', price: 45, image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop', categoryId: catDesayunos.id, featured: true, specialty: true, order: 2 },
  });
  const tamalesOax = await prisma.product.create({
    data: { name: 'Tamales de Mole Negro', description: 'Tamales envueltos en hoja de plátano con mole negro de chile chilhuacle. Receta de tres generaciones.', price: 35, image: 'https://images.unsplash.com/photo-1630409351241-e90e7f5e434d?w=400&h=300&fit=crop', categoryId: catDesayunos.id, bestSeller: true, order: 3 },
  });
  const entomatadas = await prisma.product.create({
    data: { name: 'Entomatadas', description: 'Tortillas rellenas de pollo bañadas en salsa de tomate fresco con crema y queso.', price: 55, image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&h=300&fit=crop', categoryId: catDesayunos.id, order: 4 },
  });
  const huejos = await prisma.product.create({
    data: { name: 'Huevos al Comal', description: 'Huevos estrellados en comal con cecina o tasajo, frijoles, tortillas y salsa de la casa.', price: 70, image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=300&fit=crop', categoryId: catDesayunos.id, featured: true, order: 5 },
  });
  const molotes = await prisma.product.create({
    data: { name: 'Molotes de Papa con Quesillo', description: 'Molotes crujientes rellenos de papa y quesillo oaxaqueño con salsa guajillo.', price: 40, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop', categoryId: catDesayunos.id, order: 6 },
  });
  const atoleChoc = await prisma.product.create({
    data: { name: 'Atole de Chocolate', description: 'Atole tradicional de chocolate oaxaqueño con canela, preparado con leche y masa de maíz.', price: 25, image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop', categoryId: catDesayunos.id, specialty: true, vegan: true, order: 7 },
  });

  // ============ COMIDAS ============
  const moleNegro = await prisma.product.create({
    data: { name: 'Mole Negro con Pollo', description: 'El rey de los moles oaxaqueños. Mole negro de chile chilhuacle con pollo de rancho, acompañado de arroz y tortillas.', price: 95, image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400&h=300&fit=crop', categoryId: catComidas.id, featured: true, bestSeller: true, specialty: true, order: 1 },
  });
  const tlayuda = await prisma.product.create({
    data: { name: 'Tlayuda Especial', description: 'Tortilla crujiente de maíz con asiento, frijoles, quesillo, cecina y chorizo. El sabor de Oaxaca en cada bocado.', price: 85, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', categoryId: catComidas.id, featured: true, bestSeller: true, order: 2 },
  });
  const tasajoPlato = await prisma.product.create({
    data: { name: 'Tasajo a la Parrilla', description: 'Carne seca de res a la parrilla con cebolla asada, guacamole, frijoles negros y tortillas hechas a mano.', price: 110, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', categoryId: catComidas.id, featured: true, order: 3 },
  });
  const cecinaPlato = await prisma.product.create({
    data: { name: 'Cecina con Quesillo', description: 'Cecina de res curada al comal con quesillo derretido, guacamole y tortillas recién hechas.', price: 105, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop', categoryId: catComidas.id, specialty: true, order: 4 },
  });
  const enchiladasOax = await prisma.product.create({
    data: { name: 'Enchiladas de Mole Coloradito', description: 'Enchiladas rellenas de pollo bañadas en mole coloradito con crema y queso fresco.', price: 80, image: 'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400&h=300&fit=crop', categoryId: catComidas.id, order: 5 },
  });
  const caldoPollo = await prisma.product.create({
    data: { name: 'Caldo de Pollo de Rancho', description: 'Caldo sustancioso con pollo de rancho, verduras, arroz, cilantro y limón. Reconfortante y delicioso.', price: 70, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop', categoryId: catComidas.id, order: 6 },
  });
  const pozoleOax = await prisma.product.create({
    data: { name: 'Pozole Oaxaqueño', description: 'Pozole de maíz cacahuazintle con cerdo, repollo, rábano, orégano y chile de agua. Los domingos nunca fueron iguales.', price: 80, image: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=400&h=300&fit=crop', categoryId: catComidas.id, bestSeller: true, order: 7 },
  });
  const chapulines = await prisma.product.create({
    data: { name: 'Tostadas de Chapulines', description: 'Tostadas con chapulines tostados con ajo y limón, guacamole y queso fresco. Tradición prehispánica.', price: 55, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', categoryId: catComidas.id, specialty: true, order: 8 },
  });

  // ============ BEBIDAS ============
  const tejate = await prisma.product.create({
    data: { name: 'Tejate', description: 'Bebida milenaria de cacao y mamey con flores de rosita de cacao. La bebida ceremonial de los valles de Oaxaca.', price: 30, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop', categoryId: catBebidas.id, featured: true, specialty: true, vegan: true, order: 1 },
  });
  const aguaHorchata = await prisma.product.create({
    data: { name: 'Agua de Horchata', description: 'Agua fresca de arroz con canela, almendras y un toque de azúcar. Refrescante y cremosa.', price: 25, image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&h=300&fit=crop', categoryId: catBebidas.id, bestSeller: true, vegan: true, order: 2 },
  });
  const aguaJamaica = await prisma.product.create({
    data: { name: 'Agua de Jamaica', description: 'Agua fresca de flor de jamaica con un toque de azúcar. Natural y llena de antioxidantes.', price: 22, image: 'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400&h=300&fit=crop', categoryId: catBebidas.id, vegan: true, order: 3 },
  });
  const aguamiel = await prisma.product.create({
    data: { name: 'Aguamiel Natural', description: 'Jugo fresco del maguey, dulce y nutritivo. Directo del palmar de Tlacolula.', price: 28, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop', categoryId: catBebidas.id, specialty: true, vegan: true, order: 4 },
  });
  const cafeOax = await prisma.product.create({
    data: { name: 'Café de Oaxaca', description: 'Café orgánico de la Sierra Sur preparado en olla de barro con canela y piloncillo.', price: 30, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop', categoryId: catBebidas.id, featured: true, vegan: true, order: 5 },
  });
  const chocolateOax = await prisma.product.create({
    data: { name: 'Chocolate Oaxaqueño', description: 'Chocolate de mesa tradicional con agua o leche, espumado con molinillo. Puro cacao oaxaqueño.', price: 35, image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop', categoryId: catBebidas.id, specialty: true, order: 6 },
  });
  const mezcalCitrico = await prisma.product.create({
    data: { name: 'Mezcal con Cítricos', description: 'Mezcal joven espadín de Tlacolula con naranja, sal de gusano y chilito. La bebida de los dioses.', price: 60, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop', categoryId: catBebidas.id, featured: true, order: 7 },
  });

  // ============ POSTRES ============
  const nicuatole = await prisma.product.create({
    data: { name: 'Nicuatole', description: 'Dulce tradicional de maíz con piloncillo y canela. Un postre prehispánico que endulza el alma.', price: 25, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop', categoryId: catPostres.id, specialty: true, vegan: true, order: 1 },
  });
  const payLimon = await prisma.product.create({
    data: { name: 'Pay de Limón Oaxaqueño', description: 'Pay cremoso de limón con base de galleta y merengue. El limón de la Sierra Norte lo hace especial.', price: 35, image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=300&fit=crop', categoryId: catPostres.id, order: 2 },
  });
  const heladoMezcal = await prisma.product.create({
    data: { name: 'Helado de Mezcal con Sal de Gusano', description: 'Helado artesanal de mezcal espadín con un toque de sal de gusano. Fusión oaxaqueña atrevida.', price: 40, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop', categoryId: catPostres.id, featured: true, specialty: true, order: 3 },
  });

  // ============ HAMBURGUESAS ============
  const hambChapulin = await prisma.product.create({
    data: { name: 'Hamburguesa Chapulín', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón y mayonesa de chapulín. Un sabor oaxaqueño audaz.', price: 120, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, featured: true, specialty: true, order: 1 },
  });
  const hambPicante = await prisma.product.create({
    data: { name: 'Hamburguesa Picante', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón y mayonesa picante. Para los que aman el chile.', price: 105, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, order: 2 },
  });
  const hambTocino = await prisma.product.create({
    data: { name: 'Hamburguesa Tocino', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón, mayonesa y tocino dorado.', price: 135, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, bestSeller: true, order: 3 },
  });
  const hambClasica = await prisma.product.create({
    data: { name: 'Hamburguesa Clásica', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón y mayonesa. La de siempre, la que nunca falla.', price: 105, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, order: 4 },
  });
  const hambBBQ = await prisma.product.create({
    data: { name: 'Hamburguesa BBQ', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón, mayonesa y salsa BBQ ahumada.', price: 125, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, featured: true, order: 5 },
  });
  const hambAmericana = await prisma.product.create({
    data: { name: 'Hamburguesa Americana', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón, mayonesa y queso americano derretido.', price: 125, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, order: 6 },
  });
  const hambHawaiana = await prisma.product.create({
    data: { name: 'Hamburguesa Hawaiana', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón, mayonesa y piña asada al comal.', price: 135, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, order: 7 },
  });
  const hambQuesos = await prisma.product.create({
    data: { name: 'Hamburguesa de Quesos', description: 'Hamburguesa con lechuga, tomate, cebolla morada, jamón, mayonesa, queso cheddar y queso amarillo.', price: 140, image: 'https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, featured: true, order: 8 },
  });
  const hambCrispy = await prisma.product.create({
    data: { name: 'Crispy Chicken', description: 'Pollo crujiente, tocino, lechuga, mayonesa, cebolla, tomate, queso manchego y mozzarella.', price: 150, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, bestSeller: true, specialty: true, order: 9 },
  });
  const hambBuffalo = await prisma.product.create({
    data: { name: 'Pollo Buffalo', description: 'Pollo buffalo con salsa buffalo, lechuga, mayonesa, queso amarillo y tomate. Picante y jugoso.', price: 150, image: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=400&h=300&fit=crop', categoryId: catHamburguesas.id, order: 10 },
  });

  // ============ SANDWICH ============
  const sandJamon = await prisma.product.create({
    data: { name: 'Sandwich de Jamón', description: 'Jamón, queso manchego, mayonesa, aguacate, tomate, lechuga y queso mozzarella.', price: 105, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop', categoryId: catSandwich.id, order: 1 },
  });
  const sandQuesos = await prisma.product.create({
    data: { name: 'Sandwich de Quesos', description: 'Queso en salsa de tomate, mozzarella, manchego, parmesano, ajo y perejil con brotes de lechuga.', price: 105, image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&h=300&fit=crop', categoryId: catSandwich.id, featured: true, order: 2 },
  });
  const sandSalchicha = await prisma.product.create({
    data: { name: 'Sandwich de Salchicha', description: 'Salchicha, jamón, tocino con aceite de ajo, guacamole, tomate, queso manchego, mozzarella y lechuga.', price: 105, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop', categoryId: catSandwich.id, order: 3 },
  });
  const sandCarnesFrias = await prisma.product.create({
    data: { name: 'Sandwich de Carnes Frías', description: 'Salchicha, jamón, tocino con aceite de ajo, guacamole, tomate, queso manchego, mozzarella y lechuga.', price: 115, image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357b3e3?w=400&h=300&fit=crop', categoryId: catSandwich.id, bestSeller: true, order: 4 },
  });
  const sandJamonDuro = await prisma.product.create({
    data: { name: 'Sandwich Jamón Duro', description: 'Torta de huevo, aguacate, jamón, tomate, pepino, brotes de cilantro, lechuga, queso manchego y mozzarella.', price: 115, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&h=300&fit=crop', categoryId: catSandwich.id, specialty: true, order: 5 },
  });

  // ============ FOCACCIA ============
  const focaPollo = await prisma.product.create({
    data: { name: 'Focaccia de Pollo', description: 'Pollo crispy, tomate, lechuga, mayonesa BBQ, ensalada de col, zanahoria y especias, aguacate.', price: 135, image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&h=300&fit=crop', categoryId: catFocaccia.id, featured: true, bestSeller: true, order: 1 },
  });
  const focaCarnesFrias = await prisma.product.create({
    data: { name: 'Focaccia Carnes Frías', description: 'Mortadela, manchego, pomarola, jamón, lechuga, tomate, aguacate y queso manchego.', price: 125, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop', categoryId: catFocaccia.id, order: 2 },
  });
  const focaJamon = await prisma.product.create({
    data: { name: 'Focaccia de Jamón', description: 'Jamón, lechuga, mayonesa, aguacate, tomate, mozzarella y manchego.', price: 105, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop', categoryId: catFocaccia.id, order: 3 },
  });

  // ============ BAGUETTE ============
  const bagTasajo = await prisma.product.create({
    data: { name: 'Baguette de Tasajo', description: 'Con tasajo empanizado, aceite de ajo y perejil, guacamole, tomate, lechuga y queso manchego.', price: 115, image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&h=300&fit=crop', categoryId: catBaguette.id, featured: true, specialty: true, order: 1 },
  });
  const bagChilaquiles = await prisma.product.create({
    data: { name: 'Baguette de Chilaquiles', description: 'Acompañada de crema, queso fresco, cebolla morada, brotes de cilantro, aguacate y queso manchego.', price: 105, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop', categoryId: catBaguette.id, bestSeller: true, order: 2 },
  });
  const bagPollo = await prisma.product.create({
    data: { name: 'Baguette de Pollo', description: 'Pollo, lechuga, tomate, queso manchego y guacamole fresco.', price: 110, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop', categoryId: catBaguette.id, order: 3 },
  });
  const bagChorizo = await prisma.product.create({
    data: { name: 'Baguette de Chorizo', description: 'Chorizo, aceite de ajo y perejil, tomate, guacamole y queso manchego.', price: 110, image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357b3e3?w=400&h=300&fit=crop', categoryId: catBaguette.id, order: 4 },
  });
  const bagCarnesFrias = await prisma.product.create({
    data: { name: 'Baguette de Carnes Frías', description: 'Salami, jamón, tocino con aceite de ajo, guacamole, tomate, lechuga y queso manchego.', price: 120, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&h=300&fit=crop', categoryId: catBaguette.id, order: 5 },
  });
  const bagHawaiano = await prisma.product.create({
    data: { name: 'Baguette Hawaiano', description: 'Salsa de tomate, piña asada, jamón, lechuga y queso manchego. Dulce y jugoso.', price: 115, image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&h=300&fit=crop', categoryId: catBaguette.id, order: 6 },
  });

  // ============ INGREDIENTS ASSIGNMENTS ============
  const allProductIngredients = [
    // Chilaquiles
    { productId: chilaquiles.id, ingredientId: ingSalsaRoja.id, isDefault: true, canRemove: true },
    { productId: chilaquiles.id, ingredientId: ingSalsaVerde.id, isDefault: false, canRemove: false },
    { productId: chilaquiles.id, ingredientId: ingCrema.id, isDefault: true, canRemove: true },
    { productId: chilaquiles.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    { productId: chilaquiles.id, ingredientId: ingQuesillo.id, isDefault: true, canRemove: true },
    { productId: chilaquiles.id, ingredientId: ingPollo.id, isDefault: false, canRemove: false },
    { productId: chilaquiles.id, ingredientId: ingHuevo.id, isDefault: false, canRemove: false },
    { productId: chilaquiles.id, ingredientId: ingCecina.id, isDefault: false, canRemove: false },
    // Memelas
    { productId: memelas.id, ingredientId: ingSalsaRoja.id, isDefault: true, canRemove: true },
    { productId: memelas.id, ingredientId: ingQuesillo.id, isDefault: true, canRemove: true },
    { productId: memelas.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    { productId: memelas.id, ingredientId: ingPollo.id, isDefault: false, canRemove: false },
    { productId: memelas.id, ingredientId: ingCecina.id, isDefault: false, canRemove: false },
    { productId: memelas.id, ingredientId: ingChorizo.id, isDefault: false, canRemove: false },
    // Tamales
    { productId: tamalesOax.id, ingredientId: ingSalsaRoja.id, isDefault: false, canRemove: false },
    { productId: tamalesOax.id, ingredientId: ingCrema.id, isDefault: false, canRemove: false },
    // Entomatadas
    { productId: entomatadas.id, ingredientId: ingPollo.id, isDefault: true, canRemove: true },
    { productId: entomatadas.id, ingredientId: ingCrema.id, isDefault: true, canRemove: true },
    { productId: entomatadas.id, ingredientId: ingQuesoFresco.id, isDefault: true, canRemove: true },
    { productId: entomatadas.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    // Huevos al Comal
    { productId: huejos.id, ingredientId: ingHuevo.id, isDefault: true, canRemove: false },
    { productId: huejos.id, ingredientId: ingFrijoles.id, isDefault: true, canRemove: true },
    { productId: huejos.id, ingredientId: ingCecina.id, isDefault: false, canRemove: false },
    { productId: huejos.id, ingredientId: ingTasajo.id, isDefault: false, canRemove: false },
    { productId: huejos.id, ingredientId: ingChorizo.id, isDefault: false, canRemove: false },
    // Mole Negro
    { productId: moleNegro.id, ingredientId: ingPollo.id, isDefault: true, canRemove: false },
    { productId: moleNegro.id, ingredientId: ingSalsaRoja.id, isDefault: true, canRemove: false },
    { productId: moleNegro.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    { productId: moleNegro.id, ingredientId: ingQuesillo.id, isDefault: false, canRemove: false },
    // Tlayuda
    { productId: tlayuda.id, ingredientId: ingFrijoles.id, isDefault: true, canRemove: false },
    { productId: tlayuda.id, ingredientId: ingQuesillo.id, isDefault: true, canRemove: true },
    { productId: tlayuda.id, ingredientId: ingCecina.id, isDefault: true, canRemove: true },
    { productId: tlayuda.id, ingredientId: ingChorizo.id, isDefault: false, canRemove: false },
    { productId: tlayuda.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    { productId: tlayuda.id, ingredientId: ingAguacate.id, isDefault: false, canRemove: false },
    // Tasajo
    { productId: tasajoPlato.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: tasajoPlato.id, ingredientId: ingFrijoles.id, isDefault: true, canRemove: true },
    { productId: tasajoPlato.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },
    // Cecina
    { productId: cecinaPlato.id, ingredientId: ingQuesillo.id, isDefault: true, canRemove: true },
    { productId: cecinaPlato.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: cecinaPlato.id, ingredientId: ingFrijoles.id, isDefault: true, canRemove: true },
    // Chapulines
    { productId: chapulines.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: chapulines.id, ingredientId: ingQuesoFresco.id, isDefault: true, canRemove: true },
    { productId: chapulines.id, ingredientId: ingCebolla.id, isDefault: true, canRemove: true },

    // ---- HAMBURGUESAS ----
    // Chapulín
    { productId: hambChapulin.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambChapulin.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambChapulin.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambChapulin.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambChapulin.id, ingredientId: ingMayonesaChapulin.id, isDefault: true, canRemove: true },
    // Picante
    { productId: hambPicante.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambPicante.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambPicante.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambPicante.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambPicante.id, ingredientId: ingMayonesaPicante.id, isDefault: true, canRemove: true },
    // Tocino
    { productId: hambTocino.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambTocino.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambTocino.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambTocino.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambTocino.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambTocino.id, ingredientId: ingTocino.id, isDefault: true, canRemove: true },
    // Clásica
    { productId: hambClasica.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambClasica.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambClasica.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambClasica.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambClasica.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    // BBQ
    { productId: hambBBQ.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambBBQ.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambBBQ.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambBBQ.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambBBQ.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambBBQ.id, ingredientId: ingSalsaBBQ.id, isDefault: true, canRemove: true },
    // Americana
    { productId: hambAmericana.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambAmericana.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambAmericana.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambAmericana.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambAmericana.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambAmericana.id, ingredientId: ingQuesoAmarillo.id, isDefault: true, canRemove: true },
    // Hawaiana
    { productId: hambHawaiana.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambHawaiana.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambHawaiana.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambHawaiana.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambHawaiana.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambHawaiana.id, ingredientId: ingPina.id, isDefault: true, canRemove: true },
    // Quesos
    { productId: hambQuesos.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingQuesoCheddar.id, isDefault: true, canRemove: true },
    { productId: hambQuesos.id, ingredientId: ingQuesoAmarillo.id, isDefault: true, canRemove: true },
    // Crispy Chicken
    { productId: hambCrispy.id, ingredientId: ingPolloCrispy.id, isDefault: true, canRemove: false },
    { productId: hambCrispy.id, ingredientId: ingTocino.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: hambCrispy.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    // Pollo Buffalo
    { productId: hambBuffalo.id, ingredientId: ingPolloBuffalo.id, isDefault: true, canRemove: false },
    { productId: hambBuffalo.id, ingredientId: ingSalsaBuffalo.id, isDefault: true, canRemove: true },
    { productId: hambBuffalo.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: hambBuffalo.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: hambBuffalo.id, ingredientId: ingQuesoAmarillo.id, isDefault: true, canRemove: true },
    { productId: hambBuffalo.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },

    // ---- SANDWICH ----
    // De Jamón
    { productId: sandJamon.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: sandJamon.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    // De Quesos
    { productId: sandQuesos.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    { productId: sandQuesos.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: sandQuesos.id, ingredientId: ingQuesoParmesano.id, isDefault: true, canRemove: true },
    { productId: sandQuesos.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    // De Salchicha
    { productId: sandSalchicha.id, ingredientId: ingSalchicha.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingTocino.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingAceiteAjo.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    { productId: sandSalchicha.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    // De Carnes Frías
    { productId: sandCarnesFrias.id, ingredientId: ingSalchicha.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingTocino.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingAceiteAjo.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    { productId: sandCarnesFrias.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    // Jamón Duro
    { productId: sandJamonDuro.id, ingredientId: ingTortaHuevo.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingPepino.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingCilantro.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: sandJamonDuro.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },

    // ---- FOCACCIA ----
    // De Pollo
    { productId: focaPollo.id, ingredientId: ingPolloCrispy.id, isDefault: true, canRemove: true },
    { productId: focaPollo.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: focaPollo.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: focaPollo.id, ingredientId: ingSalsaBBQ.id, isDefault: true, canRemove: true },
    { productId: focaPollo.id, ingredientId: ingEnsaladaCol.id, isDefault: true, canRemove: true },
    { productId: focaPollo.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    // Carnes Frías
    { productId: focaCarnesFrias.id, ingredientId: ingMortadela.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingPomarola.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: focaCarnesFrias.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    // Jamón
    { productId: focaJamon.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingMayonesa.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingQuesoMozzarella.id, isDefault: true, canRemove: true },
    { productId: focaJamon.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },

    // ---- BAGUETTE ----
    // De Tasajo
    { productId: bagTasajo.id, ingredientId: ingTasajo.id, isDefault: true, canRemove: false },
    { productId: bagTasajo.id, ingredientId: ingAceiteAjo.id, isDefault: true, canRemove: true },
    { productId: bagTasajo.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: bagTasajo.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: bagTasajo.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: bagTasajo.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    // De Chilaquiles
    { productId: bagChilaquiles.id, ingredientId: ingCrema.id, isDefault: true, canRemove: true },
    { productId: bagChilaquiles.id, ingredientId: ingQuesoFresco.id, isDefault: true, canRemove: true },
    { productId: bagChilaquiles.id, ingredientId: ingCebollaMorada.id, isDefault: true, canRemove: true },
    { productId: bagChilaquiles.id, ingredientId: ingCilantro.id, isDefault: true, canRemove: true },
    { productId: bagChilaquiles.id, ingredientId: ingAguacate.id, isDefault: true, canRemove: true },
    { productId: bagChilaquiles.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    // De Pollo
    { productId: bagPollo.id, ingredientId: ingPollo.id, isDefault: true, canRemove: true },
    { productId: bagPollo.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: bagPollo.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: bagPollo.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    { productId: bagPollo.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    // De Chorizo
    { productId: bagChorizo.id, ingredientId: ingChorizo.id, isDefault: true, canRemove: true },
    { productId: bagChorizo.id, ingredientId: ingAceiteAjo.id, isDefault: true, canRemove: true },
    { productId: bagChorizo.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: bagChorizo.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: bagChorizo.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    // De Carnes Frías
    { productId: bagCarnesFrias.id, ingredientId: ingSalami.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingTocino.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingAceiteAjo.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingGuacamole.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingTomate.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: bagCarnesFrias.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
    // Hawaiano
    { productId: bagHawaiano.id, ingredientId: ingSalsaRoja.id, isDefault: true, canRemove: true },
    { productId: bagHawaiano.id, ingredientId: ingPina.id, isDefault: true, canRemove: true },
    { productId: bagHawaiano.id, ingredientId: ingJamon.id, isDefault: true, canRemove: true },
    { productId: bagHawaiano.id, ingredientId: ingLechuga.id, isDefault: true, canRemove: true },
    { productId: bagHawaiano.id, ingredientId: ingQuesoManchego.id, isDefault: true, canRemove: true },
  ];

  for (const pi of allProductIngredients) {
    try {
      await prisma.productIngredient.create({ data: pi });
    } catch { /* skip duplicates */ }
  }

  // ============ EXTRAS ASSIGNMENTS ============
  const allProductExtras = [
    // Desayunos
    { productId: chilaquiles.id, extraId: extFrijolesExtra.id },
    { productId: chilaquiles.id, extraId: extAgua.id },
    { productId: chilaquiles.id, extraId: extPanDulce.id },
    { productId: memelas.id, extraId: extAgua.id },
    { productId: memelas.id, extraId: extPanDulce.id },
    { productId: huejos.id, extraId: extFrijolesExtra.id },
    { productId: huejos.id, extraId: extAgua.id },
    // Comidas
    { productId: moleNegro.id, extraId: extArroz.id },
    { productId: moleNegro.id, extraId: extTortillas.id },
    { productId: moleNegro.id, extraId: extAgua.id },
    { productId: tlayuda.id, extraId: extAgua.id },
    { productId: tlayuda.id, extraId: extEnsalada.id },
    { productId: tasajoPlato.id, extraId: extArroz.id },
    { productId: tasajoPlato.id, extraId: extEnsalada.id },
    { productId: tasajoPlato.id, extraId: extAgua.id },
    { productId: cecinaPlato.id, extraId: extArroz.id },
    { productId: cecinaPlato.id, extraId: extEnsalada.id },
    { productId: pozoleOax.id, extraId: extTortillas.id },
    { productId: pozoleOax.id, extraId: extAgua.id },
    { productId: caldoPollo.id, extraId: extArroz.id },
    { productId: caldoPollo.id, extraId: extTortillas.id },
    { productId: enchiladasOax.id, extraId: extAgua.id },
    { productId: enchiladasOax.id, extraId: extEnsalada.id },
    // Hamburguesas
    { productId: hambChapulin.id, extraId: extPapasFritas.id },
    { productId: hambChapulin.id, extraId: extAgua.id },
    { productId: hambPicante.id, extraId: extPapasFritas.id },
    { productId: hambPicante.id, extraId: extAgua.id },
    { productId: hambTocino.id, extraId: extPapasFritas.id },
    { productId: hambTocino.id, extraId: extAgua.id },
    { productId: hambClasica.id, extraId: extPapasFritas.id },
    { productId: hambClasica.id, extraId: extAgua.id },
    { productId: hambBBQ.id, extraId: extPapasFritas.id },
    { productId: hambBBQ.id, extraId: extAgua.id },
    { productId: hambAmericana.id, extraId: extPapasFritas.id },
    { productId: hambAmericana.id, extraId: extAgua.id },
    { productId: hambHawaiana.id, extraId: extPapasFritas.id },
    { productId: hambHawaiana.id, extraId: extAgua.id },
    { productId: hambQuesos.id, extraId: extPapasFritas.id },
    { productId: hambQuesos.id, extraId: extAgua.id },
    { productId: hambCrispy.id, extraId: extPapasFritas.id },
    { productId: hambCrispy.id, extraId: extAgua.id },
    { productId: hambBuffalo.id, extraId: extPapasFritas.id },
    { productId: hambBuffalo.id, extraId: extAgua.id },
    // Sandwich
    { productId: sandJamon.id, extraId: extPapasFritas.id },
    { productId: sandJamon.id, extraId: extAgua.id },
    { productId: sandQuesos.id, extraId: extPapasFritas.id },
    { productId: sandQuesos.id, extraId: extAgua.id },
    { productId: sandSalchicha.id, extraId: extPapasFritas.id },
    { productId: sandSalchicha.id, extraId: extAgua.id },
    { productId: sandCarnesFrias.id, extraId: extPapasFritas.id },
    { productId: sandCarnesFrias.id, extraId: extAgua.id },
    { productId: sandJamonDuro.id, extraId: extPapasFritas.id },
    { productId: sandJamonDuro.id, extraId: extAgua.id },
    // Focaccia
    { productId: focaPollo.id, extraId: extPapasFritas.id },
    { productId: focaPollo.id, extraId: extAgua.id },
    { productId: focaCarnesFrias.id, extraId: extPapasFritas.id },
    { productId: focaCarnesFrias.id, extraId: extAgua.id },
    { productId: focaJamon.id, extraId: extPapasFritas.id },
    { productId: focaJamon.id, extraId: extAgua.id },
    // Baguette
    { productId: bagTasajo.id, extraId: extPapasFritas.id },
    { productId: bagTasajo.id, extraId: extAgua.id },
    { productId: bagChilaquiles.id, extraId: extPapasFritas.id },
    { productId: bagChilaquiles.id, extraId: extAgua.id },
    { productId: bagPollo.id, extraId: extPapasFritas.id },
    { productId: bagPollo.id, extraId: extAgua.id },
    { productId: bagChorizo.id, extraId: extPapasFritas.id },
    { productId: bagChorizo.id, extraId: extAgua.id },
    { productId: bagCarnesFrias.id, extraId: extPapasFritas.id },
    { productId: bagCarnesFrias.id, extraId: extAgua.id },
    { productId: bagHawaiano.id, extraId: extPapasFritas.id },
    { productId: bagHawaiano.id, extraId: extAgua.id },
  ];

  for (const pe of allProductExtras) {
    try {
      await prisma.productExtra.create({ data: pe });
    } catch { /* skip duplicates */ }
  }

  console.log('✅ Seed data for Flor de Poleo created successfully!');
  console.log('📋 Categorías: Desayunos, Comidas, Bebidas, Postres, Hamburguesas, Sandwich, Focaccia, Baguette');
  console.log('🍔 Hamburguesas: 10 productos');
  console.log('🥪 Sandwich: 5 productos');
  console.log('🫓 Focaccia: 3 productos');
  console.log('🥖 Baguette: 6 productos');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
