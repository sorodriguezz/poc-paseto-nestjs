import { generateKeys } from 'paseto-ts/v4';

const { secretKey, publicKey } = generateKeys('public'); // v4.public (Ed25519)
console.log('PASETO_V4_SECRET=' + secretKey); // k4.secret.xxx..
console.log('PASETO_V4_PUBLIC=' + publicKey); // k4.public.xxx..
