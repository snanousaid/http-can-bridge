export const CAN_INTERFACE = process.env.CAN_INTERFACE ?? 'can0';
export const CAN_STATUS_ID = 0x105; // read door state: 0x00=close, 0x01=open
export const CAN_ACTION_ID = 0x107; // write door command: 0x08=open
export const HTTP_PORT = Number(process.env.HTTP_PORT) || 3001;
export const PYTHON_URL = process.env.PYTHON_URL ?? 'http://127.0.0.1:8000';
