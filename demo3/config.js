/* Seller settings. This is the file you edit to make the page yours.
   Any text can be written once ('Essential') or in both page languages
   ({ en: 'Essential', es: 'Esencial' }). */
window.STORE_CONFIG = {
  // Your shop name, shown in the header, the footer and the browser tab.
  brand: 'Aurevyx Flamenco',

  // Where orders are sent. Fill in at least one.
  //   orderEmail: the address that receives order requests.
  //   whatsapp:   your number with country code, digits only, e.g. '15551234567'.
  // While both are empty, buyers can only copy their order as text.
  orderEmail: 'aurevyxx@gmail.com',
  whatsapp: '34605406748',
  paypalMe: 'https://paypal.me/AurevyxFlamenco',
  youtube: 'https://www.youtube.com/@aurevyxflamenco',

  currency: '€',

  // Language the page opens in by default.
  defaultLanguage: 'es',

  // Song packages. `featured: true` highlights one card.
  packages: [
    {
      id: 'essential', price: 9.99,
      name: { en: 'Essential Pack', es: 'Pack Esencial' },
      tagline: { en: 'Ideal to send an unforgettable dedication on WhatsApp.', es: 'Ideal para enviar una dedicatoria inolvidable por WhatsApp.' },
      items: [
        { en: '100% custom lyrics with names and memories', es: 'Letra 100% personalizada con nombres y recuerdos' },
        { en: 'Full high-quality MP3 song', es: 'Canción completa en audio MP3 alta calidad' },
        { en: '2 different versions to pick your favorite', es: '2 versiones distintas para que elijas tu favorita' },
        { en: 'Any style (Flamenco, Pop, Urban, Bachata, Duet…)', es: 'Cualquier estilo (Flamenco, Pop, Urbano, Bachata, Dúo…)' },
        { en: 'Delivery in 24–48 hours', es: 'Entrega en 24–48 horas' },
        { en: '1 round of changes', es: '1 ronda de cambios' },
      ],
    },
    {
      id: 'signature', price: 29, featured: true,
      name: { en: 'Emotion + Video Pack', es: 'Pack Emoción + Vídeo' },
      tagline: { en: 'The star gift: song + vertical video ready for WhatsApp and social media.', es: 'El regalo estrella: canción + vídeo vertical listo para móvil, WhatsApp y redes.' },
      items: [
        { en: 'Everything in Essential Pack', es: 'Todo lo incluido en el Pack Esencial' },
        { en: 'Full 9:16 vertical video with custom artwork (cinematic or avatar)', es: 'Vídeo vertical 9:16 completo con imagen artística (realista o avatar)' },
        { en: 'Title with their name and golden beat bars', es: 'Título con su nombre y barritas doradas al ritmo' },
        { en: 'Lyrics review before producing the final audio', es: 'Revisión de la letra antes de producir el audio' },
        { en: 'Printable QR card', es: 'Tarjeta QR para imprimir' },
        { en: 'Delivery in 24–48 hours ready to share', es: 'Entrega en 24–48 horas lista para compartir' },
      ],
      includes: ['qr'],
    },
    {
      id: 'deluxe', price: 45,
      name: { en: 'VIP Movie Pack', es: 'Pack VIP Película' },
      tagline: { en: 'For weddings, milestone anniversaries or playing on TV.', es: 'Para bodas, aniversarios grandes o proyectar en televisión.' },
      items: [
        { en: 'Everything in Emotion + Video Pack', es: 'Todo lo incluido en el Pack Emoción + Vídeo' },
        { en: '16:9 widescreen video with 3 cinematic scenes', es: 'Vídeo panorámico 16:9 con 3 escenas cinematográficas' },
        { en: 'Extra 9:16 vertical video for mobile & WhatsApp', es: 'Vídeo vertical 9:16 adicional para móvil y WhatsApp' },
        { en: 'Official HD cover ready to print or frame', es: 'Carátula oficial en HD para imprimir o enmarcar' },
        { en: 'Studio-quality WAV file', es: 'Archivo WAV con calidad de estudio' },
        { en: 'Priority delivery in 24 hours', es: 'Entrega prioritaria en 24 horas' },
      ],
      includes: ['qr', 'slideshow', 'wav'],
    },
  ],

  // Bigger projects, shown as wide cards under the packages. `from: true` shows "from $249".
  specials: [
    {
      id: 'tribute', price: 149,
      name: { en: 'Family & peña tribute', es: 'Homenaje familiar o de peña' },
      text: {
        en: 'For weddings, retirements, peñas, reunions and memorials. Three to five custom songs, or one song built from everyone’s memories, in a private collection you can download as an album. Each extra contributor is +10€.',
        es: 'Para bodas, jubilaciones, peñas, reuniones y homenajes. De tres a cinco canciones a medida, o una sola hecha con los recuerdos de todos, en una colección privada que puedes descargar como álbum. Cada participante adicional: +10€.',
      },
    },
    {
      id: 'jingle', price: 249, from: true,
      name: { en: 'Business jingle', es: 'Jingle para negocios' },
      text: {
        en: 'For shops, venues, academies, podcasts and brands. A 15 to 30 second hook in the style you choose, in three cuts (WAV and MP3), with a written license for commercial use.',
        es: 'Para comercios, locales, academias, podcasts y marcas. Una sintonía de 15 a 30 segundos en el estilo que elijas, en tres cortes (WAV y MP3), con licencia escrita para uso comercial.',
      },
    },
  ],

  // Extras a buyer can add in the order form. `id` links to `includes` above.
  addons: [
    { id: 'qr', price: 7, name: { en: 'Printable QR card', es: 'Tarjeta QR para imprimir' } },
    { id: 'slideshow', price: 19, name: { en: 'Photo slideshow video', es: 'Vídeo con tus fotos' } },
    { id: 'version', price: 7, name: { en: 'Extra song version', es: 'Versión adicional de la canción' } },
    { id: 'verse', price: 7, name: { en: 'Extra verse', es: 'Estrofa o copla adicional' } },
    { id: 'instrumental', price: 15, name: { en: 'Instrumental version', es: 'Versión instrumental' } },
    { id: 'wav', price: 9, name: { en: 'Studio-quality WAV file', es: 'Archivo WAV con calidad de estudio' } },
    { id: 'artwork', price: 9, name: { en: 'Printable lyric artwork', es: 'Lámina con la letra para imprimir' } },
  ],

  // Reviews from your own buyers. Leave the list empty until you have real ones:
  // the Reviews section and its menu link stay hidden while it is empty.
  //   { name: 'First name L.', about: { en: 'Birthday song for Mom', es: 'Canción de cumpleaños para mamá' },
  //     text: { en: 'What they told you.', es: 'Lo que te dijeron.' } },
  reviews: [],
};
