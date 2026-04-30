import axios from 'axios';
import { CAN_INTERFACE, CAN_STATUS_ID, CAN_ACTION_ID, PYTHON_URL } from './config';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const can = require('socketcan');

interface CanMessage {
  id: number;
  data: Buffer;
}

interface RawChannel {
  addListener(event: 'onMessage', listener: (msg: CanMessage) => void): void;
  start(): void;
  send(msg: { id: number; data: Buffer }): void;
}

let channel: RawChannel | null = null;
let lastDoorState: number | null = null; // null=unknown, 0x00=close, 0x01=open

export function initCan(): void {
  try {
    channel = can.createRawChannel(CAN_INTERFACE, true) as RawChannel;
    channel.addListener('onMessage', onCanMessage);
    channel.start();
    console.log(`CAN listening on ${CAN_INTERFACE}`);
  } catch (error) {
    console.error(`Failed to open CAN channel: ${(error as Error).message}`);
    process.exit(1);
  }
}

function onCanMessage(msg: CanMessage): void {
  
  if (msg.id !== CAN_STATUS_ID) return;
  console.log(msg.data)
  const state = msg.data[0];
  

  // POST only on transition open → close
  if (state === 0x00 && lastDoorState === 0x01) {
    console.log('CAN: door closed (state change) — POST /capture_and_process');
    axios
      .post(`${PYTHON_URL}/capture_and_process`, { status: 'close' })
      .catch((e: Error) => console.error('capture_and_process error:', e.message));
  }

  lastDoorState = state;
}

export function sendOpen(): void {
  if (!channel) throw new Error('CAN channel not initialized');
  channel.send({ id: CAN_ACTION_ID, data: Buffer.from([0x08]) });
  console.log('CAN: sent open (0x08) on ID 0x107');
}
