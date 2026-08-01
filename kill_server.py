#!/usr/bin/env python3
import subprocess
import time
import signal
import os

# Find and kill any running ServerComparteArchivos.py processes
print("Buscando procesos corriendo ServerComparteArchivos.py...")

# Use tasklist to find the processes
result = subprocess.run(['tasklist'], capture_output=True, text=True)
for line in result.stdout.split('\n'):
    if 'python.exe' in line and 'ServerComparteArchivos.py' in line:
        # Extract PID from the line
        parts = line.split(' ')
        for part in parts:
            if part.isdigit():
                pid = part
                print(f"Matando proceso con PID: {pid}")
                subprocess.run(['taskkill', '/PID', pid, '/F'])
                break

print("Todos los procesos del servidor QuickShare han sido detenidos.")