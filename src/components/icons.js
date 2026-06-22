import React from 'react';

const baseAttrs = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function createIcon(nodes) {
  return function Icon({ size = 24, strokeWidth = 2, className = '', fill = 'none', ...props }) {
    return React.createElement(
      'svg',
      {
        ...baseAttrs,
        width: size,
        height: size,
        strokeWidth,
        className,
        fill,
        'aria-hidden': 'true',
        ...props,
      },
      nodes.map(([tag, attrs], index) => React.createElement(tag, { key: index, ...attrs })),
    );
  };
}

export const ArrowRight = createIcon([
  ['path', { d: 'M5 12h14' }],
  ['path', { d: 'm13 6 6 6-6 6' }],
]);

export const ArrowUpRight = createIcon([
  ['path', { d: 'M7 17 17 7' }],
  ['path', { d: 'M9 7h8v8' }],
]);

export const CalendarCheck = createIcon([
  ['rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M16 2v4M8 2v4M3 10h18M9 16l2 2 4-5' }],
]);

export const Clock = createIcon([
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 7v5l3 2' }],
]);

export const HeartHandshake = createIcon([
  ['path', { d: 'M19.5 12.5 12 20l-7.5-7.5a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1Z' }],
  ['path', { d: 'M8 13h3l2 2 3-3' }],
]);

export const Instagram = createIcon([
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 5 }],
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M17.5 6.5h.01' }],
]);

export const Leaf = createIcon([
  ['path', { d: 'M4 20c8-1 15-8 16-16C12 5 5 12 4 20Z' }],
  ['path', { d: 'M4 20c4-5 8-8 13-11' }],
]);

export const Mail = createIcon([
  ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
  ['path', { d: 'm3 7 9 6 9-6' }],
]);

export const MapPin = createIcon([
  ['path', { d: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z' }],
  ['circle', { cx: 12, cy: 10, r: 3 }],
]);

export const Menu = createIcon([
  ['path', { d: 'M4 6h16M4 12h16M4 18h16' }],
]);

export const Palette = createIcon([
  ['path', { d: 'M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 1.6-3.2 1.9 1.9 0 0 1 1.5-3h1.2A3.2 3.2 0 0 0 21 11.6 8.9 8.9 0 0 0 12 3Z' }],
  ['circle', { cx: 7.5, cy: 10.5, r: 0.8 }],
  ['circle', { cx: 10.5, cy: 7.5, r: 0.8 }],
  ['circle', { cx: 14.5, cy: 7.8, r: 0.8 }],
]);

export const Phone = createIcon([
  ['path', { d: 'M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.7 9.8a16 16 0 0 0 6.5 6.5l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z' }],
]);

export const Send = createIcon([
  ['path', { d: 'm22 2-7 20-4-9-9-4 20-7Z' }],
  ['path', { d: 'M22 2 11 13' }],
]);

export const Sparkles = createIcon([
  ['path', { d: 'm12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z' }],
  ['path', { d: 'm5 15 .9 2.1L8 18l-2.1.9L5 21l-.9-2.1L2 18l2.1-.9L5 15Z' }],
  ['path', { d: 'm19 14 .7 1.6 1.6.7-1.6.7L19 19l-.7-1.7-1.6-.7 1.6-.7L19 14Z' }],
]);

export const Star = createIcon([
  ['path', { d: 'm12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1L12 2Z' }],
]);

export const Timer = createIcon([
  ['path', { d: 'M10 2h4M12 14l3-3' }],
  ['circle', { cx: 12, cy: 14, r: 8 }],
]);

export const Truck = createIcon([
  ['path', { d: 'M3 6h11v10H3zM14 9h4l3 3v4h-7z' }],
  ['circle', { cx: 7, cy: 18, r: 2 }],
  ['circle', { cx: 18, cy: 18, r: 2 }],
]);

export const X = createIcon([
  ['path', { d: 'M18 6 6 18M6 6l12 12' }],
]);
