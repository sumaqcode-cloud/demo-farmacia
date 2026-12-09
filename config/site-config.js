/**
 * Configuración del sitio - 09 Farmacia Template
 * Edita este archivo para adaptar la plantilla a tu negocio.
 * No necesitas tocar el HTML ni el CSS.
 */
window.siteConfig = {
    businessName: 'FARMACIA SALUD TOTAL',
    tagline: 'Tu bienestar, nuestro compromiso.',

    /* --- Contacto --- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'contacto@saludtotal.pe',
    address: 'Av. Metropolitana 120, Arequipa',
    city: 'Arequipa, Perú',

    /* --- Mapa (embed de Google Maps) --- */
    mapEmbedUrl: 'https://maps.google.com/maps?q=Av.%20Metropolitana%20120%2C%20Arequipa%2C%20Per%C3%BA&t=&z=15&ie=UTF8&iwloc=&output=embed',

    /* --- Horarios --- */
    schedule: [
        ['Lun - Sáb', '7 a.m. - 11 p.m.'],
        ['Domingos', '8 a.m. - 10 p.m.']
    ],

    scheduleSummary: 'Lun - Dom: 7 a.m. - 11 p.m.',

    /* --- Dirección técnica (reemplaza con tus datos reales) --- */
    pharmacistName: 'Q.F. Ana Torres',
    pharmacistLicense: 'CQFP 12345',

    /* --- Redes sociales (deja vacío '' para ocultar) --- */
    social: {
        facebook: 'https://facebook.com/farmaciasaludtotal',
        instagram: 'https://instagram.com/farmaciasaludtotal',
        tiktok: ''
    },

    /* --- Textos --- */
    aboutText: 'En Farmacia Salud Total nos dedicamos a cuidar tu bienestar con productos de calidad, medicinas esenciales y atención farmacéutica personalizada. Tu salud es nuestra prioridad diaria.',

    footerText: 'Medicinas de calidad y atención confiable para toda la familia.',

    /* --- Categorías (las imágenes viven en assets/images/categories/) --- */
    categories: [
        { id: 'medicamentos', name: 'Medicamentos', image: 'assets/images/categories/medicamentos.jpg' },
        { id: 'cuidado', name: 'Cuidado Personal', image: 'assets/images/categories/cuidado.jpg' },
        { id: 'bebe', name: 'Maternidad y Bebé', image: 'assets/images/categories/bebe.jpg' },
        { id: 'vitaminas', name: 'Vitaminas y Nutrición', image: 'assets/images/categories/vitaminas.jpg' }
    ],

    /* --- Catálogo (cambia precios e imágenes por los de tu negocio) --- */
    products: [
        {
            name: 'Paracetamol 500 mg',
            category: 'medicamentos',
            description: 'Alivio rápido para malestares generales. Caja x 100 tabletas.',
            price: '15.00',
            image: 'assets/images/products/paracetamol.jpg',
            featured: true
        },
        {
            name: 'Multivitamínico Senior',
            category: 'vitaminas',
            description: 'Suplemento completo para la energía diaria. Frasco x 60 cápsulas.',
            price: '45.00',
            image: 'assets/images/products/vitaminas.jpg',
            featured: true
        },
        {
            name: 'Pañales Premium Etapa 3',
            category: 'bebe',
            description: 'Protección superior hasta por 12 horas. Paquete x 30 unidades.',
            price: '38.00',
            image: 'assets/images/products/panales.jpg',
            featured: true
        },
        {
            name: 'Alcohol en Gel 500 ml',
            category: 'cuidado',
            description: 'Desinfectante de manos con Aloe Vera. Rinde hasta 250 aplicaciones.',
            price: '12.00',
            image: 'assets/images/products/alcohol.jpg',
            featured: false
        },
        {
            name: 'Protector Solar FPS 50+',
            category: 'cuidado',
            description: 'Protección avanzada para rostro y cuerpo. Resistente al agua.',
            price: '55.00',
            image: 'assets/images/products/bloqueador.jpg',
            featured: false
        },
        {
            name: 'Omega 3',
            category: 'vitaminas',
            description: 'Salud cardiovascular y cerebral. Frasco x 60 softgels.',
            price: '40.00',
            image: 'assets/images/products/omega3.jpg',
            featured: false
        }
    ],

    /* --- Promociones (deja el array vacío para ocultar la sección) --- */
    promotions: [
        {
            title: 'Oferta en vitaminas',
            description: 'Lleva 2 frascos por el precio de 1.5 en toda la línea de vitaminas y nutrición.',
            image: 'assets/images/gallery/promo-vitaminas.jpg',
            tag: 'Promoción de salud',
            validUntil: 'Stock limitado · válido hasta agotar stock'
        }
    ],

    /* --- Mensajes de WhatsApp --- */
    messages: {
        general: 'Hola, deseo consultar por un producto de Farmacia Salud Total.',
        order: 'Hola, deseo realizar un pedido a domicilio.',
        product: 'Hola, deseo consultar por el medicamento: '
    }
};
