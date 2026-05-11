import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNetworkStatus } from '../hooks/useNetwork';

const OfflineBanner = () => {
  const { isConnected } = useNetworkStatus();

  // Jika online, jangan tampilkan apa-apa
  if (isConnected) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mode Offline: Perubahan akan disimpan lokal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#b00020', // Warna merah tanda peringatan
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 1000,
  },
  text: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default OfflineBanner;