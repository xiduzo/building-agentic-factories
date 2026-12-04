precision mediump float;
/** @resolution */
uniform vec2 u_resolution;
/**
 * @label Ink
 * @color
 * @default #1D2A44
 */
uniform vec3 u_ink;
/**
 * @label Cell
 * @default 5
 * @range 2, 20
 */
uniform float u_cell;
/**
 * @label Tone
 * @default 0.4
 * @range 0, 1
 */
uniform float u_tone;
void main(){
  float a=0.7853981;
  mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));
  vec2 p=r*gl_FragCoord.xy/u_cell;
  vec2 f=fract(p)-0.5;
  float d=length(f);
  float rad=sqrt(u_tone)*0.62;
  float m=1.0-smoothstep(rad-0.08,rad+0.08,d);
  gl_FragColor=vec4(u_ink*m,m);
}