export const business = {
  name: "Juanito's Pizza",
  phoneDisplay: '+52 33 4040 6696',
  phoneLink: '+523340406696',
  whatsapp: 'https://wa.me/523340406696',
  whatsappMessage: '¡Hola! 👋 Quiero realizar un pedido en Juanito\'s Pizza. ¿Me pueden compartir el menú?',
  address: 'Av. Paseo del Chivatillo 832, Villas Terranova, fraccionamiento, 45650 Lomas del Sur, Jalisco, México',
  coordinates: { latitude: 20.4965782, longitude: -103.4096301 },
  timezone: 'America/Mexico_City',
  social: {
    facebook: 'https://www.facebook.com/juanitospizzatlajomulco',
    instagram: 'https://www.instagram.com/pizzasjuanitos/',
  },
  hours: [
    { day: 'Lunes', open: '14:30', close: '22:30' },
    { day: 'Martes', open: null, close: null },
    { day: 'Miércoles', open: '14:30', close: '22:30' },
    { day: 'Jueves', open: '14:30', close: '22:30' },
    { day: 'Viernes', open: '14:30', close: '23:00' },
    { day: 'Sábado', open: '14:30', close: '23:00' },
    { day: 'Domingo', open: '14:30', close: '23:00' },
  ],
  menuCategories: [
    {
      id: 'category-1',
      name: 'Categoría editable 1',
      products: [{ id: 'menu-1', name: 'Nombre editable del producto', description: 'Descripción editable del producto', price: 'Precio editable' }],
    },
    {
      id: 'category-2',
      name: 'Categoría editable 2',
      products: [{ id: 'menu-2', name: 'Nombre editable del producto', description: 'Descripción editable del producto', price: 'Precio editable' }],
    },
    {
      id: 'category-3',
      name: 'Categoría editable 3',
      products: [{ id: 'menu-3', name: 'Nombre editable del producto', description: 'Descripción editable del producto', price: 'Precio editable' }],
    },
  ],
};

export const whatsappOrderLink = (message = business.whatsappMessage) =>
  `${business.whatsapp}?text=${encodeURIComponent(message)}`;
