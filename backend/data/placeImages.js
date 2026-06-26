/**
 * Unique cover images per Maharashtra destination.
 * All URLs use Unsplash with w=600&h=400&fit=crop for consistent card sizing.
 */
const PLACE_IMAGE_BASE = 'https://images.unsplash.com';

const placeImageMap = {
  'Alibaug': `${PLACE_IMAGE_BASE}/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop`,
  'Matheran': `${PLACE_IMAGE_BASE}/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop`,
  'Lonavala': `${PLACE_IMAGE_BASE}/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop`,
  'Mahabaleshwar': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/ab/40/f8/very-beautiful-hill-station.jpg?w=1200&h=-1&s=1',
  'Ajanta Caves': `${PLACE_IMAGE_BASE}/photo-1587135941948-670b381f08ce?w=600&h=400&fit=crop`,
  'Tarkarli Beach': `${PLACE_IMAGE_BASE}/photo-1544551763-77efkb43b928?w=600&h=400&fit=crop`,
  'Panchgani': 'https://s7ap1.scene7.com/is/image/incredibleindia/pratapgarh-fort-mahabaleshwar-maharashtra-1-attr-nearby?qlt=82&ts=1726668880856',
  'Ellora Caves': `${PLACE_IMAGE_BASE}/photo-1609137144815-05341d41a2a9?w=600&h=400&fit=crop`,
  'Mumbai': `${PLACE_IMAGE_BASE}/photo-1566554278133-06278bdb6e9d?w=600&h=400&fit=crop`,
  'Nashik': 'https://s7ap1.scene7.com/is/image/incredibleindia/1-mangi-tungi-hills-nashik-maharashtra-attr-nearby?qlt=82&ts=1726675287757',
  'Ganpatipule': `${PLACE_IMAGE_BASE}/photo-1583394232454-689eab640cb3?w=600&h=400&fit=crop`,
  'Kaas Plateau': `${PLACE_IMAGE_BASE}/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop`,
  'Kolad': `${PLACE_IMAGE_BASE}/photo-1551632811-561732d1e306?w=600&h=400&fit=crop`,
  'Shirdi': `${PLACE_IMAGE_BASE}/photo-1547996160-81dfd9c9a0c9?w=600&h=400&fit=crop`,
  'Bhimashankar': `${PLACE_IMAGE_BASE}/photo-1448375240586-882707db888b?w=600&h=400&fit=crop`,
  'Chikhaldara': 'https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2026/05/21122401/Chikhaldara-FI-1600x900.jpg',
  'Murud-Janjira': 'https://miro.medium.com/v2/resize:fit:1280/format:webp/0*6GMBIjlqUaoCffjA.jpg',
  'Kashid Beach': `${PLACE_IMAGE_BASE}/photo-1506953823976-52e1fdc0149a?w=600&h=400&fit=crop`,
  'Pawna Lake Camping': `${PLACE_IMAGE_BASE}/photo-1508873696983-2dfd5898f08b?w=600&h=400&fit=crop`,
  'Della Adventure Park': `${PLACE_IMAGE_BASE}/photo-1558642452-9d2a7deb7f62?w=600&h=400&fit=crop`,
  'Bhandardara': `${PLACE_IMAGE_BASE}/photo-1473496169904-658ba7c44d8a?w=600&h=400&fit=crop`,
  'Tamhini Ghat': `${PLACE_IMAGE_BASE}/photo-1509316785289-52f9749f3be0?w=600&h=400&fit=crop`,
  'Raigad Fort': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbQCngvurPBc8xUjMdTnUhRc_7kLRtFz48663GhW3oTFczwCgUBev26dg&s=10',
  'Sinhagad Fort': `${PLACE_IMAGE_BASE}/photo-1596484552834-725a4f6f2bbb?w=600&h=400&fit=crop`,
  'Kolad River Rafting': `${PLACE_IMAGE_BASE}/photo-1682687220742-aba13b6e50ba?w=600&h=400&fit=crop`,
  'Bhimashankar Temple': `${PLACE_IMAGE_BASE}/photo-1605647540924-852290f6b0ae?w=600&h=400&fit=crop`,
  'Koyna Wildlife Sanctuary': `${PLACE_IMAGE_BASE}/photo-1439068793947-89a7032710f9?w=600&h=400&fit=crop`,
  'Harihareshwar': `${PLACE_IMAGE_BASE}/photo-1499793983690-e29da59efbd7?w=600&h=400&fit=crop`,
  'Pune City': `${PLACE_IMAGE_BASE}/photo-1596176530529-78163a4f7af2?w=600&h=400&fit=crop`
};

function getPlaceImage(placeName, fallbackCategory = 'nature') {
  if (placeImageMap[placeName]) return placeImageMap[placeName];

  const fallbacks = {
    beach: `${PLACE_IMAGE_BASE}/photo-1519046904214-76b122d55dfb?w=600&h=400&fit=crop`,
    fort: `${PLACE_IMAGE_BASE}/photo-1596393479058-3957296a27a8?w=600&h=400&fit=crop`,
    temple: `${PLACE_IMAGE_BASE}/photo-1582555172866-f73e12b42b41?w=600&h=400&fit=crop`,
    adventure: `${PLACE_IMAGE_BASE}/photo-1558642452-9d2a7deb7f62?w=600&h=400&fit=crop`,
    city: `${PLACE_IMAGE_BASE}/photo-1570168007201-d0b0a9a2ee42?w=600&h=400&fit=crop`,
    nature: `${PLACE_IMAGE_BASE}/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop`
  };

  return fallbacks[fallbackCategory] || fallbacks.nature;
}

module.exports = { placeImageMap, getPlaceImage };
