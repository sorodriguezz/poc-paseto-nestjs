import { generateKeys } from 'paseto-ts/v4';

const { secretKey, publicKey } = generateKeys('public');
console.log('PASETO_V4_SECRET=' + secretKey);
console.log('PASETO_V4_PUBLIC=' + publicKey);
