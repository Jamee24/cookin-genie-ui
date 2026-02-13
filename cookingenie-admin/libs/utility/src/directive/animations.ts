import {
  trigger,
  state,
  style,
  transition,
  animate,
  group,
  query,
  stagger,
  keyframes,
} from '@angular/animations';

export const SlideInOutAnimation = [
  trigger('slideInOut', [
    transition(':enter', [
      style({
        opacity: '0',
        visibility: 'hidden',
        transform: 'translateX(100%)',
      }),
      animate(
        '600ms ease-in',
        style({
          opacity: '1',
          visibility: 'visible',
          transform: 'translateX(0%)',
        })
      ),
    ]),
    transition(':leave', [
      animate(
        '600ms ease-in',
        style({
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateX(100%)',
        })
      ),
    ]),
  ]),
];

export const FadeAnimation = [
  trigger('fade', [
    transition('void => *', [
      style({ opacity: 0 }),
      animate(2000, style({ opacity: 1 })),
    ]),
  ]),
];

export const SlideUpDownAnimation = [
  trigger('slideUpDown', [
    state('in', style({ height: '*', opacity: 0 })),
    transition(':leave', [
      style({ height: '*', opacity: 1 }),
      group([
        animate(300, style({ height: 0 })),
        animate('200ms ease-in-out', style({ opacity: '0' })),
      ]),
    ]),
    transition(':enter', [
      style({ height: '0', opacity: 0 }),
      group([
        animate(300, style({ height: '*' })),
        animate('400ms ease-in-out', style({ opacity: '1' })),
      ]),
    ]),
  ]),
];

export const SlideUpAnimation = [
  trigger('slideUp', [
    transition(':enter', [
      style({
        opacity: '0',
        visibility: 'hidden',
        transform: 'translateY(100%)',
      }),
      animate(
        '600ms ease-in',
        style({
          opacity: '1',
          visibility: 'visible',
          transform: 'translateY(0%)',
        })
      ),
    ]),
    transition(':leave', [
      animate(
        '600ms ease-in',
        style({
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateY(100%)',
        })
      ),
    ]),
  ]),
];

export const FadeInAnimation = [
  trigger('fadeIn', [
    transition('void => *', [
      style({ opacity: 0 }),
      animate(800, style({ opacity: 1 })),
    ]),
  ]),
];

export const ListAnimation = [
  trigger('listAnimation', [
    transition('* => *', [
      query(
        ':leave',
        [stagger(100, [animate('0.5s', style({ opacity: 0 }))])],
        { optional: true }
      ),
      query(
        ':enter',
        [
          style({ opacity: 0 }),
          stagger(100, [animate('0.5s', style({ opacity: 1 }))]),
        ],
        { optional: true }
      ),
    ]),
  ]),
];

export const ValueChangeAnimation = [
  trigger('valueChange', [
    transition(':enter', [
      style({
        opacity: '0',
        visibility: 'hidden',
        transform: 'translateY(100%)',
      }),
      animate(
        '600ms ease-in',
        style({
          opacity: '1',
          visibility: 'visible',
          transform: 'translateY(0%)',
        })
      ),
    ]),
    transition(':leave', [
      animate(
        '600ms ease-in',
        style({
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateY(100%)',
        })
      ),
    ]),
  ]),
];

export const StaggerAnimation = [
  trigger('stagger', [
    transition('* => *', [
      query(
        ':enter',
        [
          style({ opacity: 0 }),
          stagger(500, [animate('0.3s', style({ opacity: 1 }))]),
        ],
        { optional: true }
      ),
    ]),
  ]),
];

export const GrowShirnkAnimation = [
  trigger('bubbleGrow', [
    transition(':enter', [
      animate(
        '1000ms ease-in-out',
        keyframes([
          style({ transform: 'scale(0)' }),
          style({ transform: 'scale(1.1)' }),
          style({ transform: 'scale(1)' }),
        ])
      ),
    ]),
    transition(':leave', [
      animate(
        '1000ms ease-in-out',
        keyframes([
          style({ transform: 'scale(1)' }),
          style({ transform: 'scale(1.1)' }),
          style({ transform: 'scale(0)' }),
        ])
      ),
    ]),
  ]),
];

export const ZoomInAnimation = [
  trigger('zoomIn', [
    transition(':enter', [
      animate(
        '1000ms ease-in-out',
        keyframes([
          style({ opacity: '0', visibility: 'hidden', transform: 'scale(8)' }),
          style({ opacity: '1', visibility: 'visible', transform: 'scale(1)' }),
        ])
      ),
    ]),
    transition(':leave', [
      animate(
        '1000ms ease-in-out',
        keyframes([
          style({ opacity: '1', visibility: 'visible', transform: 'scale(1)' }),
          style({ opacity: '0', visibility: 'hidden', transform: 'scale(8)' }),
        ])
      ),
    ]),
  ]),
];
