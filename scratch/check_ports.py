import socket

for port in [4321, 4322, 3000, 8080]:
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    res = s.connect_ex(('127.0.0.1', port))
    s.close()
    print(f'Port {port} open:', res == 0)
