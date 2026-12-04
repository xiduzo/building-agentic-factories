precision mediump float;
/** @resolution */
uniform vec2 u_resolution;
/**
 * @label Ink
 * @color
 * @default #121417
 */
uniform vec3 u_ink;
/**
 * @label Spacing
 * @default 6
 * @range 2, 30
 */
uniform float u_spacing;
/**
 * @label Angle
 * @default 45
 * @range -90, 90
 */
uniform float u_angle;
/**
 * @label Weight
 * @default 0.8
 * @range 0.2, 4
 */
uniform float u_weight;
void main(){
  float a=radians(u_angle);
  float v=dot(gl_FragCoord.xy,vec2(cos(a),sin(a)));
  float d=abs(fract(v/u_spacing)-0.5)*u_spacing;
  float m=1.0-smoothstep(u_weight*0.5-0.5,u_weight*0.5+0.5,d);
  gl_FragColor=vec4(u_ink*m,m);
}