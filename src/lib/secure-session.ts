import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'auth-token';

/** The token lives in the keychain/keystore; SecureStore has no web support. */
export async function saveToken(token: string) {
  if (Platform.OS === 'web') return;
  await SecureStore.setItemAsync(KEY, token);
}

export async function readToken() {
  if (Platform.OS === 'web') return null;
  return SecureStore.getItemAsync(KEY);
}

export async function clearToken() {
  if (Platform.OS === 'web') return;
  await SecureStore.deleteItemAsync(KEY);
}
