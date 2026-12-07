import { createClient } from 'redis';

let redisClient: ReturnType<typeof createClient> | null = null;
let connectionPromise: Promise<ReturnType<typeof createClient>> | null = null;
const CONNECTION_TIMEOUT_MS = 1500;
const READ_TIMEOUT_MS = 1500;

export async function getRedisClient() {
  if (redisClient?.isReady) {
    return redisClient;
  }

  if (connectionPromise) return connectionPromise;

  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error('REDIS_URL environment variable is not set');
  }

  const client = createClient({
    url,
    disableOfflineQueue: true,
    socket: { connectTimeout: CONNECTION_TIMEOUT_MS, reconnectStrategy: false },
  });
  
  client.on('error', (err) => {
    console.error('Redis Client Error:', err);
  });

  connectionPromise = (async () => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        client.connect(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new Error('Redis connection timed out'));
            if (client.isOpen) client.destroy();
          }, CONNECTION_TIMEOUT_MS);
        }),
      ]);
      redisClient = client;
      return client;
    } finally {
      clearTimeout(timer);
    }
  })();

  try {
    return await connectionPromise;
  } finally {
    connectionPromise = null;
  }
}

export async function getRedisValue(key: string): Promise<string | null> {
  const client = await getRedisClient();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      client.get(key),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error('Redis read timed out'));
          if (client.isOpen) client.destroy();
        }, READ_TIMEOUT_MS);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

