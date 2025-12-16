import {chapter_01_quiz_data} from './chapter_01.js';
import {chapter_02_quiz_data} from './chapter_02.js';
import {chapter_03_quiz_data} from './chapter_03.js';
import {chapter_04_quiz_data} from './chapter_04.js';
import {chapter_05_quiz_data} from './chapter_05.js';
import {chapter_06_quiz_data} from './chapter_06.js';
import {chapter_07_quiz_data} from './chapter_07.js';
import {chapter_08_quiz_data} from './chapter_08.js';

const quiz_data = [];

quiz_data.push(...chapter_01_quiz_data);
quiz_data.push(...chapter_02_quiz_data);
quiz_data.push(...chapter_03_quiz_data);
quiz_data.push(...chapter_04_quiz_data);
quiz_data.push(...chapter_05_quiz_data);
quiz_data.push(...chapter_06_quiz_data);
quiz_data.push(...chapter_07_quiz_data);
quiz_data.push(...chapter_08_quiz_data);

export {quiz_data};