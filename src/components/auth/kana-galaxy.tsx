"use client";

/**
 * Floating Kana Galaxy — the 3D login-page backdrop.
 *
 * A Three.js galaxy of drifting hiragana / katakana / kanji around a glowing
 * Japan map, with twinkling stars, nebulae, shooting stars, constellations,
 * sakura petals, rising lanterns, fireflies and an interactive plexus web
 * that follows the cursor.
 *
 * Ported from upload/floating-kana-galaxy.html (three.js r128) into a React
 * client component on three r188, with full lifecycle cleanup.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";

const HIRA = [..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ"];
const KATA = [..."アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ"];
const KANJI = [..."日月火水木金土山川空海星風雨雪花桜森光夢心愛和道学語本友力勇希望魂龍侍忍禅美静雷春夏秋冬雲虹嵐波湖林草葉鳥魚虫犬猫虎鶴蝶朝昼夜影天地宇宙銀河神仙剣刀城寺旅歌音絵詩命生時永遠信義礼智勝福寿幸楽笑涙"];
const HERO = [..."夢道学語光星桜心"];
const COLOR = { hira: "#ff8fd8", kata: "#6ee7ff", kanji: "#ffd479" } as const;
type GlyphType = keyof typeof COLOR;

// Japan map (main islands), from Natural Earth via world-atlas
const JAPAN = [[[133.37,36.2],[133.33,36.17],[133.24,36.18],[133.19,36.23],[133.21,36.29],[133.3,36.34],[133.38,36.25],[133.37,36.2]],[[138.34,37.82],[138.25,37.82],[138.23,37.83],[138.28,37.85],[138.29,37.9],[138.32,37.97],[138.32,37.99],[138.25,37.99],[138.25,38.08],[138.31,38.16],[138.46,38.29],[138.5,38.32],[138.51,38.26],[138.46,38.12],[138.45,38.08],[138.57,38.07],[138.5,37.9],[138.34,37.82]],[[134.93,34.29],[134.82,34.2],[134.73,34.21],[134.68,34.25],[134.67,34.29],[134.76,34.37],[134.83,34.47],[134.9,34.52],[134.96,34.55],[135,34.54],[134.91,34.4],[134.93,34.29]],[[130.62,30.26],[130.51,30.24],[130.45,30.26],[130.39,30.39],[130.5,30.47],[130.64,30.39],[130.67,30.37],[130.62,30.26]],[[130.96,30.4],[130.87,30.39],[130.87,30.44],[130.94,30.58],[130.95,30.67],[131.01,30.79],[131.04,30.82],[131.06,30.83],[131.08,30.79],[131.06,30.64],[130.99,30.53],[130.96,30.4]],[[130.08,32.23],[130,32.19],[129.99,32.23],[129.96,32.24],[130.02,32.29],[130.02,32.31],[129.98,32.35],[130.02,32.47],[130.01,32.52],[130.17,32.54],[130.2,32.49],[130.2,32.34],[130.08,32.23]],[[129.28,34.12],[129.21,34.08],[129.19,34.14],[129.21,34.32],[129.34,34.28],[129.34,34.23],[129.28,34.12]],[[129.39,34.35],[129.37,34.31],[129.3,34.34],[129.27,34.37],[129.33,34.52],[129.32,34.58],[129.33,34.61],[129.45,34.69],[129.47,34.67],[129.48,34.65],[129.47,34.61],[129.48,34.54],[129.38,34.42],[129.39,34.35]],[[128.67,32.78],[128.7,32.76],[128.76,32.77],[128.81,32.78],[128.84,32.76],[128.88,32.69],[128.89,32.65],[128.82,32.65],[128.79,32.64],[128.75,32.59],[128.69,32.6],[128.66,32.63],[128.65,32.66],[128.67,32.78]],[[130.38,32.42],[130.29,32.42],[130.25,32.43],[130.24,32.46],[130.37,32.53],[130.46,32.52],[130.42,32.46],[130.38,32.42]],[[141.07,45.33],[141.03,45.27],[140.98,45.36],[140.97,45.46],[141,45.46],[141.06,45.45],[141.07,45.4],[141.07,45.33]],[[141.3,45.12],[141.23,45.11],[141.14,45.15],[141.13,45.21],[141.2,45.25],[141.25,45.23],[141.31,45.18],[141.33,45.15],[141.3,45.12]],[[139.48,42.08],[139.46,42.08],[139.43,42.08],[139.41,42.16],[139.43,42.2],[139.5,42.23],[139.56,42.24],[139.51,42.1],[139.48,42.08]],[[134.35,34.48],[134.33,34.46],[134.32,34.47],[134.25,34.42],[134.24,34.47],[134.19,34.5],[134.18,34.52],[134.33,34.53],[134.37,34.52],[134.35,34.48]],[[139.46,34.73],[139.45,34.68],[139.39,34.69],[139.37,34.72],[139.37,34.78],[139.43,34.78],[139.46,34.73]],[[129.08,32.84],[129.05,32.83],[129.02,32.92],[129,32.95],[129.03,32.97],[129.11,33.13],[129.12,33.07],[129.15,33],[129.18,32.99],[129.15,32.95],[129.11,32.93],[129.08,32.84]],[[129.49,33.22],[129.42,33.18],[129.37,33.18],[129.42,33.23],[129.42,33.26],[129.46,33.33],[129.54,33.36],[129.57,33.36],[129.51,33.29],[129.49,33.22]],[[129.8,33.75],[129.73,33.71],[129.68,33.74],[129.7,33.83],[129.72,33.86],[129.78,33.83],[129.8,33.75]],[[132.58,34.11],[132.55,34.07],[132.46,34.09],[132.5,34.12],[132.52,34.16],[132.54,34.17],[132.56,34.13],[132.58,34.11]],[[132.27,33.94],[132.31,33.91],[132.43,33.92],[132.44,33.91],[132.41,33.88],[132.36,33.85],[132.27,33.87],[132.21,33.87],[132.2,33.93],[132.21,33.95],[132.27,33.94]],[[129.72,31.66],[129.69,31.64],[129.71,31.72],[129.79,31.79],[129.79,31.74],[129.72,31.66]],[[143.82,44.12],[143.95,44.11],[144.01,44.12],[144.1,44.1],[144.48,43.95],[144.6,43.93],[144.72,43.93],[144.8,43.94],[144.87,43.98],[145.1,44.17],[145.34,44.33],[145.37,44.33],[145.37,44.28],[145.35,44.23],[145.25,44.08],[145.13,43.87],[145.1,43.77],[145.14,43.66],[145.21,43.58],[145.27,43.46],[145.34,43.3],[145.44,43.28],[145.49,43.28],[145.58,43.33],[145.67,43.39],[145.75,43.4],[145.83,43.39],[145.72,43.34],[145.62,43.29],[145.54,43.19],[145.5,43.18],[145.4,43.18],[145.35,43.18],[145.23,43.14],[145.13,43.09],[145.03,43.03],[144.92,43],[144.81,42.99],[144.63,42.95],[144.51,42.94],[144.3,42.98],[144.2,42.97],[143.97,42.88],[143.76,42.75],[143.58,42.6],[143.43,42.42],[143.37,42.32],[143.33,42.22],[143.33,42.15],[143.31,42.08],[143.28,42.04],[143.24,42],[143.11,42.02],[142.91,42.12],[142.51,42.26],[142.09,42.47],[141.85,42.58],[141.41,42.55],[140.99,42.34],[140.95,42.36],[140.79,42.5],[140.71,42.56],[140.62,42.57],[140.55,42.57],[140.48,42.56],[140.39,42.49],[140.35,42.44],[140.32,42.38],[140.32,42.33],[140.33,42.29],[140.42,42.2],[140.53,42.13],[140.58,42.12],[140.68,42.12],[140.73,42.12],[140.91,41.98],[141.11,41.85],[141.15,41.81],[141.08,41.76],[141,41.74],[140.91,41.74],[140.82,41.76],[140.66,41.82],[140.59,41.77],[140.49,41.67],[140.43,41.57],[140.39,41.52],[140.27,41.46],[140.15,41.42],[140.09,41.43],[140.04,41.47],[140.01,41.52],[140,41.58],[140.02,41.7],[140.08,41.8],[140.11,41.91],[140.06,42.07],[140.03,42.1],[139.9,42.19],[139.83,42.28],[139.82,42.39],[139.83,42.45],[139.86,42.58],[139.89,42.65],[139.95,42.67],[140.01,42.69],[140.12,42.73],[140.22,42.79],[140.33,42.87],[140.43,42.95],[140.49,43.05],[140.4,43.17],[140.38,43.24],[140.39,43.3],[140.49,43.34],[140.58,43.31],[140.78,43.21],[140.82,43.21],[140.95,43.2],[141.14,43.18],[141.25,43.19],[141.3,43.2],[141.38,43.28],[141.41,43.38],[141.4,43.51],[141.4,43.64],[141.45,43.75],[141.6,43.92],[141.65,44.02],[141.66,44.26],[141.72,44.37],[141.76,44.48],[141.78,44.72],[141.72,44.94],[141.66,45.05],[141.58,45.16],[141.59,45.26],[141.65,45.35],[141.65,45.38],[141.67,45.4],[141.78,45.42],[141.83,45.44],[141.88,45.48],[141.94,45.51],[141.98,45.48],[142.02,45.44],[142.17,45.33],[142.42,45.12],[142.7,44.82],[142.88,44.67],[143.07,44.53],[143.29,44.4],[143.51,44.28],[143.65,44.22],[143.76,44.13],[143.82,44.12]],[[131.18,33.6],[131.31,33.57],[131.37,33.57],[131.42,33.58],[131.5,33.62],[131.58,33.65],[131.64,33.64],[131.69,33.6],[131.72,33.55],[131.71,33.5],[131.62,33.39],[131.54,33.27],[131.72,33.25],[131.9,33.25],[131.85,33.18],[131.85,33.12],[131.9,33.09],[131.95,33.05],[131.94,33.01],[131.91,32.97],[132.01,32.92],[132,32.88],[131.98,32.84],[131.73,32.59],[131.66,32.47],[131.61,32.33],[131.57,32.22],[131.53,32.12],[131.5,32],[131.46,31.88],[131.48,31.78],[131.46,31.67],[131.34,31.4],[131.25,31.41],[131.14,31.44],[131.07,31.44],[131.04,31.38],[131.1,31.26],[130.9,31.11],[130.69,31.01],[130.68,31.06],[130.7,31.09],[130.74,31.12],[130.76,31.15],[130.79,31.27],[130.77,31.38],[130.71,31.53],[130.7,31.58],[130.75,31.6],[130.78,31.6],[130.79,31.62],[130.8,31.67],[130.78,31.71],[130.72,31.72],[130.65,31.72],[130.61,31.67],[130.56,31.56],[130.53,31.46],[130.54,31.4],[130.56,31.35],[130.64,31.27],[130.62,31.22],[130.59,31.18],[130.31,31.27],[130.25,31.27],[130.2,31.29],[130.15,31.41],[130.26,31.44],[130.29,31.45],[130.31,31.49],[130.32,31.6],[130.27,31.7],[130.23,31.73],[130.19,31.77],[130.21,31.85],[130.2,31.95],[130.19,32.09],[130.22,32.11],[130.32,32.14],[130.4,32.22],[130.46,32.3],[130.56,32.46],[130.64,32.62],[130.56,32.63],[130.5,32.66],[130.57,32.73],[130.55,32.83],[130.44,32.95],[130.38,33.09],[130.29,33.15],[130.24,33.18],[130.18,33.14],[130.13,33.1],[130.17,33.01],[130.17,32.93],[130.18,32.85],[130.22,32.85],[130.28,32.87],[130.33,32.85],[130.35,32.81],[130.36,32.76],[130.34,32.7],[130.3,32.68],[130.24,32.68],[130.19,32.71],[130.15,32.75],[130.05,32.77],[129.95,32.72],[129.85,32.62],[129.77,32.57],[129.81,32.64],[129.83,32.73],[129.79,32.78],[129.69,32.88],[129.67,32.93],[129.66,33],[129.68,33.06],[129.78,32.98],[129.83,32.89],[129.9,32.85],[129.99,32.85],[129.92,32.99],[129.9,33.02],[129.8,33.08],[129.66,33.19],[129.58,33.24],[129.61,33.34],[129.66,33.36],[129.7,33.36],[129.84,33.32],[129.86,33.38],[129.84,33.4],[129.83,33.44],[129.92,33.48],[130.07,33.52],[130.1,33.54],[130.13,33.58],[130.17,33.6],[130.28,33.6],[130.37,33.63],[130.44,33.73],[130.46,33.79],[130.49,33.84],[130.67,33.92],[130.72,33.93],[130.84,33.92],[130.95,33.87],[131.01,33.78],[131.06,33.67],[131.18,33.6]],[[134.36,34.26],[134.5,34.22],[134.64,34.23],[134.64,34.04],[134.65,33.98],[134.69,33.93],[134.68,33.85],[134.74,33.82],[134.55,33.73],[134.38,33.61],[134.3,33.53],[134.24,33.44],[134.2,33.35],[134.18,33.25],[134.12,33.29],[133.96,33.45],[133.85,33.49],[133.69,33.52],[133.63,33.51],[133.29,33.36],[133.24,33.25],[133.15,33.08],[133.1,33.03],[133.05,33.01],[133.02,32.98],[132.98,32.84],[132.87,32.75],[132.8,32.75],[132.69,32.78],[132.64,32.76],[132.71,32.9],[132.6,32.92],[132.49,32.92],[132.49,33.01],[132.43,33.06],[132.48,33.13],[132.48,33.18],[132.5,33.21],[132.52,33.26],[132.51,33.29],[132.45,33.3],[132.4,33.33],[132.41,33.43],[132.38,33.43],[132.28,33.42],[132.09,33.34],[132.03,33.34],[132.12,33.39],[132.29,33.47],[132.36,33.51],[132.54,33.63],[132.64,33.69],[132.7,33.79],[132.72,33.85],[132.75,33.91],[132.79,33.99],[132.84,34.02],[132.94,34.1],[132.99,34.09],[133.05,34],[133.13,33.93],[133.19,33.93],[133.3,33.97],[133.35,33.98],[133.47,33.97],[133.58,34.02],[133.63,34.07],[133.64,34.13],[133.6,34.24],[133.66,34.23],[133.71,34.24],[133.83,34.31],[133.95,34.35],[134.07,34.36],[134.22,34.32],[134.36,34.26]],[[141.23,41.37],[141.27,41.35],[141.45,41.4],[141.42,41.25],[141.4,41.1],[141.41,40.84],[141.43,40.72],[141.46,40.61],[141.54,40.53],[141.65,40.47],[141.8,40.29],[141.88,40.07],[141.94,39.96],[141.98,39.84],[141.99,39.79],[141.99,39.74],[141.98,39.67],[141.99,39.61],[141.98,39.43],[141.91,39.22],[141.9,39.11],[141.84,39.09],[141.81,39.04],[141.77,39.02],[141.74,39],[141.69,38.99],[141.66,38.98],[141.65,38.92],[141.62,38.86],[141.58,38.82],[141.55,38.76],[141.52,38.63],[141.51,38.5],[141.47,38.4],[141.37,38.38],[141.25,38.38],[141.11,38.34],[141.08,38.31],[140.96,38.15],[140.93,38.05],[140.93,37.95],[140.96,37.82],[141,37.7],[141.04,37.47],[141,37.11],[140.97,37],[140.9,36.93],[140.84,36.89],[140.79,36.85],[140.73,36.73],[140.63,36.5],[140.62,36.44],[140.62,36.39],[140.59,36.31],[140.57,36.23],[140.59,36.14],[140.62,36.06],[140.76,35.85],[140.81,35.78],[140.87,35.72],[140.64,35.66],[140.6,35.63],[140.46,35.51],[140.41,35.39],[140.42,35.27],[140.39,35.22],[140.36,35.18],[140.31,35.15],[140.16,35.1],[140.06,35.04],[139.96,34.95],[139.92,34.9],[139.85,34.92],[139.8,34.96],[139.84,35.01],[139.83,35.07],[139.85,35.23],[139.83,35.3],[139.91,35.35],[139.94,35.42],[140.03,35.48],[140.09,35.54],[140.1,35.59],[140.04,35.63],[139.99,35.67],[139.91,35.67],[139.83,35.66],[139.79,35.61],[139.77,35.55],[139.77,35.52],[139.77,35.49],[139.65,35.41],[139.67,35.32],[139.7,35.27],[139.74,35.25],[139.73,35.22],[139.68,35.15],[139.64,35.14],[139.56,35.24],[139.47,35.3],[139.36,35.3],[139.25,35.28],[139.16,35.21],[139.13,35.15],[139.11,35.1],[139.12,34.96],[139.09,34.84],[139.02,34.74],[138.98,34.7],[138.9,34.63],[138.84,34.62],[138.79,34.65],[138.76,34.7],[138.8,34.88],[138.8,34.97],[138.9,35.02],[138.82,35.1],[138.72,35.12],[138.58,35.09],[138.54,35.04],[138.51,34.99],[138.43,34.92],[138.35,34.85],[138.25,34.73],[138.19,34.6],[137.98,34.64],[137.87,34.65],[137.75,34.65],[137.54,34.66],[137.32,34.64],[137.06,34.58],[137.08,34.62],[137.29,34.7],[137.3,34.73],[137.27,34.77],[137.22,34.77],[137.1,34.76],[137.03,34.77],[137,34.81],[136.96,34.84],[136.94,34.81],[136.94,34.72],[136.91,34.71],[136.87,34.73],[136.89,34.81],[136.86,34.91],[136.85,34.98],[136.9,35.03],[136.85,35.06],[136.8,35.05],[136.74,35.02],[136.69,34.98],[136.58,34.79],[136.53,34.68],[136.62,34.59],[136.84,34.46],[136.88,34.43],[136.88,34.38],[136.85,34.32],[136.79,34.3],[136.54,34.26],[136.33,34.18],[136.27,34.1],[136.07,33.78],[135.92,33.56],[135.69,33.49],[135.45,33.55],[135.4,33.63],[135.35,33.72],[135.26,33.81],[135.18,33.9],[135.13,34.01],[135.14,34.18],[135.1,34.29],[135.13,34.32],[135.27,34.38],[135.31,34.42],[135.38,34.5],[135.41,34.55],[135.42,34.62],[135.36,34.65],[135.2,34.65],[135.04,34.63],[134.93,34.66],[134.78,34.75],[134.74,34.77],[134.59,34.77],[134.47,34.76],[134.36,34.72],[134.25,34.71],[134.21,34.7],[134.07,34.59],[133.97,34.53],[133.88,34.5],[133.68,34.49],[133.58,34.47],[133.47,34.43],[133.44,34.43],[133.34,34.39],[133.21,34.34],[133.14,34.3],[133.02,34.33],[132.77,34.26],[132.66,34.25],[132.53,34.29],[132.42,34.35],[132.31,34.32],[132.24,34.23],[132.2,34.03],[132.16,33.94],[132.14,33.84],[132.09,33.86],[131.76,34.05],[131.74,34.05],[131.48,34.02],[131.41,34],[131.32,33.97],[131.23,33.95],[131.15,33.98],[131.07,34.02],[131,34.01],[130.92,33.98],[130.89,34.26],[130.9,34.3],[130.95,34.35],[131,34.39],[131.13,34.41],[131.26,34.39],[131.35,34.41],[131.43,34.47],[131.51,34.55],[131.61,34.61],[131.73,34.67],[131.86,34.73],[131.96,34.81],[132.07,34.9],[132.16,34.97],[132.26,35.02],[132.41,35.16],[132.62,35.31],[132.7,35.42],[132.75,35.45],[132.92,35.51],[133.16,35.56],[133.27,35.56],[133.38,35.46],[133.44,35.47],[133.49,35.5],[133.62,35.51],[133.74,35.49],[133.86,35.49],[133.98,35.51],[134.21,35.54],[134.34,35.58],[134.46,35.63],[134.88,35.66],[135.18,35.75],[135.22,35.74],[135.27,35.72],[135.27,35.66],[135.23,35.59],[135.27,35.55],[135.33,35.53],[135.6,35.52],[135.68,35.5],[135.8,35.55],[135.9,35.61],[136.01,35.68],[136.09,35.77],[136.02,35.87],[136.01,35.99],[136.07,36.12],[136.16,36.22],[136.26,36.29],[136.36,36.36],[136.55,36.57],[136.7,36.74],[136.75,36.95],[136.72,37.2],[136.84,37.38],[136.96,37.41],[137.2,37.5],[137.32,37.52],[137.34,37.49],[137.34,37.44],[137.15,37.28],[137.04,37.22],[136.98,37.2],[136.93,37.17],[136.9,37.12],[136.99,37.03],[137.02,36.96],[137.01,36.9],[137.02,36.84],[137.12,36.77],[137.25,36.75],[137.3,36.75],[137.34,36.77],[137.48,36.93],[137.51,36.95],[137.91,37.06],[138.11,37.15],[138.22,37.17],[138.32,37.22],[138.55,37.39],[138.63,37.47],[138.71,37.56],[138.77,37.66],[138.82,37.77],[138.88,37.84],[139.25,38.01],[139.36,38.1],[139.4,38.14],[139.45,38.27],[139.48,38.4],[139.52,38.5],[139.58,38.6],[139.66,38.7],[139.75,38.79],[139.8,38.88],[139.88,39.1],[139.91,39.23],[139.94,39.27],[139.98,39.31],[140.01,39.36],[140.04,39.41],[140.05,39.46],[140.06,39.62],[140.05,39.75],[140,39.86],[139.95,39.89],[139.89,39.89],[139.81,39.88],[139.74,39.92],[139.76,39.96],[139.83,39.97],[139.87,39.99],[139.91,40.02],[139.97,40.14],[140.01,40.26],[140.01,40.31],[139.96,40.41],[139.92,40.53],[139.92,40.6],[139.97,40.67],[140.03,40.73],[140.09,40.75],[140.15,40.75],[140.2,40.77],[140.25,40.81],[140.28,40.85],[140.33,40.95],[140.34,41.01],[140.32,41.16],[140.35,41.2],[140.39,41.23],[140.44,41.21],[140.5,41.21],[140.57,41.21],[140.63,41.2],[140.64,41.16],[140.68,40.89],[140.7,40.86],[140.75,40.83],[140.8,40.83],[140.85,40.87],[140.87,40.93],[140.94,40.94],[141.12,40.88],[141.18,40.92],[141.22,40.99],[141.26,41.1],[141.25,41.21],[141.2,41.24],[141.16,41.24],[141.12,41.21],[141.07,41.19],[140.8,41.14],[140.8,41.25],[140.86,41.43],[140.89,41.48],[140.94,41.5],[141.05,41.48],[141.11,41.46],[141.23,41.37]],[[139.84,33.06],[139.82,33.05],[139.78,33.08],[139.77,33.11],[139.78,33.13],[139.81,33.13],[139.87,33.09],[139.84,33.06]]];

interface CharState {
  m: THREE.Mesh;
  u: number;
  v: number;
  z: number;
  type: GlyphType;
  hero: boolean;
  size: number;
  alpha: number;
  speed: number;
  phase: number;
  near: number;
  px: number;
  py: number;
}

interface Drifter {
  m: THREE.Mesh;
  u: number;
  v: number;
  z: number;
  vy: number;
  p: number;
  size: number;
}

export function KanaGalaxy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let alive = true;
    const ac = new AbortController();
    let disposeScene: (() => void) | null = null;

    const run = async () => {
      const mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 768;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      const TOTAL = mobile ? 275 : 550;
      const rand = (a: number, b: number) => a + Math.random() * (b - a);
      const ease = (rate: number, dt: number) => 1 - Math.pow(1 - rate, dt * 60);

      // Wait for the font (Japanese glyphs load in subsets, so pass the text).
      // Give up after 8 s.
      const font = new Promise<void>((res) => {
        const l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@700&display=swap";
        l.onload = () =>
          document.fonts
            .load('700 64px "Noto Serif JP"', HIRA.concat(KATA, KANJI).join(""))
            .then(() => res(), () => res());
        l.onerror = () => res();
        document.head.appendChild(l);
      });
      await Promise.race([font, new Promise((r) => setTimeout(r, 8000))]);
      if (!alive) return;

      // Keep the exact rendering math of the original (no color conversion).
      THREE.ColorManagement.enabled = false;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
      } catch {
        return; // No WebGL — the CSS gradient sky remains as fallback.
      }
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const cv = renderer.domElement;
      cv.style.position = "absolute";
      cv.style.inset = "0";
      cv.style.width = "100%";
      cv.style.height = "100%";
      cv.style.pointerEvents = "none";
      cv.style.zIndex = "0";
      container.appendChild(cv);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
      camera.position.z = 30;
      const TAN = Math.tan(THREE.MathUtils.degToRad(27.5));

      const size = () => {
        const w = container.clientWidth || innerWidth;
        const h = container.clientHeight || innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        draw(c.getContext("2d") as CanvasRenderingContext2D);
        return new THREE.CanvasTexture(c);
      }

      // Sky gradient
      scene.background = canvasTex(4, 512, (g) => {
        const gr = g.createLinearGradient(0, 0, 0, 512);
        gr.addColorStop(0, "#05030f");
        gr.addColorStop(0.6, "#190c30");
        gr.addColorStop(1, "#3a1830");
        g.fillStyle = gr;
        g.fillRect(0, 0, 4, 512);
      });

      // Nebulae: clusters of soft blobs
      const nebulae: THREE.Sprite[] = [];
      (
        [
          ["139,92,246", -48, 18],
          ["236,72,153", 50, -20],
          ["34,211,238", 42, 26],
          ["139,92,246", 20, -34],
          ["236,72,153", -52, -24],
        ] as [string, number, number][]
      ).forEach(([rgb, x, y]) => {
        const map = canvasTex(256, 256, (g) => {
          for (let i = 0; i < 26; i++) {
            const px = rand(70, 186),
              py = rand(80, 176),
              r = rand(25, 68);
            const gr = g.createRadialGradient(px, py, 0, px, py, r);
            gr.addColorStop(0, `rgba(${rgb},.13)`);
            gr.addColorStop(1, `rgba(${rgb},0)`);
            g.fillStyle = gr;
            g.fillRect(0, 0, 256, 256);
          }
        });
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({ map, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending })
        );
        s.position.set(x, y, -55);
        s.scale.set(75, 55, 1);
        s.renderOrder = -2;
        scene.add(s);
        nebulae.push(s);
      });

      // Twinkling stars
      const starGeo = new THREE.BufferGeometry();
      const starPos: number[] = [];
      const starSeed: number[] = [];
      for (let i = 0; i < 4000; i++) {
        starPos.push(rand(-140, 140), rand(-90, 90), rand(-95, -55));
        starSeed.push(Math.random());
      }
      starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
      starGeo.setAttribute("seed", new THREE.Float32BufferAttribute(starSeed, 1));
      const starMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { time: { value: 0 }, dpr: { value: renderer.getPixelRatio() } },
        vertexShader: `attribute float seed; uniform float time, dpr; varying float a;
    void main(){ a = .25 + .65*seed*(.6 + .4*sin(time*(.6+seed*2.) + seed*40.));
    gl_PointSize = (1. + seed*seed*1.8)*dpr;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
        fragmentShader: `varying float a; void main(){ float d = length(gl_PointCoord-.5);
    gl_FragColor = vec4(.85,.87,1., a*smoothstep(.5,.15,d)); }`,
      });
      const stars = new THREE.Points(starGeo, starMat);
      stars.renderOrder = -1;
      scene.add(stars);

      // Characters: one shared texture per glyph
      const texCache = new Map<string, THREE.CanvasTexture>();
      function glyphTex(ch: string) {
        const TEX = !mobile && HERO.includes(ch) ? 256 : 128; // only the big ones need more detail
        if (!texCache.has(ch))
          texCache.set(
            ch,
            canvasTex(TEX, TEX, (g) => {
              g.font = `700 ${TEX * 0.58}px "Noto Serif JP", serif`;
              g.textAlign = "center";
              g.textBaseline = "middle";
              g.fillStyle = "rgba(255,255,255,.75)";
              g.shadowColor = "#fff";
              g.shadowBlur = TEX * 0.13;
              g.fillText(ch, TEX / 2, TEX * 0.53);
              g.shadowBlur = TEX * 0.04;
              g.fillStyle = "#fff";
              g.fillText(ch, TEX / 2, TEX * 0.53);
            })
          );
        return texCache.get(ch) as THREE.CanvasTexture;
      }

      const quad = new THREE.PlaneGeometry(1, 1);
      const VERT = `uniform float size, angle; varying vec2 vUv;
  void main(){ vUv = uv; float c = cos(angle), s = sin(angle);
  vec4 mv = modelViewMatrix*vec4(0.,0.,0.,1.);
  mv.xy += mat2(c,s,-s,c)*position.xy*size;
  gl_Position = projectionMatrix*mv; }`;
      const FRAG = `uniform sampler2D map; uniform vec3 color; uniform float opacity, blur, boost; varying vec2 vUv;
  void main(){ float a = texture2D(map, vUv, blur).a;
  vec3 c = mix(color, vec3(1.), smoothstep(.85,1.,a)*.2 + boost*.3);
  gl_FragColor = vec4(c, a*opacity); }`;

      const chars: CharState[] = [];
      function addChar(ch: string, type: GlyphType, u: number, v: number, z: number, hero: boolean) {
        const t = (z + 45) / 55; // 0 = far, 1 = near
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            map: { value: glyphTex(ch) },
            color: { value: new THREE.Color(COLOR[type]) },
            size: { value: 1 },
            angle: { value: 0 },
            opacity: { value: 1 },
            boost: { value: 0 },
            blur: { value: hero ? 0 : Math.max(0, 0.6 - t) * 2.4 },
          },
        });
        const m = new THREE.Mesh(quad, mat);
        m.frustumCulled = false;
        scene.add(m);
        chars.push({
          m,
          u,
          v,
          z,
          type,
          hero,
          size: hero ? rand(3.6, 4.4) : rand(1.2, 1.7) * (0.75 + t * 0.5),
          alpha: hero ? 0.9 : 0.16 + 0.7 * t * t,
          speed: rand(0.12, 0.4),
          phase: rand(0, 6.28),
          near: 0,
          px: 0,
          py: 0,
        });
      }

      // Heroes sit on a ring so the middle stays clear
      HERO.forEach((ch, i) => {
        const a = (i / HERO.length) * Math.PI * 2 + 0.4;
        addChar(ch, "kanji", Math.cos(a) * rand(0.68, 0.82), Math.sin(a) * rand(0.68, 0.8), rand(-4, 2), true);
      });

      const bags: Record<string, string[]> = {};
      function pick(type: string, list: string[]) {
        if (!bags[type] || !bags[type].length) bags[type] = [...list].sort(() => Math.random() - 0.5);
        return bags[type].pop() as string;
      }
      const nHira = Math.round(TOTAL * 0.4),
        nKata = Math.round(TOTAL * 0.3);
      for (let i = HERO.length; i < TOTAL; i++) {
        const j = i - HERO.length;
        const [type, list] = j < nHira ? (["hira", HIRA] as const) : j < nHira + nKata ? (["kata", KATA] as const) : (["kanji", KANJI] as const);
        let u: number, v: number;
        do {
          u = rand(-1.15, 1.15);
          v = rand(-1.15, 1.15);
        } while (Math.random() > THREE.MathUtils.smoothstep(Math.hypot(u, v), 0.15, 0.85) + 0.06);
        // more far characters than near ones
        addChar(pick(type, list), type, u, v, -45 + 55 * Math.pow(Math.random(), 1.25), false);
      }

      // Shooting star
      const trail = new THREE.Mesh(
        quad,
        new THREE.MeshBasicMaterial({
          map: canvasTex(256, 16, (g) => {
            const gr = g.createLinearGradient(0, 0, 256, 0);
            gr.addColorStop(0, "rgba(110,231,255,0)");
            gr.addColorStop(1, "#fff");
            g.fillStyle = gr;
            g.beginPath();
            g.ellipse(128, 8, 128, 4, 0, 0, 7);
            g.fill();
          }),
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      trail.visible = false;
      trail.scale.set(12, 0.35, 1);
      scene.add(trail);
      const shot = { wait: 2, life: 0, vx: 0, vy: 0 };

      // Constellation lines
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(8 * 3), 3));
      const lineMat = new THREE.LineBasicMaterial({ color: "#ffd479", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      const lines = new THREE.LineSegments(lineGeo, lineMat);
      lines.frustumCulled = false;
      scene.add(lines);
      const net = { wait: 4, age: 99, nodes: [] as CharState[] };

      function makeConstellation() {
        const dist = (a: CharState, b: CharState) => Math.hypot((a.px - b.px) * camera.aspect, a.py - b.py);
        const pool = chars.filter((c) => c.type === "kanji" && c.z > -28 && Math.abs(c.px) < 0.9 && Math.abs(c.py) < 0.9);
        if (pool.length < 3) return;
        const path = [pool.splice((Math.random() * pool.length) | 0, 1)[0]];
        while (path.length < 5 && pool.length) {
          const last = path[path.length - 1];
          pool.sort((a, b) => dist(a, last) - dist(b, last));
          if (dist(pool[0], last) > 0.65) break;
          path.push(pool.shift() as CharState);
        }
        if (path.length > 2) {
          net.nodes = path;
          net.age = 0;
        }
      }

      const MW = 900,
        MH = 900;
      const project = ([lon, lat]: [number, number]) => [450 + (lon - 137.2) * 0.81 * 54, 450 - (lat - 38) * 54] as [number, number];
      const trace = (g: CanvasRenderingContext2D) => {
        g.beginPath();
        JAPAN.forEach((r) => {
          r.forEach((pt, i) => {
            const [x, y] = project(pt as [number, number]);
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
          });
          g.closePath();
        });
      };
      const japan = new THREE.Group();
      scene.add(japan);
      function layer(map: THREE.Texture, w: number, h: number, order: number) {
        const m = new THREE.Mesh(quad, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        m.scale.set(w, h, 1);
        m.renderOrder = order;
        japan.add(m);
        return m;
      }
      const land = layer(
        canvasTex(MW * 2, MH * 2, (g) => {
          g.scale(2, 2);
          trace(g);
          g.fillStyle = "rgba(255,170,150,.2)";
          g.fill();
          g.shadowColor = "#ff9ec4";
          g.shadowBlur = 22;
          g.strokeStyle = "#ffd9b0";
          g.lineWidth = 2.5;
          g.lineJoin = "round";
          g.stroke();
          g.stroke();
        }),
        1,
        1,
        0
      );

      const glow = (inner: string, outer: string) =>
        canvasTex(64, 64, (g) => {
          const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          gr.addColorStop(0, inner);
          gr.addColorStop(1, outer);
          g.fillStyle = gr;
          g.fillRect(0, 0, 64, 64);
        });
      const warm = glow("rgba(255,235,190,1)", "rgba(255,150,90,0)");
      const local = (pt: [number, number]) => {
        const [x, y] = project(pt);
        return [x / MW - 0.5, 0.5 - y / MH] as [number, number];
      };
      // Sapporo, Sendai, Tokyo, Kyoto, Osaka, Hiroshima, Fukuoka
      const cities = (
        [
          [141.35, 43.06],
          [140.87, 38.27],
          [139.69, 35.69],
          [135.77, 35.01],
          [135.5, 34.69],
          [132.46, 34.39],
          [130.4, 33.59],
        ] as [number, number][]
      ).map(local);
      const lamps = cities.map(([x, y]) => {
        const m = layer(warm, 0.02, 0.02, 2);
        m.position.set(x, y, 0);
        return m;
      });
      const sparks = Array.from({ length: 14 }, () => layer(warm, 0.02, 0.02, 3)); // a light travelling north to south

      // Cozy extras: sakura petals, rising lanterns, fireflies
      const petalMap = canvasTex(64, 64, (g) => {
        g.fillStyle = "#ffc1dc";
        g.beginPath();
        g.moveTo(32, 60);
        g.bezierCurveTo(2, 40, 8, 6, 26, 6);
        g.lineTo(32, 16);
        g.lineTo(38, 6);
        g.bezierCurveTo(56, 6, 62, 40, 32, 60);
        g.fill();
      });
      const lanternMap = canvasTex(128, 128, (g) => {
        const h = g.createRadialGradient(64, 64, 10, 64, 64, 62);
        h.addColorStop(0, "rgba(255,150,70,.6)");
        h.addColorStop(1, "rgba(255,150,70,0)");
        g.fillStyle = h;
        g.fillRect(0, 0, 128, 128);
        g.fillStyle = "#ff9a56";
        g.beginPath();
        g.ellipse(64, 64, 22, 28, 0, 0, 7);
        g.fill();
        g.fillStyle = "#ffe0a3";
        g.beginPath();
        g.ellipse(64, 66, 11, 19, 0, 0, 7);
        g.fill();
        g.fillStyle = "#5a2430";
        g.fillRect(50, 33, 28, 7);
        g.fillRect(50, 89, 28, 7);
      });
      function drifters(map: THREE.Texture, n: number, size: number, vy: number, opacity: number, additive: boolean) {
        return Array.from({ length: n }, () => {
          const m = new THREE.Mesh(
            quad,
            new THREE.MeshBasicMaterial({
              map,
              transparent: true,
              opacity,
              depthWrite: false,
              side: THREE.DoubleSide,
              blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
            })
          );
          const d: Drifter = { m, u: rand(-1, 1), v: rand(-1.2, 1.2), z: rand(-22, 8), vy: vy * rand(0.6, 1.4), p: rand(0, 6.28), size: size * rand(0.6, 1.3) };
          scene.add(m);
          return d;
        });
      }
      const petals = drifters(petalMap, mobile ? 50 : 110, 0.65, -0.07, 0.75, false);
      const lanterns = drifters(lanternMap, mobile ? 5 : 10, 3.4, 0.025, 0.8, false);
      const flies = drifters(warm, mobile ? 25 : 55, 0.45, 0.008, 0.8, true);

      let time = 0;
      function cozy(dt: number, still: boolean) {
        const viewH = TAN * 40 * 2,
          side = Math.min(viewH, viewH * camera.aspect) * 0.97 * (900 / 790); // map sits at z = -10
        japan.position.set(0, still ? 0 : Math.sin(time * 0.45) * 0.5, -10);
        japan.scale.set(side, side, 1);
        (land.material as THREE.MeshBasicMaterial).opacity = 0.72 + 0.16 * Math.sin(time * 0.7);
        lamps.forEach((l, i) => l.scale.setScalar(0.018 + 0.008 * Math.sin(time * 2 - i * 0.9)));
        sparks.forEach((m, i) => {
          const t = ((((time * 0.11 - i * 0.008) % 1) + 1) % 1) * (cities.length - 1),
            a = Math.floor(t),
            f = t - a;
          const A = cities[a],
            B = cities[a + 1];
          m.position.set(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 0);
          m.scale.setScalar(0.018 * (1 - i / 15));
          m.visible = !still;
        });
        [petals, lanterns, flies].forEach((list, kind) =>
          list.forEach((d) => {
            const h = TAN * (30 - d.z);
            d.v += d.vy * dt;
            if (d.v < -1.25) d.v = 1.25;
            if (d.v > 1.25) d.v = -1.25;
            d.m.position.set(d.u * h * camera.aspect + Math.sin(time * 0.5 + d.p) * (kind === 0 ? 2.2 : 1), d.v * h, d.z);
            d.m.scale.set(d.size, d.size, 1);
            if (kind === 0) d.m.rotation.set(Math.sin(time * 1.3 + d.p), Math.sin(time * 0.9 + d.p), time * 0.6 + d.p);
            if (kind === 1) d.m.rotation.z = Math.sin(time * 0.8 + d.p) * 0.12;
            if (kind === 2) (d.m.material as THREE.MeshBasicMaterial).opacity = 0.2 + 0.7 * Math.max(0, Math.sin(time * 1.5 + d.p * 3));
          })
        );
      }

      // Plexus: drifting dots, joined when close; the cursor acts as one more dot
      const N = mobile ? 110 : 240,
        MAXL = N * 22;
      const nodes = Array.from({ length: N }, () => ({ u: rand(-1.1, 1.1), v: rand(-1.1, 1.1), du: rand(-0.025, 0.025), dv: rand(-0.025, 0.025), z: rand(-24, -14) }));
      const dyn = (n: number) => new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
      const dotGeo = new THREE.BufferGeometry(),
        webGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute("position", dyn(N));
      webGeo.setAttribute("position", dyn(MAXL * 2));
      webGeo.setAttribute("color", dyn(MAXL * 2));
      const dots = new THREE.Points(
        dotGeo,
        new THREE.PointsMaterial({ color: "#ffc7e2", size: 0.45, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      const web = new THREE.LineSegments(webGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      dots.frustumCulled = web.frustumCulled = false;
      dots.renderOrder = web.renderOrder = -1;
      scene.add(web, dots);
      const violet = new THREE.Color("#b48cff"),
        cyan = new THREE.Color("#6ee7ff");

      function plexus(dt: number, still: boolean) {
        const P = dotGeo.attributes.position.array as Float32Array,
          L = webGeo.attributes.position.array as Float32Array,
          C = webGeo.attributes.color.array as Float32Array;
        const h = TAN * 49,
          w = h * camera.aspect,
          reach = Math.min(10, w * 0.42);
        nodes.forEach((n, i) => {
          if (!still) {
            n.u += n.du * dt;
            n.v += n.dv * dt;
          }
          if (Math.abs(n.u) > 1.1) n.du = -Math.sign(n.u) * Math.abs(n.du);
          if (Math.abs(n.v) > 1.1) n.dv = -Math.sign(n.v) * Math.abs(n.dv);
          P[i * 3] = n.u * w;
          P[i * 3 + 1] = n.v * h;
          P[i * 3 + 2] = n.z;
        });
        let k = 0;
        function link(ax: number, ay: number, az: number, bx: number, by: number, bz: number, max: number, color: THREE.Color, strength: number) {
          const d = Math.hypot(ax - bx, ay - by);
          if (d >= max || k >= MAXL) return;
          // fainter with distance, and fainter over the map
          const centre = 0.35 + 0.65 * THREE.MathUtils.smoothstep(Math.hypot((ax + bx) / 2 / w, (ay + by) / 2 / h), 0.15, 0.7);
          const a = (1 - d / max) * strength * centre,
            o = k++ * 6;
          L.set([ax, ay, az, bx, by, bz], o);
          C.set([color.r * a, color.g * a, color.b * a, color.r * a, color.g * a, color.b * a], o);
        }
        for (let i = 0; i < N; i++) {
          const a = i * 3;
          for (let j = i + 1; j < N; j++) {
            const b = j * 3;
            link(P[a], P[a + 1], P[a + 2], P[b], P[b + 1], P[b + 2], reach, violet, 0.75);
          }
          if (pointer.on && !still) link(P[a], P[a + 1], P[a + 2], pointer.x * w, pointer.y * h, -19, reach * 2, cyan, 1);
        }
        webGeo.setDrawRange(0, k * 2);
        dotGeo.attributes.position.needsUpdate = webGeo.attributes.position.needsUpdate = webGeo.attributes.color.needsUpdate = true;
      }

      // Input
      const pointer = { x: 0, y: 0, on: false };
      function move(x: number, y: number) {
        pointer.x = (x / innerWidth) * 2 - 1;
        pointer.y = 1 - (y / innerHeight) * 2;
        pointer.on = true;
      }
      const release = () => {
        pointer.on = false;
      };
      addEventListener("mousemove", (e) => move(e.clientX, e.clientY), { signal: ac.signal });
      document.documentElement.addEventListener("mouseleave", release, { signal: ac.signal });
      for (const n of ["touchstart", "touchmove"] as const)
        addEventListener(
          n,
          (e) => {
            if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
          },
          { passive: true, signal: ac.signal }
        );
      for (const n of ["touchend", "touchcancel"] as const) addEventListener(n, release, { signal: ac.signal });

      const vec = new THREE.Vector3();
      let last = 0;
      let frame = 0;

      function update(dt: number, still: boolean) {
        time += dt;
        starMat.uniforms.time.value = time;

        const tx = pointer.on && !still ? pointer.x : 0,
          ty = pointer.on && !still ? pointer.y : 0;
        const k = ease(0.035, dt);
        camera.position.x += (tx * 2.6 - camera.position.x) * k;
        camera.position.y += (ty * 1.7 - camera.position.y) * k;
        camera.lookAt(0, 0, -12);
        camera.updateMatrixWorld();

        nebulae.forEach((n, i) => (n.material.rotation = Math.sin(time * 0.03 + i) * 0.25));

        for (const c of chars) {
          const halfH = TAN * (30 - c.z),
            halfW = halfH * camera.aspect;
          const s = c.speed,
            p = c.phase;
          let x = c.u * halfW + Math.sin(time * s * 0.5 + p) * 1.3;
          let y = c.v * halfH + Math.sin(time * s + p * 2) * 0.8;

          vec.set(x, y, c.z).project(camera);
          c.px = vec.x;
          c.py = vec.y;
          const dx = (vec.x - pointer.x) * (innerWidth / 2),
            dy = (vec.y - pointer.y) * (innerHeight / 2);
          const d = Math.hypot(dx, dy) || 1;
          const goal = pointer.on && !still ? Math.max(0, 1 - d / 170) : 0;
          c.near += (goal - c.near) * ease(0.06, dt);
          x += (dx / d) * c.near * 1.6;
          y += (dy / d) * c.near * 1.6;
          c.m.position.set(x, y, c.z);

          const pulse = c.hero ? Math.sin(time * 0.9 + p) : 0;
          const un = (c.m.material as THREE.ShaderMaterial).uniforms;
          un.size.value = c.size * (c.hero ? Math.min(1, camera.aspect * 0.6 + 0.4) : 1) * (1 + pulse * 0.09 + c.near * 0.15);
          un.angle.value = Math.sin(time * s * 0.7 + p) * 0.2; // about 11 degrees at most
          un.boost.value = c.near;
          const centre = 0.45 + 0.55 * THREE.MathUtils.smoothstep(Math.hypot(vec.x, vec.y), 0.15, 0.75);
          un.opacity.value = Math.min(1, c.alpha * centre * (1 + pulse * 0.15) + c.near * 0.5);
        }

        cozy(dt, still);
        plexus(dt, still);

        if (still) {
          trail.visible = false;
          lineMat.opacity = 0;
          return;
        }

        shot.wait -= dt;
        if (shot.wait <= 0) {
          const h = TAN * 45,
            w = h * camera.aspect,
            dir = Math.random() < 0.5 ? -1 : 1;
          trail.position.set(-dir * rand(0, w * 0.8), rand(h * 0.35, h * 0.95), -15);
          shot.vx = dir * rand(30, 42);
          shot.vy = -rand(10, 18);
          trail.rotation.z = Math.atan2(shot.vy, shot.vx);
          shot.life = 1.2;
          shot.wait = rand(3, 6);
        }
        shot.life -= dt;
        trail.visible = shot.life > 0;
        if (trail.visible) {
          trail.position.x += shot.vx * dt;
          trail.position.y += shot.vy * dt;
          (trail.material as THREE.MeshBasicMaterial).opacity = Math.sin((Math.PI * shot.life) / 1.2);
        }

        net.wait -= dt;
        net.age += dt;
        if (net.wait <= 0) {
          makeConstellation();
          net.wait = rand(8, 13);
        }
        lineMat.opacity = net.age < 5 ? Math.sin((Math.PI * net.age) / 5) * 0.35 : 0;
        if (net.age < 5) {
          const arr = lineGeo.attributes.position.array as Float32Array;
          arr.fill(0);
          for (let i = 0; i < net.nodes.length - 1; i++) {
            net.nodes[i].m.position.toArray(arr, i * 6);
            net.nodes[i + 1].m.position.toArray(arr, i * 6 + 3);
          }
          lineGeo.attributes.position.needsUpdate = true;
        }
      }

      function loop(now: number) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        update(dt, false);
        renderer.render(scene, camera);
        frame = requestAnimationFrame(loop);
      }

      // Reduced motion: draw a single still frame
      function start() {
        cancelAnimationFrame(frame);
        if (reduced.matches) {
          camera.position.set(0, 0, 30);
          chars.forEach((c) => (c.near = 0));
          update(0, true);
          renderer.render(scene, camera);
        } else {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        }
      }

      addEventListener(
        "resize",
        () => {
          size();
          start();
        },
        { signal: ac.signal }
      );
      reduced.addEventListener("change", start, { signal: ac.signal });
      size();
      start();

      disposeScene = () => {
        cancelAnimationFrame(frame);
        scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh & { material?: THREE.Material | THREE.Material[] };
          if (mesh.geometry) mesh.geometry.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
          for (const mat of mats) {
            const withMap = mat as THREE.Material & { map?: THREE.Texture | null };
            if (withMap.map) withMap.map.dispose();
            mat.dispose();
          }
        });
        if (scene.background instanceof THREE.Texture) scene.background.dispose();
        texCache.forEach((t) => t.dispose());
        renderer.dispose();
        cv.remove();
      };
    };

    void run();

    return () => {
      alive = false;
      ac.abort();
      if (disposeScene) disposeScene();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      // CSS sky identical to the scene gradient — also the no-WebGL fallback
      style={{ background: "linear-gradient(to bottom, #05030f 0%, #190c30 60%, #3a1830 100%)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: "radial-gradient(ellipse 45% 40% at 50% 50%, rgba(5,3,15,.2), transparent 100%)",
        }}
      />
    </div>
  );
}
