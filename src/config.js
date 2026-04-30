module.exports = {
  CAN_INTERFACE: process.env.CAN_INTERFACE || 'can0',
  CAN_STATUS_ID: 0x105,  // read door state: 0x00=close, 0x01=open
  CAN_ACTION_ID: 0x107,  // write door command: 0x08=open
  HTTP_PORT: process.env.HTTP_PORT || 3001,
  PYTHON_URL: process.env.PYTHON_URL || 'http://127.0.0.1:8000',
};
