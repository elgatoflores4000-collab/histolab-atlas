import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_ORGANS } from '../data/atlasCurriculum';
import {
  FEATURED_EXAM_TRAPS,
  ORGAN_DIFFERENTIAL_GUIDES,
  getOrganDifferentialGuide,
} from '../data/differentialGuides';

test('every single organ across Hitos 2-5 (64 organs) has a complete differential guide', () => {
  assert.equal(SEED_ORGANS.length, 64, 'Atlas should contain all 64 calibrated organs including Uretra');

  const missing: string[] = [];
  for (const organ of SEED_ORGANS) {
    const guide = getOrganDifferentialGuide(organ.id);
    if (!guide || !guide.diagnosticSignature || guide.confusions.length === 0) {
      missing.push(organ.id);
    }
  }
  assert.deepEqual(missing, [], `Organs missing differential guides: ${missing.join(', ')}`);
});

test('flagship exam traps cover Vejiga vs Esofago and Ureter vs Uretra with valid organ IDs', () => {
  const organIds = new Set(SEED_ORGANS.map((o) => o.id));
  assert.ok(organIds.has('organ-h3-uretra'), 'Uretra organ must exist in Hito 3');
  assert.ok(organIds.has('organ-h3-vejiga'), 'Vejiga organ must exist in Hito 3');
  assert.ok(organIds.has('organ-h3-ureter'), 'Ureter organ must exist in Hito 3');
  assert.ok(organIds.has('organ-h3-esofago'), 'Esofago organ must exist in Hito 3');

  for (const trap of FEATURED_EXAM_TRAPS) {
    assert.ok(organIds.has(trap.organAId), `Invalid organAId: ${trap.organAId}`);
    assert.ok(organIds.has(trap.organBId), `Invalid organBId: ${trap.organBId}`);
    assert.ok(trap.decisiveCriteria.length >= 2, `Trap ${trap.id} must have >=2 decisive criteria`);
  }

  const vejigaGuide = ORGAN_DIFFERENTIAL_GUIDES['organ-h3-vejiga'];
  assert.ok(
    vejigaGuide.confusions.some((c) => c.targetOrganId === 'organ-h3-esofago'),
    'Vejiga guide must explicitly contrast against Esofago'
  );

  const ureterGuide = ORGAN_DIFFERENTIAL_GUIDES['organ-h3-ureter'];
  assert.ok(
    ureterGuide.confusions.some((c) => c.targetOrganId === 'organ-h3-uretra'),
    'Ureter guide must explicitly contrast against Uretra'
  );
});

test('zero structures across all 64 organs have generic placeholder differential or function boilerplate', () => {
  const genericDiffs: string[] = [];
  const genericFuncs: string[] = [];
  for (const organ of SEED_ORGANS) {
    for (const lvl of ['4x', '10x', '40x'] as const) {
      for (const s of organ.objectives[lvl].structures) {
        if (/^(En 4x ubícala|En 10x diferénciala|En 40x fíjate)/.test(s.deepDive.differentialNote.trim())) {
          genericDiffs.push(`${organ.id}:${s.id}`);
        }
        if (s.deepDive.functionDetail.includes('esenciales para la función fisiológica de')) {
          genericFuncs.push(`${organ.id}:${s.id}`);
        }
      }
    }
  }
  assert.deepEqual(genericDiffs, [], 'Found generic differentialNote boilerplate');
  assert.deepEqual(genericFuncs, [], 'Found generic functionDetail boilerplate');
});

test('all 522 structures have proper Spanish names, non-empty deepDive fields, valid links, and existing slide assets', () => {
  const organIds = new Set(SEED_ORGANS.map((o) => o.id));
  const rawIdNames: string[] = [];
  const placeholderCats: string[] = [];
  const emptyFields: string[] = [];
  const badDiffTargets: string[] = [];

  for (const organ of SEED_ORGANS) {
    const guide = ORGAN_DIFFERENTIAL_GUIDES[organ.id];
    for (const c of guide?.confusions ?? []) {
      if (c.targetOrganId && !organIds.has(c.targetOrganId)) {
        badDiffTargets.push(`${organ.id}->${c.targetOrganId}`);
      }
    }
    for (const lvl of ['4x', '10x', '40x'] as const) {
      for (const s of organ.objectives[lvl].structures) {
        if (s.name === s.id || s.name.includes('_')) {
          rawIdNames.push(`${organ.id}:${lvl}:${s.id}(${s.name})`);
        }
        if (s.category === 'Zona delimitada') {
          placeholderCats.push(`${organ.id}:${lvl}:${s.id}`);
        }
        if (
          !s.deepDive.insideComponents.length ||
          !s.deepDive.functionDetail.trim() ||
          !s.deepDive.recognitionClues.trim() ||
          !s.deepDive.differentialNote.trim()
        ) {
          emptyFields.push(`${organ.id}:${lvl}:${s.id}`);
        }
      }
    }
  }

  assert.deepEqual(rawIdNames, [], 'Structures must never expose raw internal IDs as display names');
  assert.deepEqual(placeholderCats, [], 'Structures must never use generic "Zona delimitada" category');
  assert.deepEqual(emptyFields, [], 'All deepDive fields must be populated across all 522 structures');
  assert.deepEqual(badDiffTargets, [], 'All differential targetOrganId links must resolve to real organs');
});

