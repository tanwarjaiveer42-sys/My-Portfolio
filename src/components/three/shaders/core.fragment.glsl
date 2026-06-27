uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vec3 viewDir = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.5);

  float mixFactor = sin(uTime * 0.4 + vPosition.y * 1.5) * 0.5 + 0.5;
  vec3 baseColor = mix(uColorA, uColorB, mixFactor);

  vec3 glow = baseColor * fresnel * 1.8;
  vec3 core = baseColor * 0.35;

  gl_FragColor = vec4(core + glow, fresnel * 0.85 + 0.25);
}
