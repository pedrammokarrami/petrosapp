/**
 * Cubic Bezier path following utilities
 */

export interface Point {
  x: number;
  y: number;
}

/**
 * Calculate a point on a cubic Bezier curve
 * @param t - Progress along the curve (0 to 1)
 * @param p0 - Start point
 * @param p1 - First control point
 * @param p2 - Second control point
 * @param p3 - End point
 * @returns Point on the curve at time t
 */
export function pointOnCubicBezier(
  t: number,
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point
): Point {
  'worklet';
  
  const oneMinusT = 1 - t;
  const oneMinusTSquared = oneMinusT * oneMinusT;
  const oneMinusTCubed = oneMinusTSquared * oneMinusT;
  
  const tSquared = t * t;
  const tCubed = tSquared * t;
  
  const x = oneMinusTCubed * p0.x +
            3 * oneMinusTSquared * t * p1.x +
            3 * oneMinusT * tSquared * p2.x +
            tCubed * p3.x;
  
  const y = oneMinusTCubed * p0.y +
            3 * oneMinusTSquared * t * p1.y +
            3 * oneMinusT * tSquared * p2.y +
            tCubed * p3.y;
  
  return { x, y };
}

