import http.server
import socketserver
import os
import argparse
import json
import urllib.parse
import socket
import webbrowser
from datetime import datetime


def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        return s.getsockname()[0]
    except Exception:
        return '127.0.0.1'
    finally:
        s.close()


angular_dist = os.path.join(os.getcwd(), 'dist', 'public')

class FileShareHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # Try Angular dist first, fall back to current dir
        dist_path = os.path.join(angular_dist, path.lstrip('/'))
        if os.path.exists(dist_path):
            return dist_path
        return super().translate_path(path)

    def do_GET(self):
        if self.path == '/':
            angular_index = os.path.join(angular_dist, 'index.html')
            if os.path.exists(angular_index):
                self.path = '/index.html'
            else:
                self.path = '/index.html'
            return super().do_GET()
        elif self.path == '/api/local-ip':
            self.send_json({'ip': get_local_ip()})
            return
        elif self.path == '/api/uploaded-files':
            self.send_uploaded_files()
            return
        return super().do_GET()

    def do_POST(self):
        if self.path == '/upload':
            filename = urllib.parse.unquote(self.headers.get('X-Filename', 'upload'))
            content_length = int(self.headers.get('Content-Length', 0))
            data = self.rfile.read(content_length)
            safe_name = os.path.basename(filename)
            filepath = os.path.join(os.getcwd(), safe_name)

            with open(filepath, 'wb') as f:
                f.write(data)

            upload_history_file = 'upload_history.json'
            if os.path.exists(upload_history_file):
                with open(upload_history_file, 'r') as f:
                    upload_history = json.load(f)
            else:
                upload_history = []

            existing_index = next((i for i, f in enumerate(upload_history) if f['name'] == safe_name), -1)

            if existing_index >= 0:
                upload_history[existing_index]['uploaded_at'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                upload_history[existing_index]['size'] = len(data)
            else:
                upload_history.append({
                    'name': safe_name,
                    'size': len(data),
                    'uploaded_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                })

            if len(upload_history) > 5:
                upload_history = upload_history[-5:]

            with open(upload_history_file, 'w') as f:
                json.dump(upload_history, f, indent=2)

            self.send_json({
                'ok': True,
                'file': safe_name,
                'message': 'File uploaded successfully!',
                'upload_count': len(upload_history),
                'at_limit': len(upload_history) >= 5
            })
            return

        if self.path == '/reset-history':
            if os.path.exists(upload_history_file):
                os.remove(upload_history_file)
            self.send_json({'ok': True, 'message': 'History cleared'})
            return

        self.send_error(404)

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)

        if 'file' in qs:
            safe_name = os.path.basename(qs['file'][0])
            filepath = os.path.join(os.getcwd(), safe_name)

            if os.path.exists(filepath) and os.path.isfile(filepath):
                os.remove(filepath)

            upload_history_file = 'upload_history.json'
            if os.path.exists(upload_history_file):
                with open(upload_history_file, 'r') as f:
                    upload_history = json.load(f)

                upload_history = [f for f in upload_history if f['name'] != safe_name]

                with open(upload_history_file, 'w') as f:
                    json.dump(upload_history, f, indent=2)

                self.send_json({
                    'ok': True,
                    'message': f'File "{safe_name}" removed from history',
                    'remaining_files': len(upload_history)
                })
                return

        self.send_json({
            'ok': False,
            'error': 'File not found in upload history'
        }, 404)

    def send_uploaded_files(self):
        upload_history_file = 'upload_history.json'
        upload_history = []

        if os.path.exists(upload_history_file):
            with open(upload_history_file, 'r') as f:
                upload_history = json.load(f)

        if len(upload_history) > 5:
            upload_history = upload_history[-5:]
            with open(upload_history_file, 'w') as f:
                json.dump(upload_history, f, indent=2)

        files_list = []
        for f in upload_history:
            files_list.append({
                'name': f['name'],
                'size': f.get('size', 0),
                'uploaded_at': f['uploaded_at']
            })

        self.send_json({
            'files': files_list,
            'is_upload_history': True,
            'file_count': len(files_list),
            'max_files': 5
        })

    def send_json(self, data, status=200):
        body = json.dumps(data).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description='QuickShare - Comparte archivos en tu red local')
    parser.add_argument('--port', type=int, default=8000, help='Puerto (default: 8000)')
    parser.add_argument('--dir', default=os.getcwd(), help='Directorio a compartir (default: actual)')
    args = parser.parse_args()

    os.chdir(args.dir)
    ip = get_local_ip()
    url = f'http://{ip}:{args.port}'

    print(f'\nEscaneando para conectar desde celular:')
    print(f'  URL: {url}')
    print(f'  QR Code: Generado en la interfaz web')
    print(f'\nListo! Presiona Ctrl+C para detener.')

    webbrowser.open(url)

    with socketserver.TCPServer(('', args.port), FileShareHandler) as httpd:
        print(f'  QuickShare iniciado')
        print(f'  Abre en tu celular: {url}')
        print(f'  Compartiendo: {args.dir}')
        print(f'  Límite de historial: 5 archivos')
        httpd.serve_forever()


if __name__ == '__main__':
    main()