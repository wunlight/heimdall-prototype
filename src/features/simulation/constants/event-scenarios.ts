import type { EventSequence } from '../types/simulation-event.type'

export const eventScenarios: EventSequence[] = [
  {
    id: 'scenario-smoke-detection',
    name: 'Smoke Detection',
    steps: [
      {
        id: 'smoke-01',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'warning',
        delayMs: 0,
      },
      {
        id: 'smoke-02',
        deviceId: 'bldg_1_flr_1_dev_2',
        status: 'alarm',
        delayMs: 4000,
      },
      {
        id: 'smoke-03',
        deviceId: 'bldg_1_flr_1_dev_3',
        status: 'alarm',
        delayMs: 7000,
      },
      {
        id: 'smoke-04',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'normal',
        delayMs: 15000,
      },
    ],
  },

  {
    id: 'scenario-heat-escalation',
    name: 'Heat Escalation',
    steps: [
      {
        id: 'heat-01',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'warning',
        delayMs: 0,
      },
      {
        id: 'heat-02',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'alarm',
        delayMs: 6000,
      },
      {
        id: 'heat-03',
        deviceId: 'bldg_1_flr_1_dev_4',
        status: 'alarm',
        delayMs: 9000,
      },
      {
        id: 'heat-04',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'normal',
        delayMs: 20000,
      },
    ],
  },

  {
    id: 'scenario-device-recovery',
    name: 'Device Recovery',
    steps: [
      {
        id: 'recovery-01',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'alarm',
        delayMs: 0,
      },
      {
        id: 'recovery-02',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'warning',
        delayMs: 8000,
      },
      {
        id: 'recovery-03',
        deviceId: 'bldg_1_flr_1_dev_1',
        status: 'normal',
        delayMs: 12000,
      },
    ],
  },
]
