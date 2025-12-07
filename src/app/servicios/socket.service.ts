import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  socket: Socket;

  constructor() {
    //this.socket = io('http://localhost:3000',
    this.socket = io('https://tesisbackfv1-2.onrender.com/',
    //this.socket = io('https://aHR0cHM6Ly90ZXNpc2JhY2tmdjEtMi5vbnJlbmRlcjMuY29t.onrender.com/',
      {
      reconnection: true, // Habilitar reconexión automática.
      reconnectionAttempts: Infinity, // Intentos infinitos.
      reconnectionDelay: 1000, // Delay inicial 1s.
      reconnectionDelayMax: 5000, // Máx 5s.
      randomizationFactor: 0.5, // Aleatoriedad para evitar thundering herd.
      timeout: 20000, // Timeout conexión 20s.
      autoConnect: true, // Conectar automáticamente.
      transports: ['websocket', 'polling'] // Priorizar WS.
    });

    // Manejo de eventos de reconexión para logs.
    this.socket.on('reconnect_attempt', (attempt) => {
      console.log(`Intento de reconexión #${attempt}`);
    });

    this.socket.on('reconnect', () => {
      console.log('🟢 Reconectado a WebSocket');
    });

    this.socket.on('reconnect_error', (error) => {
      console.error(`Error en reconexión: ${error.message}`);
    });
  }

  listen(eventName: string) {
    return new Observable<any>((subscriber) => {
      this.socket.on(eventName, (data) => {
        subscriber.next(data);
      });
    });
  }

  emit(eventName: string, data: any) {
    this.socket.emit(eventName, data);
  }
}

// Agregamos opciones de reconexión en io() para manejar 503/502 en Render (reconecta automáticamente si falla). Logs para depuración. Esto mitiga desconexiones intermitentes sin cambiar el servidor.