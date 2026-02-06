import { MathUtils } from 'three';

export const damp = (current, target, lambda, delta) =>
  MathUtils.damp(current, target, lambda, delta);
