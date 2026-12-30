import { InvNonInvLab, IntDiffLab, SchmittZenerLab, SlewRateLab } from './Ch1Labs';
import { ApproxSPlaneLab, SallenKeyLab, MfbStateVarLab } from './Ch2Labs';
import { InstAmpLab, OtaAmLab, LogAntilogLab } from './Ch3Labs';

export const SIMULATOR_REGISTRY = {
  'ch1-inv-noninv': {
    title: 'Inverting, Non-Inverting & Voltage Follower Lab',
    component: InvNonInvLab,
  },
  'ch1-int-diff': {
    title: 'Integrator & Differentiator Waveform Lab',
    component: IntDiffLab,
  },
  'ch1-schmitt-zener': {
    title: 'Schmitt Trigger & Zener-Bounded Comparator Lab',
    component: SchmittZenerLab,
  },
  'ch1-slew-rate': {
    title: 'Op-Amp Slew Rate Distortion Lab',
    component: SlewRateLab,
  },
  'ch2-approx-splane': {
    title: 'Butterworth vs. Chebyshev vs. Bessel Bode & s-Plane Lab',
    component: ApproxSPlaneLab,
  },
  'ch2-sallen-key': {
    title: 'Sallen-Key LPF & HPF Interactive Lab',
    component: SallenKeyLab,
  },
  'ch2-mfb-sv': {
    title: 'MFB & State-Variable BPF / Notch BSF Lab',
    component: MfbStateVarLab,
  },
  'ch3-inst-amp': {
    title: 'AD622 Instrumentation Amplifier Lab',
    component: InstAmpLab,
  },
  'ch3-ota-am': {
    title: 'LM13700 OTA Amplitude Modulator Lab',
    component: OtaAmLab,
  },
  'ch3-log-antilog': {
    title: 'Diode / BJT Log & Antilog Transfer Curve Lab',
    component: LogAntilogLab,
  },
};
