import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

export const secureStorage = new MMKV({
  id: 'secure-storage',
  encryptionKey: 'kunci-rahasia-ufo-kalian' 
});