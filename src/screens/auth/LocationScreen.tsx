import React from 'react';
import { StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import LocationHeader from '../../components/LocationHeader';
import LocationSearchInput from '../../components/LocationSearchInput';
import UseCurrentLocation from '../../components/UseCurrentLocation';

const LocationScreen = () => {
    return (
        <LinearGradient
            colors={['#FFFFFF', '#ccb4ebff']}
            start={{ x: 0.3, y: 0.4 }}
            end={{ x: 1.1, y: 0 }}
            style={styles.container}
        >
            <LocationHeader title="Enter your location" />
            <LocationSearchInput />
            <UseCurrentLocation />
        </LinearGradient>
    );
};

export default LocationScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 30,
    },
});
