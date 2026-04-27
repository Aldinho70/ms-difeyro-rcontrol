import cron from 'node-cron';
import getInfoDevices from './src/api/wialon.js';
import { destructWialon } from './src/utils/utils.js';
import { APIUndeControlsa } from './src/api/UnderControlsa.js';

const api_under_controlsa = new APIUndeControlsa();

const app = async () => {
  try {
    const data_devices = await getInfoDevices();
    const devices = destructWialon(data_devices)

    for (const device of devices) {
      try {
        const response = await api_under_controlsa.sendData(device);

        device.status = response
          ? 'Paquete enviado correctamente'
          : 'Error al enviar paquete';
      } catch (error) {
        device.status = 'Error en petición';
      }
    }

    console.table(devices);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

app();
// Ejecutar cada minuto
cron.schedule('* * * * *', async () => {
  await app();
});