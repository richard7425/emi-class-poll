// Live polls for World Englishes Unit 12 (English as the Medium of Instruction).
// One round = one moment in the lesson. "compare" shows the round next to an earlier one.
window.POLL_API = window.POLL_API || '';   // set in config.js

const AGREE3 = ['Agree', 'Not sure', 'Disagree'];
const AGREE4 = ['Strongly agree', 'Agree', 'Disagree', 'Strongly disagree'];
const CLAIM1 = 'Learning your subject in English makes your English better, and you still learn the subject just as well.';
const CLAIM2 = 'If a course is taught in English, the students who suffer most are the ones with the weakest English.';
const NTUST = 'NTUST should teach more of its courses in English.';

window.ROUNDS = [
  { id: 'r1', short: 'Our evidence', title: 'Our own evidence', zh: '我們自己的數據',
    qs: [
      { id: 'q1', text: 'How many of your courses this semester are taught in English?', opts: ['0', '1', '2', '3', '4 or more'] },
      { id: 'q2', text: 'In those courses, do you ask fewer questions than in Mandarin courses?',
        opts: ['A lot fewer', 'A little fewer', 'About the same', 'More', 'I have no English-taught course'] },
      { id: 'q3', text: 'Do you take notes in English, Mandarin, or both?', opts: ['English', 'Mandarin', 'Both'] },
      { id: 'q4', text: 'Have you ever avoided a course because it was taught in English?', opts: ['Yes', 'No'] },
    ] },
  { id: 'r2', short: 'Two claims', title: 'Two claims: start of the lesson', zh: '兩個說法（上課前）',
    qs: [ { id: 'c1', text: CLAIM1, opts: AGREE3 }, { id: 'c2', text: CLAIM2, opts: AGREE3 } ] },
  { id: 'r3', short: 'Before', title: 'Before the council', zh: '會議前',
    qs: [ { id: 'n1', text: NTUST, opts: AGREE4 } ] },
  { id: 'r4', short: 'Council', title: 'After the council meeting', zh: '會議後',
    qs: [ { id: 'm1', text: 'Which person at the meeting convinced you most?',
      opts: ['Professor Chen', 'Dr. Wang', 'The Dean', 'Mei', 'Lena', 'The manager', 'The parent', 'The student rep'] } ] },
  { id: 'r5', short: 'After', title: 'After: did anyone change their mind?', zh: '寫完之後', compare: 'r3',
    qs: [ { id: 'n1', text: NTUST, opts: AGREE4 } ] },
  { id: 'r6', short: 'Hard question', title: 'The hard question', zh: '最難的問題',
    qs: [
      { id: 'h1', text: 'You are in an English-medium course right now. What has it cost you most?',
        opts: ['A question I did not ask', 'An idea I could not say', 'More time for reading', 'Nothing'] },
      { id: 'h2', text: 'Would this course be better in Mandarin?', opts: ['Yes', 'No, the cost is worth it', 'Some parts'] },
    ] },
  { id: 'r7', short: 'Claims again', title: 'Two claims: end of the lesson', zh: '兩個說法（下課前）', compare: 'r2',
    qs: [ { id: 'c1', text: CLAIM1, opts: AGREE3 }, { id: 'c2', text: CLAIM2, opts: AGREE3 } ] },
];

window.pollGet = async function (params) {
  const url = window.POLL_API + '?' + new URLSearchParams(params).toString();
  const r = await fetch(url, { cache: 'no-store' });
  return r.json();
};
