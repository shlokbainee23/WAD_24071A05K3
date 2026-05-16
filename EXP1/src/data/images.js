const picsum = (id, w = 400, h = 260) =>
  `https://picsum.photos/id/${id}/${w}/${h}`;

export const IMAGES = {
  beach: picsum(83),
  mountain: picsum(42),
  city: picsum(38),
  adventure: picsum(15),
  wildlife: picsum(28),
  backwaters: picsum(61),
  desert: picsum(64),
  hillStation: picsum(129),
  heritage: picsum(48),
  island: picsum(71),
  temple: picsum(330),
  forest: picsum(10),
  lake: picsum(147),
  sunset: picsum(108),
  hero: picsum(106, 1200, 400),
  fallback: picsum(106),
};
