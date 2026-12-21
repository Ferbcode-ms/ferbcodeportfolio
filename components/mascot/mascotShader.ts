export const MASCOT_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const MASCOT_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uScene;
uniform vec3 uClip;
uniform vec2 uTug;
uniform vec3 uInk;
uniform vec3 uPaper;
uniform vec4 uPrint;

varying vec2 vUv;

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}

float bayer4(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

void main() {
  vec4 color = texture2D(uScene, vUv);
  vec2 from = gl_FragCoord.xy - uClip.xy;
  vec2 along = uTug * clamp(dot(from, uTug) / (dot(uTug, uTug) + 1e-4), 0.0, 1.0);
  float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float key = (noise + clamp((uPrint.z - gl_FragCoord.y) / uPrint.w, 0.0, 1.0)) / 2.0;

  if (color.a < 0.5 || distance(from, along) > uClip.z || key >= uPrint.x) discard;

  float light = pow(dot(color.rgb, vec3(0.2126, 0.7152, 0.0722)), 1.0 / 2.2);
  gl_FragColor = vec4(key < uPrint.y && light > bayer4(gl_FragCoord.xy) ? uPaper : uInk, 1.0);
}
`;
