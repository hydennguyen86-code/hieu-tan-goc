#!/usr/bin/env node
'use strict';
// [AD · B6] Generates lightweight metadata indexes:
//   js/mock-exams-index.js  (all 70 exams in KL.mockExams.FILES)
//   js/drills-index.js      (all 343 drills/*.js files and their course dependencies)
// So boot loads ~18 KB of metadata instead of 41 scripts (~2.0 MB).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

// Ordered drill files per course (preserving dependency order: tnxh3-hinh-1..4 before tnxh3-on-tap,
// and toan-ky-nang-them before toan3-bang-so-lieu).
const COURSE_DRILL_FILES = {
  toan3: ['toan-ky-nang-them', 'toan3-bang-so-lieu', 'toan3-on-cuoi-nam', 'toan3-hoc-ki-1', 'toan3-bo-sung', 'toan3-ung-dung-1', 'toan3-ung-dung-2', 'toan3-ung-dung-3', 'toan3-hai-buoc-1', 'toan3-hai-buoc-2', 'toan3-hai-buoc-3', 'toan3-ket-hop-1', 'toan3-ket-hop-2', 'toan3-ket-hop-3', 'toan3-uoc-luong-1', 'toan3-uoc-luong-2', 'toan3-tim-loi-1', 'toan3-tim-loi-2'],
  tnxh3: ['tnxh3-hinh-1', 'tnxh3-hinh-2', 'tnxh3-hinh-3', 'tnxh3-hinh-4', 'tnxh3-on-tap', 'tnxh3-bo-sung-1', 'tnxh3-bo-sung-2', 'tnxh3-bo-sung-3', 'tnxh3-ung-dung-1', 'tnxh3-ung-dung-2', 'tnxh3-ung-dung-3', 'tnxh3-ung-dung-4', 'tnxh3-ung-dung-5', 'tnxh3-hai-buoc-1', 'tnxh3-hai-buoc-2', 'tnxh3-hai-buoc-3', 'tnxh3-ket-hop-1', 'tnxh3-ket-hop-2', 'tnxh3-ket-hop-3', 'tnxh3-ket-hop-4', 'tnxh3-uoc-luong-1', 'tnxh3-uoc-luong-2', 'tnxh3-uoc-luong-3', 'tnxh3-uoc-luong-4', 'tnxh3-tim-loi-1', 'tnxh3-tim-loi-2', 'tnxh3-tim-loi-3', 'tnxh3-tim-loi-4'],
  toan7: ['toan7-skills', 'toan-ky-nang-them', 'toan7-on-tap', 'toan7-dinh-li-do-day', 'toan7-bo-sung', 'toan7-ung-dung-1', 'toan7-ung-dung-2', 'toan7-ung-dung-3', 'toan7-hai-buoc-1', 'toan7-hai-buoc-2', 'toan7-hai-buoc-3', 'toan7-ket-hop-1', 'toan7-ket-hop-2', 'toan7-ket-hop-3', 'toan7-uoc-luong-1', 'toan7-uoc-luong-2', 'toan7-tim-loi-1', 'toan7-tim-loi-2'],
  sinhhoc7: ['sinhhoc7-skills', 'sinh7-doi-song', 'sinh7-bo-sung', 'sinhhoc7-ung-dung-1', 'sinhhoc7-ung-dung-2', 'sinhhoc7-ung-dung-3', 'sinhhoc7-hai-buoc-1', 'sinhhoc7-hai-buoc-2', 'sinhhoc7-ket-hop-1', 'sinhhoc7-ket-hop-2', 'sinhhoc7-uoc-luong-1', 'sinhhoc7-uoc-luong-2', 'sinhhoc7-tim-loi-1', 'sinhhoc7-tim-loi-2'],
  hoahoc7: ['hoahoc7-on-tap', 'hoahoc7-ung-dung-1', 'hoahoc7-hai-buoc-1', 'hoahoc7-ket-hop-1', 'hoahoc7-uoc-luong-1', 'hoahoc7-tim-loi-1'],
  vatly7: ['vatly7-on-tap', 'vatly7-ung-dung-1', 'vatly7-ung-dung-2', 'vatly7-hai-buoc-1', 'vatly7-hai-buoc-2', 'vatly7-ket-hop-1', 'vatly7-ket-hop-2', 'vatly7-ket-hop-3', 'vatly7-uoc-luong-1', 'vatly7-uoc-luong-2', 'vatly7-uoc-luong-3', 'vatly7-tim-loi-1', 'vatly7-tim-loi-2', 'vatly7-tim-loi-3'],
  toan8: ['toan8-dai-so-1', 'toan8-hinh-1', 'toan8-dai-so', 'toan8-hinh-xac-suat', 'toan8-bai-moi', 'toan8-ung-dung-1', 'toan8-ung-dung-2', 'toan8-ung-dung-3', 'toan8-ung-dung-4', 'toan8-hai-buoc-1', 'toan8-hai-buoc-2', 'toan8-hai-buoc-3', 'toan8-hai-buoc-4', 'toan8-ket-hop-1', 'toan8-ket-hop-2', 'toan8-uoc-luong-1', 'toan8-uoc-luong-2', 'toan8-tim-loi-1', 'toan8-tim-loi-2'],
  hoahoc8: ['hoa8-on-tap'],
  vatly8: ['vatly8-on-tap'],
  sinhhoc8: ['sinh8-co-the', 'sinh8-moi-truong'],
  toan1: ['toan1-on-tap', 'toan1-ung-dung-1', 'toan1-ung-dung-2', 'toan1-uoc-luong-1', 'toan1-tim-loi-1', 'toan1-bai-moi-1', 'toan1-bai-moi-2', 'toan1-bai-moi-3', 'toan1-bai-moi-4', 'toan1-bai-moi-5', 'toan1-bai-moi-6', 'toan1-bai-moi-7', 'toan1-bai-moi-8', 'toan1-bai-moi-9', 'toan1-bai-moi-10', 'toan1-bai-moi-11', 'toan1-bai-moi-12', 'toan1-bai-moi-13', 'toan1-bai-moi-14', 'toan1-bai-moi-15', 'toan1-bai-moi-16', 'toan1-bai-moi-17', 'toan1-bai-moi-18', 'toan1-bai-moi-19', 'toan1-bai-moi-20'],
  toan2: ['toan2-on-tap', 'toan2-ung-dung-1', 'toan2-hai-buoc-1', 'toan2-ket-hop-1', 'toan2-uoc-luong-1', 'toan2-tim-loi-1', 'toan2-tim-loi-2', 'toan2-tim-loi-3', 'toan2-tim-loi-4', 'toan2-tim-loi-5', 'toan2-bai-moi-1', 'toan2-bai-moi-2', 'toan2-bai-moi-3', 'toan2-bai-moi-4', 'toan2-bai-moi-5', 'toan2-bai-moi-6', 'toan2-bai-moi-7', 'toan2-bai-moi-8', 'toan2-bai-moi-9', 'toan2-bai-moi-10', 'toan2-bai-moi-11'],
  tnxh1: ['tnxh1-on-tap', 'tnxh1-ung-dung-1', 'tnxh1-ung-dung-2', 'tnxh1-uoc-luong-1', 'tnxh1-tim-loi-1', 'tnxh1-bai-moi-1', 'tnxh1-bai-moi-2', 'tnxh1-bai-moi-3', 'tnxh1-bai-moi-4', 'tnxh1-bai-moi-5', 'tnxh1-bai-moi-6', 'tnxh1-bai-moi-7', 'tnxh1-bai-moi-8', 'tnxh1-bai-moi-9', 'tnxh1-bai-moi-10', 'tnxh1-bai-moi-11', 'tnxh1-bai-moi-12', 'tnxh1-bai-moi-13', 'tnxh1-bai-moi-14', 'tnxh1-bai-moi-15', 'tnxh1-bai-moi-16', 'tnxh1-bai-moi-17'],
  tnxh2: ['tnxh2-on-tap', 'tnxh2-ung-dung-1', 'tnxh2-hai-buoc-1', 'tnxh2-ket-hop-1', 'tnxh2-uoc-luong-1', 'tnxh2-tim-loi-1', 'tnxh2-bai-moi-1', 'tnxh2-bai-moi-2', 'tnxh2-bai-moi-3', 'tnxh2-bai-moi-4', 'tnxh2-bai-moi-5', 'tnxh2-bai-moi-6', 'tnxh2-bai-moi-7', 'tnxh2-bai-moi-8', 'tnxh2-bai-moi-9', 'tnxh2-bai-moi-10', 'tnxh2-tim-loi-2', 'tnxh2-tim-loi-3', 'tnxh2-tim-loi-4'],
  toan4: ['toan4-on-tap', 'toan4-ung-dung-1', 'toan4-hai-buoc-1', 'toan4-ket-hop-1', 'toan4-uoc-luong-1', 'toan4-tim-loi-1', 'toan4-tim-loi-2', 'toan4-tim-loi-3', 'toan4-tim-loi-4', 'toan4-bai-moi-1', 'toan4-bai-moi-2', 'toan4-bai-moi-3', 'toan4-bai-moi-4', 'toan4-bai-moi-5', 'toan4-bai-moi-6', 'toan4-bai-moi-7', 'toan4-bai-moi-8', 'toan4-bai-moi-9', 'toan4-bai-moi-10', 'toan4-bai-moi-11', 'toan4-bai-moi-12', 'toan4-bai-moi-13', 'toan4-bai-moi-14', 'toan4-bai-moi-15', 'toan4-bai-moi-16', 'toan4-bai-moi-17', 'toan4-bai-moi-18'],
  toan5: ['toan5-on-tap', 'toan5-ung-dung-1', 'toan5-hai-buoc-1', 'toan5-ket-hop-1', 'toan5-uoc-luong-1', 'toan5-tim-loi-1', 'toan5-tim-loi-2', 'toan5-tim-loi-3', 'toan5-tim-loi-4', 'toan5-tim-loi-5', 'toan5-bai-moi-1', 'toan5-bai-moi-2', 'toan5-bai-moi-3', 'toan5-bai-moi-4', 'toan5-bai-moi-5', 'toan5-bai-moi-6', 'toan5-bai-moi-7', 'toan5-bai-moi-8', 'toan5-bai-moi-9', 'toan5-bai-moi-10', 'toan5-bai-moi-11', 'toan5-bai-moi-12', 'toan5-bai-moi-13', 'toan5-bai-moi-14', 'toan5-bai-moi-15', 'toan5-bai-moi-16', 'toan5-bai-moi-17', 'toan5-bai-moi-18'],
  khoahoc4: ['khoahoc4-on-tap', 'khoahoc4-ung-dung-1', 'khoahoc4-hai-buoc-1', 'khoahoc4-ket-hop-1', 'khoahoc4-uoc-luong-1', 'khoahoc4-tim-loi-1', 'khoahoc4-tim-loi-2', 'khoahoc4-tim-loi-3', 'khoahoc4-bai-moi-1', 'khoahoc4-bai-moi-2', 'khoahoc4-bai-moi-3', 'khoahoc4-bai-moi-4', 'khoahoc4-bai-moi-5', 'khoahoc4-bai-moi-6', 'khoahoc4-bai-moi-7', 'khoahoc4-bai-moi-8', 'khoahoc4-bai-moi-9', 'khoahoc4-bai-moi-10', 'khoahoc4-bai-moi-11', 'khoahoc4-bai-moi-12'],
  khoahoc5: ['khoahoc5-on-tap', 'khoahoc5-ung-dung-1', 'khoahoc5-hai-buoc-1', 'khoahoc5-ket-hop-1', 'khoahoc5-uoc-luong-1', 'khoahoc5-tim-loi-1', 'khoahoc5-tim-loi-2', 'khoahoc5-tim-loi-3', 'khoahoc5-tim-loi-4', 'khoahoc5-bai-moi-1', 'khoahoc5-bai-moi-2', 'khoahoc5-bai-moi-3', 'khoahoc5-bai-moi-4', 'khoahoc5-bai-moi-5', 'khoahoc5-bai-moi-6', 'khoahoc5-bai-moi-7', 'khoahoc5-bai-moi-8', 'khoahoc5-bai-moi-9', 'khoahoc5-bai-moi-10', 'khoahoc5-bai-moi-11', 'khoahoc5-bai-moi-12', 'khoahoc5-bai-moi-13', 'khoahoc5-bai-moi-14', 'khoahoc5-bai-moi-15'],
  sinhhoc9: ['sinh9-on-tap'],
  vatly9: ['vatly9-on-tap'],
  hoahoc9: ['hoa9-on-tap'],
  sinhhoc6: ['sinh6-on-tap', 'sinhhoc6-ung-dung-1', 'sinhhoc6-ung-dung-2', 'sinhhoc6-hai-buoc-1', 'sinhhoc6-ket-hop-1', 'sinhhoc6-uoc-luong-1', 'sinhhoc6-tim-loi-1'],
  vatly6: ['vatly6-on-tap', 'vatly6-ung-dung-1', 'vatly6-ung-dung-2', 'vatly6-hai-buoc-1', 'vatly6-ket-hop-1', 'vatly6-uoc-luong-1', 'vatly6-tim-loi-1'],
  hoahoc6: ['hoa6-on-tap', 'hoahoc6-ung-dung-1', 'hoahoc6-hai-buoc-1', 'hoahoc6-ket-hop-1', 'hoahoc6-uoc-luong-1', 'hoahoc6-tim-loi-1'],
  toan6: ['toan6-hoc-ki-1', 'toan6-hoc-ki-2', 'toan6-ung-dung-1', 'toan6-ung-dung-2', 'toan6-hai-buoc-1', 'toan6-hai-buoc-2', 'toan6-ket-hop-1', 'toan6-ket-hop-2', 'toan6-uoc-luong-1', 'toan6-uoc-luong-2', 'toan6-tim-loi-1', 'toan6-tim-loi-2'],
  toan9: ['toan9-hoc-ki-1', 'toan9-hoc-ki-2']
};

function buildMockExamMeta() {
  const sandbox = { window: { KL: { examNodes: {} } } };
  sandbox.globalThis = sandbox.window;
  const run = (rel) => vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
  run('js/svg.js');
  run('js/mock-exams.js');
  const files = sandbox.window.KL.mockExams.FILES;
  const out = [];
  for (const f of files) {
    run('exams/' + f + '.js');
    const ex = sandbox.window.KL.mockExams.get(f);
    if (!ex) throw new Error('Exam file exams/' + f + '.js did not register id ' + f);
    const entry = {
      id: ex.id,
      course: ex.course,
      grade: ex.grade,
      month: ex.month,
      title: ex.title,
      minutes: ex.minutes
    };
    if (ex.year) entry.year = ex.year;
    if (ex.final) entry.final = ex.final;
    if (ex.scope) entry.scope = ex.scope;
    out.push(entry);
  }
  return out;
}

function buildDrillMeta() {
  const sandbox = { window: { KL: {} } };
  sandbox.globalThis = sandbox.window;
  const run = (rel) => vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
  run('js/svg.js');
  const allFiles = [
    'toan7-skills', 'sinhhoc7-skills', 'toan-ky-nang-them', 'vatly7-on-tap', 'hoahoc7-on-tap',
    'toan7-on-tap', 'toan3-bang-so-lieu', 'tnxh3-hinh-1', 'tnxh3-hinh-2', 'tnxh3-hinh-3',
    'tnxh3-hinh-4', 'tnxh3-on-tap', 'toan8-dai-so-1', 'toan8-hinh-1', 'toan8-dai-so', 'toan8-hinh-xac-suat', 'toan8-bai-moi', 'sinh7-doi-song', 'hoa8-on-tap', 'vatly8-on-tap', 'sinh8-co-the', 'sinh8-moi-truong', 'toan3-bo-sung', 'toan7-bo-sung', 'sinh7-bo-sung', 'tnxh3-bo-sung-1', 'tnxh3-bo-sung-2', 'tnxh3-bo-sung-3', 'toan3-ung-dung-1', 'toan3-ung-dung-2', 'toan3-ung-dung-3', 'toan7-ung-dung-1', 'toan7-ung-dung-2', 'toan7-ung-dung-3', 'vatly7-ung-dung-1', 'vatly7-ung-dung-2', 'hoahoc7-ung-dung-1', 'sinhhoc7-ung-dung-1', 'sinhhoc7-ung-dung-2', 'sinhhoc7-ung-dung-3', 'tnxh3-ung-dung-1', 'tnxh3-ung-dung-2', 'tnxh3-ung-dung-3', 'tnxh3-ung-dung-4', 'tnxh3-ung-dung-5', 'toan4-ung-dung-1', 'khoahoc4-ung-dung-1', 'toan5-ung-dung-1', 'khoahoc5-ung-dung-1', 'toan6-ung-dung-1', 'toan6-ung-dung-2', 'vatly6-ung-dung-1', 'vatly6-ung-dung-2', 'hoahoc6-ung-dung-1', 'sinhhoc6-ung-dung-1', 'sinhhoc6-ung-dung-2', 'toan8-ung-dung-1', 'toan8-ung-dung-2', 'toan8-ung-dung-3', 'toan8-ung-dung-4', 'toan2-ung-dung-1', 'tnxh2-ung-dung-1', 'toan3-hai-buoc-1', 'toan7-hai-buoc-1', 'toan3-hai-buoc-2', 'toan7-hai-buoc-2', 'vatly7-hai-buoc-1', 'sinhhoc7-hai-buoc-1', 'hoahoc7-hai-buoc-1', 'vatly7-hai-buoc-2', 'tnxh3-hai-buoc-1', 'tnxh3-hai-buoc-2', 'sinhhoc7-hai-buoc-2', 'tnxh3-hai-buoc-3', 'toan3-hai-buoc-3', 'toan7-hai-buoc-3', 'toan4-hai-buoc-1', 'khoahoc4-hai-buoc-1', 'toan5-hai-buoc-1', 'khoahoc5-hai-buoc-1', 'toan6-hai-buoc-1', 'toan6-hai-buoc-2', 'sinhhoc6-hai-buoc-1', 'hoahoc6-hai-buoc-1', 'vatly6-hai-buoc-1', 'toan8-hai-buoc-1', 'toan8-hai-buoc-2', 'toan8-hai-buoc-3', 'toan8-hai-buoc-4', 'toan1-on-tap', 'toan2-on-tap', 'tnxh1-on-tap', 'toan2-hai-buoc-1', 'tnxh2-hai-buoc-1', 'toan1-ung-dung-1', 'tnxh1-ung-dung-1', 'toan3-ket-hop-1', 'toan7-ket-hop-1', 'toan3-ket-hop-2', 'toan7-ket-hop-2', 'toan3-ket-hop-3', 'toan7-ket-hop-3', 'tnxh3-ket-hop-1', 'vatly7-ket-hop-1', 'tnxh3-ket-hop-2', 'hoahoc7-ket-hop-1', 'vatly7-ket-hop-2', 'tnxh3-ket-hop-3', 'sinhhoc7-ket-hop-1', 'sinhhoc7-ket-hop-2', 'tnxh3-ket-hop-4', 'vatly7-ket-hop-3', 'toan4-ket-hop-1', 'khoahoc4-ket-hop-1', 'toan5-ket-hop-1', 'khoahoc5-ket-hop-1', 'toan6-ket-hop-1', 'toan6-ket-hop-2', 'hoahoc6-ket-hop-1', 'vatly6-ket-hop-1', 'sinhhoc6-ket-hop-1', 'toan8-ket-hop-1', 'toan8-ket-hop-2', 'toan2-ket-hop-1', 'tnxh2-ket-hop-1', 'toan1-ung-dung-2', 'tnxh1-ung-dung-2', 'toan3-uoc-luong-1', 'toan3-uoc-luong-2', 'toan7-uoc-luong-1', 'toan7-uoc-luong-2', 'tnxh3-uoc-luong-1', 'vatly7-uoc-luong-1', 'tnxh3-uoc-luong-2', 'hoahoc7-uoc-luong-1', 'vatly7-uoc-luong-2', 'tnxh3-uoc-luong-3', 'sinhhoc7-uoc-luong-1', 'sinhhoc7-uoc-luong-2', 'tnxh3-uoc-luong-4', 'toan4-uoc-luong-1', 'vatly7-uoc-luong-3', 'khoahoc4-uoc-luong-1', 'toan5-uoc-luong-1', 'khoahoc5-uoc-luong-1', 'toan6-uoc-luong-1', 'toan6-uoc-luong-2', 'hoahoc6-uoc-luong-1', 'vatly6-uoc-luong-1', 'sinhhoc6-uoc-luong-1', 'toan8-uoc-luong-1', 'toan8-uoc-luong-2', 'toan2-uoc-luong-1', 'tnxh2-uoc-luong-1', 'toan1-uoc-luong-1', 'tnxh1-uoc-luong-1', 'toan3-tim-loi-1', 'toan3-tim-loi-2', 'toan7-tim-loi-1', 'toan7-tim-loi-2', 'tnxh3-tim-loi-1', 'tnxh3-tim-loi-2', 'tnxh3-tim-loi-3', 'tnxh3-tim-loi-4', 'vatly7-tim-loi-1', 'hoahoc7-tim-loi-1', 'vatly7-tim-loi-2', 'vatly7-tim-loi-3', 'sinhhoc7-tim-loi-1', 'sinhhoc7-tim-loi-2', 'toan4-tim-loi-1', 'toan4-tim-loi-2', 'toan4-tim-loi-3', 'toan4-tim-loi-4', 'khoahoc4-tim-loi-1', 'khoahoc4-tim-loi-2', 'khoahoc4-tim-loi-3', 'toan5-tim-loi-1', 'toan5-tim-loi-2', 'toan5-tim-loi-3', 'toan5-tim-loi-4', 'toan5-tim-loi-5', 'khoahoc5-tim-loi-1', 'khoahoc5-tim-loi-2', 'khoahoc5-tim-loi-3', 'khoahoc5-tim-loi-4', 'toan6-tim-loi-1', 'toan6-tim-loi-2', 'hoahoc6-tim-loi-1', 'vatly6-tim-loi-1', 'sinhhoc6-tim-loi-1', 'toan8-tim-loi-1', 'toan8-tim-loi-2', 'toan2-tim-loi-1', 'toan2-tim-loi-2', 'toan2-tim-loi-3', 'toan2-tim-loi-4', 'toan2-tim-loi-5', 'tnxh2-tim-loi-1', 'toan1-tim-loi-1', 'tnxh1-tim-loi-1', 'toan2-bai-moi-1', 'tnxh2-bai-moi-1', 'toan1-bai-moi-1', 'tnxh1-bai-moi-1', 'toan2-bai-moi-2', 'tnxh2-bai-moi-2', 'toan1-bai-moi-2', 'tnxh1-bai-moi-2', 'toan1-bai-moi-3', 'tnxh1-bai-moi-3', 'toan1-bai-moi-4', 'tnxh1-bai-moi-4', 'toan1-bai-moi-5', 'toan1-bai-moi-6', 'toan1-bai-moi-7', 'toan1-bai-moi-8', 'tnxh1-bai-moi-6', 'tnxh1-bai-moi-7', 'tnxh1-bai-moi-8', 'toan1-bai-moi-9', 'toan1-bai-moi-10', 'toan1-bai-moi-11', 'toan1-bai-moi-12', 'toan1-bai-moi-13', 'toan1-bai-moi-14', 'toan1-bai-moi-15', 'toan1-bai-moi-16', 'toan1-bai-moi-17', 'toan1-bai-moi-18', 'toan1-bai-moi-19', 'toan1-bai-moi-20', 'tnxh1-bai-moi-11', 'tnxh1-bai-moi-12', 'tnxh1-bai-moi-13', 'tnxh1-bai-moi-14', 'tnxh1-bai-moi-15', 'tnxh1-bai-moi-16', 'tnxh1-bai-moi-17', 'tnxh1-bai-moi-9', 'tnxh1-bai-moi-10', 'tnxh1-bai-moi-5', 'toan2-bai-moi-3', 'tnxh2-bai-moi-3', 'toan2-bai-moi-4', 'tnxh2-bai-moi-4', 'toan2-bai-moi-5', 'tnxh2-bai-moi-5', 'toan2-bai-moi-6', 'tnxh2-bai-moi-6', 'toan2-bai-moi-7', 'toan4-bai-moi-1', 'khoahoc4-bai-moi-1', 'toan5-bai-moi-1', 'toan5-bai-moi-2', 'khoahoc5-bai-moi-1', 'toan4-bai-moi-2', 'khoahoc4-bai-moi-2', 'toan5-bai-moi-3', 'khoahoc5-bai-moi-2', 'toan4-bai-moi-3', 'khoahoc4-bai-moi-3', 'toan4-bai-moi-4', 'toan5-bai-moi-4', 'khoahoc5-bai-moi-3', 'toan5-bai-moi-5', 'khoahoc5-bai-moi-4', 'toan4-bai-moi-5', 'khoahoc4-bai-moi-4', 'toan4-bai-moi-6', 'toan5-bai-moi-6', 'khoahoc5-bai-moi-5', 'toan4-bai-moi-7', 'toan5-bai-moi-7', 'khoahoc4-bai-moi-5', 'khoahoc5-bai-moi-6', 'toan4-bai-moi-8', 'toan5-bai-moi-8', 'khoahoc4-bai-moi-6', 'toan4-bai-moi-9', 'toan5-bai-moi-9', 'toan4-bai-moi-10', 'toan5-bai-moi-10', 'khoahoc4-bai-moi-7', 'khoahoc5-bai-moi-7', 'toan4-bai-moi-11', 'toan5-bai-moi-11', 'khoahoc4-bai-moi-8', 'khoahoc5-bai-moi-8', 'toan4-bai-moi-12', 'toan5-bai-moi-12', 'khoahoc4-bai-moi-9', 'khoahoc5-bai-moi-9', 'toan4-bai-moi-13', 'toan5-bai-moi-13', 'khoahoc4-bai-moi-10', 'khoahoc5-bai-moi-10', 'toan4-bai-moi-14', 'toan5-bai-moi-14', 'khoahoc4-bai-moi-11', 'khoahoc5-bai-moi-11', 'toan4-bai-moi-15', 'toan5-bai-moi-15', 'khoahoc4-bai-moi-12', 'khoahoc5-bai-moi-12', 'toan4-bai-moi-16', 'toan5-bai-moi-16', 'khoahoc5-bai-moi-13', 'toan4-bai-moi-17', 'toan5-bai-moi-17', 'khoahoc5-bai-moi-14', 'toan4-bai-moi-18', 'toan5-bai-moi-18', 'khoahoc5-bai-moi-15', 'toan2-bai-moi-8', 'toan2-bai-moi-9', 'toan2-bai-moi-10', 'toan2-bai-moi-11', 'tnxh2-bai-moi-7', 'tnxh2-bai-moi-8', 'tnxh2-bai-moi-9', 'tnxh2-bai-moi-10', 'tnxh2-tim-loi-2', 'tnxh2-tim-loi-3', 'tnxh2-tim-loi-4', 'tnxh2-on-tap', 'toan4-on-tap', 'toan5-on-tap', 'khoahoc4-on-tap', 'khoahoc5-on-tap', 'sinh9-on-tap', 'vatly9-on-tap', 'hoa9-on-tap', 'sinh6-on-tap', 'vatly6-on-tap', 'hoa6-on-tap', 'toan6-hoc-ki-1', 'toan6-hoc-ki-2', 'toan9-hoc-ki-1', 'toan9-hoc-ki-2'
  ];
  for (const f of allFiles) run('drills/' + f + '.js');
  run('js/drills.js');
  run('drills/toan3-on-cuoi-nam.js');
  run('drills/toan3-hoc-ki-1.js');
  run('drills/toan7-dinh-li-do-day.js');

  const sets = [];
  const drillSets = sandbox.window.KL.drillSets || {};
  const sem = sandbox.window.KL.semesterExams || {};
  for (const course of Object.keys(drillSets)) {
    for (const id of drillSets[course]) {
      const ex = sem[id];
      if (!ex) continue;
      sets.push({
        id: ex.id,
        course: ex.course,
        grade: ex.grade,
        title: ex.title
      });
    }
  }
  return { courseFiles: COURSE_DRILL_FILES, sets };
}

function main() {
  const exams = buildMockExamMeta();
  const examBody = '// Generated by tools/split-exams.js from exams/*.js\n'
    + '(function(KL){\n'
    + '  var items = ' + JSON.stringify(exams) + ';\n'
    + '  if (KL.mockExams && typeof KL.mockExams.registerMeta === "function") KL.mockExams.registerMeta(items);\n'
    + '  else KL.mockExamIndexData = items;\n'
    + '})(window.KL = window.KL || {});\n';
  fs.writeFileSync(path.join(ROOT, 'js', 'mock-exams-index.js'), examBody, 'utf8');

  const drills = buildDrillMeta();
  const drillBody = '// Generated by tools/split-exams.js from drills/*.js\n'
    + '(function(KL){\n'
    + '  var data = ' + JSON.stringify(drills) + ';\n'
    + '  if (KL.drills && typeof KL.drills.registerMeta === "function") KL.drills.registerMeta(data.sets, data.courseFiles);\n'
    + '  else KL.drillIndexData = data;\n'
    + '})(window.KL = window.KL || {});\n';
  fs.writeFileSync(path.join(ROOT, 'js', 'drills-index.js'), drillBody, 'utf8');

  if (require.main === module) {
    console.log('Generated js/mock-exams-index.js:', exams.length, 'exams,', Buffer.byteLength(examBody), 'bytes');
    console.log('Generated js/drills-index.js:', drills.sets.length, 'drill sets,', Buffer.byteLength(drillBody), 'bytes');
  }
}

if (require.main === module) main();
module.exports = { COURSE_DRILL_FILES, buildMockExamMeta, buildDrillMeta };
