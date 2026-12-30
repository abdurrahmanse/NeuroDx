/** Point `degrees` round an ellipse centred on (cx, cy). Zero is three o'clock. */
export function polar(degrees: number, cx: number, cy: number, rx: number, ry = rx) {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: Math.round((cx + Math.cos(radians) * rx) * 10) / 10,
    y: Math.round((cy + Math.sin(radians) * ry) * 10) / 10,
  };
}
