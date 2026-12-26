// Authored through the editor (checks/story-film.mjs). These are independent, editable
// examples. They hold vector strokes and stage paths, never a recording or a student's data.
import { clean, worked } from './model.js'
const originals = {
  badges: {
    type: 'math-story-1',
    id: 'free',
    numbers: [0, 0, 0],
    actors: [0, 1],
    names: ['', ''],
    prop: 9,
    item: '心形徽章',
    draw: [
      {
        color: 1,
        weight: 3,
        path: [
          500, 355, 501, 345, 509, 320, 528, 285, 561, 247, 608, 217, 666, 201, 729, 204, 790, 227, 840, 266,
          873, 318, 885, 377, 873, 438, 840, 497, 790, 553, 729, 606, 666, 656, 608, 704, 561, 748, 528, 787,
          509, 818, 501, 838, 500, 845, 499, 838, 491, 818, 472, 787, 439, 748, 392, 704, 334, 656, 271, 606,
          210, 553, 160, 497, 127, 438, 115, 377, 127, 318, 160, 266, 210, 227, 271, 204, 334, 201, 392, 217,
          439, 247, 472, 285, 491, 320, 499, 345, 500, 355,
        ],
      },
      {
        color: 1,
        weight: 3,
        path: [
          500, 383, 501, 377, 506, 358, 520, 332, 545, 304, 580, 282, 623, 270, 670, 272, 714, 289, 752, 318,
          776, 356, 785, 400, 776, 445, 752, 489, 714, 530, 670, 570, 623, 607, 580, 642, 545, 675, 520, 704,
          506, 726, 501, 741, 500, 747, 499, 741, 494, 726, 480, 704, 455, 675, 420, 642, 377, 607, 330, 570,
          286, 530, 248, 489, 224, 445, 215, 400, 224, 356, 248, 318, 286, 289, 330, 272, 377, 270, 420, 282,
          455, 304, 480, 332, 494, 358, 499, 377, 500, 383,
        ],
      },
      {
        color: 1,
        weight: 3,
        path: [
          500, 414, 501, 409, 504, 397, 513, 381, 529, 363, 551, 349, 578, 342, 608, 343, 636, 353, 660, 372,
          675, 396, 681, 424, 675, 453, 660, 480, 636, 507, 608, 532, 578, 555, 551, 578, 529, 599, 513, 617,
          504, 631, 501, 641, 500, 644, 499, 641, 496, 631, 487, 617, 471, 599, 449, 578, 422, 555, 392, 532,
          364, 507, 340, 480, 325, 453, 319, 424, 325, 396, 340, 372, 364, 353, 392, 343, 422, 342, 449, 349,
          471, 363, 487, 381, 496, 397, 499, 409, 500, 414,
        ],
      },
      {
        color: 1,
        weight: 3,
        path: [
          500, 444, 500, 442, 502, 437, 506, 430, 512, 422, 522, 416, 533, 413, 546, 414, 558, 418, 568, 426,
          575, 436, 577, 448, 575, 460, 568, 472, 558, 483, 546, 494, 533, 504, 522, 514, 512, 522, 506, 530,
          502, 536, 500, 540, 500, 542, 500, 540, 498, 536, 494, 530, 488, 522, 478, 514, 467, 504, 454, 494,
          442, 483, 432, 472, 425, 460, 423, 448, 425, 436, 432, 426, 442, 418, 454, 414, 467, 413, 478, 416,
          488, 422, 494, 430, 498, 437, 500, 442, 500, 444,
        ],
      },
      { color: 6, weight: 2, path: [210, 351, 230, 303, 260, 277, 310, 266] },
    ],
    question: '小晴有 4 枚心形徽章，阿樂有 2 枚。小晴給阿樂一枚後，兩人有同樣多的徽章嗎？',
    side: 0,
    takes: [
      {
        index: 4,
        next: 7,
        equation: '4−1=2+1',
        why: '一邊減少，一邊增加。兩人合共有 6 枚，總數不變。',
        shots: [
          {
            piles: [
              [1, 2, 3, 4],
              [5, 6],
            ],
            scene: 2,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '小晴有 4 枚徽章，阿樂有 2 枚。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'start',
          },
          {
            piles: [
              [1, 2, 3, 4],
              [5, 6],
            ],
            scene: 2,
            view: 'floor',
            size: 2,
            hold: 2,
            caption: '小晴想跟阿樂分享。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'lens',
          },
          {
            piles: [
              [1, 2, 3, 4],
              [5, 6],
            ],
            scene: 2,
            view: 'floor',
            size: 2,
            hold: 2,
            caption: '相差 2 枚，送出 1 枚就夠嗎？',
            ink: [],
            pins: [],
            paths: [
              [
                -1,
                [
                  0, 0, 0, -10, 0, -20, 0, -30, 0, -39, 0, -47, 0, -55, 0, -61, 0, -67, 0, -71, 0, -73, 0,
                  -75, 0, -75, 0, -73, 0, -71, 0, -67, 0, -61, 0, -55, 0, -47, 0, -39, 0, -30, 0, -20, 0, -10,
                  0, 0,
                ],
              ],
            ],
            places: [[-1, 147, 426]],
            block: 'motion',
          },
          {
            piles: [
              [1, 3, 4],
              [5, 6, 2],
            ],
            scene: 2,
            view: 'floor',
            size: 2,
            hold: 2,
            caption: '小晴少了 1 枚，同時阿樂多了 1 枚。',
            ink: [],
            pins: [],
            paths: [
              [
                2,
                [
                  0, 0, 0, -39, 0, -77, 0, -114, 0, -149, 0, -181, 0, -210, 0, -234, 0, -255, 0, -270, 0,
                  -281, 0, -286, 0, -286, 0, -281, 0, -270, 0, -255, 0, -234, 0, -210, 0, -181, 0, -149, 0,
                  -114, 0, -77, 0, -39, 0, 0,
                ],
              ],
            ],
            places: [[-1, 147, 426]],
            block: 'op12',
          },
          {
            piles: [
              [1, 3, 4],
              [5, 6, 2],
            ],
            scene: 2,
            view: 'pair',
            size: 2,
            hold: 2,
            caption: '每一枚都能配對，兩人各有 3 枚。',
            ink: [],
            pins: [],
            paths: [],
            places: [[-1, 147, 426]],
            block: 'lens',
          },
        ],
      },
    ],
  },
  twins: {
    type: 'math-story-1',
    id: 'stars',
    numbers: [8, 3, 0],
    actors: [0, 1],
    names: ['', ''],
    prop: 0,
    item: '',
    draw: [],
    question: '',
    side: 0,
    takes: [
      {
        index: 4,
        next: 17,
        equation: '8−3=5',
        why: '小晴的 8 張比阿樂多 3 張，所以阿樂有 5 張。',
        shots: [
          {
            piles: [[1, 2, 3, 4, 5, 6, 7, 8], []],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '小晴有 8 張貼紙。誰的貼紙較多？',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'start',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13, 14, 15, 16],
            ],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '我先把兩邊排成同樣多。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'equal',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13],
            ],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '小晴較多，所以我從阿樂的一邊移走 3 張。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'op20',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13],
            ],
            scene: 0,
            view: 'pair',
            size: 2,
            hold: 2,
            caption: '每張配一張，小晴有 3 張未能配對。',
            ink: [
              {
                color: 1,
                weight: 2,
                path: [
                  938, 289, 936, 318, 930, 347, 921, 374, 910, 398, 895, 421, 877, 443, 858, 458, 836, 471,
                  813, 479, 790, 485, 766, 485, 742, 479, 720, 471, 698, 458, 679, 443, 661, 421, 646, 398,
                  634, 374, 625, 347, 619, 318, 618, 289, 619, 261, 625, 232, 634, 205, 646, 180, 661, 157,
                  679, 136, 698, 121, 720, 107, 742, 100, 766, 94, 790, 94, 813, 100, 836, 107, 858, 121, 877,
                  136, 895, 157, 910, 180, 921, 205, 930, 232, 936, 261, 938, 289,
                ],
                anchor: 'plot',
              },
            ],
            pins: [],
            paths: [],
            places: [],
            block: 'lens',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13],
            ],
            scene: 0,
            view: 'bar',
            size: 2,
            hold: 2,
            caption: '長的一段是小晴的，短的一段是阿樂的。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'lens',
          },
        ],
      },
      {
        index: 3,
        next: 20,
        equation: '8+3=11',
        why: '阿樂的貼紙比小晴多，阿樂有 11 張。',
        shots: [
          {
            piles: [[1, 2, 3, 4, 5, 6, 7, 8], []],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '同樣是 8 張和 3 張。現在是誰較多？',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'start',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13, 14, 15, 16],
            ],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '我依然先讓兩邊一樣多。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'equal',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
            ],
            scene: 0,
            view: 'stage',
            size: 2,
            hold: 2,
            caption: '這次較多的是阿樂，所以我在他的盤子加上 3 張。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'op02',
          },
          {
            piles: [
              [1, 2, 3, 4, 5, 6, 7, 8],
              [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
            ],
            scene: 0,
            view: 'pair',
            size: 2,
            hold: 2,
            caption: '阿樂多出 3 張。',
            ink: [],
            pins: [],
            paths: [],
            places: [],
            block: 'lens',
          },
        ],
      },
    ],
  },
}
const notes = {
  badges: [
    [
      'Sunny has 4 badges. Lok has 2.',
      'Sunny wants to share.',
      'They differ by two. Is giving one enough?',
      'Sunny has one less. At the same time Lok has one more.',
      'Each badge has a partner. They have 3 each.',
    ],
  ],
  twins: [
    [
      'Sunny has 8 stickers. Who has more?',
      'I gave them the same number to start.',
      'Sunny has more, so I take 3 from Lok’s side.',
      'Three of Sunny’s stickers have no partner.',
      'Sunny has the longer bar and Lok has the shorter one.',
    ],
    [
      'Again, 8 and 3. This time who has more?',
      'I still start with the same number on both sides.',
      'Lok has more this time, so I add 3 on his tray.',
      'Lok has 3 extra stickers.',
    ],
  ],
}
const why = {
  badges: ['One side loses one and the other gains one. There are still six badges in all.'],
  twins: [
    'Sunny has 3 more than Lok. Sunny has 8, so Lok has 5.',
    'Lok has 3 more stickers than Sunny, so Lok has 11.',
  ],
}
export function example(key, english = false) {
  if (key !== 'badges' && key !== 'twins') return worked(english)
  const copy = clean(originals[key])
  if (english) {
    if (key === 'badges') {
      copy.item = 'heart badges'
      copy.question =
        'Sunny has 4 heart badges and Lok has 2. Will they have the same number if Sunny gives one to Lok?'
    }
    copy.takes.forEach((t, i) => {
      t.why = why[key][i]
      t.shots.forEach((s, j) => (s.caption = notes[key][i][j]))
    })
  }
  return copy
}
