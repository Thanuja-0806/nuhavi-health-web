const net = require('net');

const server = net.createServer();
server.once('error', (err) => {
  console.log('Port 4321 error:', err.message);
});
server.once('listening', () => {
  console.log('Port 4321 is FREE and can be bound!');
  server.close();
});
server.listen(4321, '127.0.0.1');
