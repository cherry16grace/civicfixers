import React from 'react';
import MapView, { Marker } from 'react-native-maps';
import { StyleSheet } from 'react-native';

const MapViewComponent = ({ latitude, longitude }) => {
  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker coordinate={{ latitude, longitude }} />
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    height: 200,
    borderRadius: 12,
    marginVertical: 10,
  },
});

export default MapViewComponent;
