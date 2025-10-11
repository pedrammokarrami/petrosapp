const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

const services = [
  { name: 'PostgreSQL', url: 'postgresql://postgres:postgres@localhost:5432/postgres' },
  { name: 'Redis', url: 'redis://localhost:6379' },
  { name: 'Kafka', url: 'localhost:19092' },
  { name: 'MinIO', url: 'http://localhost:9000/minio/health/live' },
];

async function waitForService(name, url, maxRetries = 30, delay = 2000) {
  console.log(`⏳ Waiting for ${name}...`);
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      if (url.includes('postgresql://')) {
        await execAsync(`pg_isready -d ${url}`);
      } else if (url.includes('redis://')) {
        await execAsync(`redis-cli -u ${url} ping`);
      } else if (url.includes('kafka')) {
        await execAsync(`nc -z ${url.split(':')[0]} ${url.split(':')[1]}`);
      } else if (url.includes('http')) {
        await execAsync(`curl -f ${url}`);
      }
      
      console.log(`✅ ${name} is ready!`);
      return true;
    } catch (error) {
      console.log(`⏳ ${name} not ready yet (${i + 1}/${maxRetries})`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  console.error(`❌ ${name} failed to start after ${maxRetries} attempts`);
  return false;
}

async function waitForAllServices() {
  console.log('🚀 Waiting for all services to be ready...');
  
  const results = await Promise.all(
    services.map(service => waitForService(service.name, service.url))
  );
  
  const allReady = results.every(result => result);
  
  if (allReady) {
    console.log('🎉 All services are ready!');
    process.exit(0);
  } else {
    console.error('💥 Some services failed to start');
    process.exit(1);
  }
}

waitForAllServices();
