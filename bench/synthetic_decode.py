#!/usr/bin/env python3
"""Synthetic decode benchmark: known chord runs (1/2/4/8 beats) at known
emission gains, through metrical Viterbi + merge_short. Measures how many
real changes the pipeline merging/thresholds delete, per knob setting.
No audio: emissions are constructed, so this isolates decode/merge loss
from network loss. Run: python3 bench/synthetic_decode.py"""
import os, sys, itertools
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'python'))
import numpy as np
import meter as mt

rng = np.random.default_rng(7)
S = 9  # 0=N + 8 chords

def make(run_len, gain, n_runs=24):
    truth = []
    c = 1
    for r in range(n_runs):
        truth += [c] * run_len
        c = 1 + (c % 8)
    truth = np.array(truth)
    em = -gain + rng.normal(0, 0.35, (S, len(truth)))
    em[truth, np.arange(len(truth))] = rng.normal(0, 0.2, len(truth))
    em[0] = -9
    return truth, em

def score(truth, path):
    acc = float((truth == path).mean())
    tc = set(np.where(np.diff(truth) != 0)[0] + 1)
    pc = set(np.where(np.diff(path) != 0)[0] + 1)
    rec = len(tc & pc) / max(len(tc), 1)
    prec = len(tc & pc) / max(len(pc), 1)
    return acc, rec, prec

def run(cp4, min_beats, keep_gain):
    os.environ['GK_CP4'] = cp4
    rows = []
    for run_len in (1, 2, 4, 8):
        for gain in (0.8, 1.6, 3.2):
            accs = []
            for trial in range(6):
                truth, em = make(run_len, gain)
                em_t = 0.5 * em
                path, pos, _ = mt.metrical_viterbi(em_t, 4)
                path = mt.merge_short(path, em_t, min_beats, keep_gain)
                accs.append(score(truth, path))
            a = np.mean(accs, axis=0)
            rows.append((run_len, gain, *a))
    return rows

if __name__ == '__main__':
    settings = [
        ('v7.4 defaults', '0.25,0.005,0.03,0.005', 4, 1.0),
        ('keep_gain .5', '0.25,0.005,0.03,0.005', 4, 0.5),
        ('min_beats 2', '0.25,0.005,0.03,0.005', 2, 0.5),
        ('cp off-bar .02', '0.30,0.02,0.06,0.02', 2, 0.5),
        ('v7.9 defaults cp .05/.1', '0.35,0.05,0.10,0.05', 2, 0.5),
    ]
    for name, cp, mb, kg in settings:
        rows = run(cp, mb, kg)
        print(f"\n{name}  cp4={cp} min_beats={mb} keep_gain={kg}")
        print(' run gain   acc  change_rec change_prec')
        for r in rows:
            print(f" {r[0]:3d} {r[1]:4.1f}  {r[2]:.3f}   {r[3]:.3f}      {r[4]:.3f}")
        print(' mean acc %.3f rec %.3f prec %.3f' % tuple(np.mean([r[2:] for r in rows], axis=0)))
