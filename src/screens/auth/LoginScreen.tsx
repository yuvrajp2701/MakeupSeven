import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TextInput,
    TouchableOpacity,
    Image,
} from 'react-native';
import AuthImageCarousel from '../../components/AuthImageCarousel';
import { useNavigation } from '@react-navigation/native';

// Import your custom hook
import { useDevice } from '../../utils/useDevice';
import BrandLogo from '../../components/BrandLogo';
import SocialAuthButtons from '../../components/SocialAuthButtons';
import DividerWithText from '../../components/DividerWithText';
import PhoneNumberInput from '../../components/PhoneNumberInput';


const LoginScreen = () => {
    // Use your custom hook here
    const { height, width, isTablet } = useDevice();
    const navigation = useNavigation();


    // Dynamic sizing based on device type
    const imageSectionHeight = isTablet ? height * 0.63 : height * 0.73;
    const cardPositionTop = isTablet ? -height * 0.35 : -height * 0.25;

    const imageHeight = isTablet ? height * 0.6 : height * 0.7;
    const cardTop = isTablet ? height * 0.32 : height * 0.25;

    const cardWidth = isTablet ? '65%' : '92';
    const maxCardWidth = isTablet ? 520 : 460;

    return (
        <View style={styles.container}>

            {/* IMAGE SECTION */}
            <AuthImageCarousel
                images={[
                    require('../../../assets/login/bg1.png'),
                    require('../../../assets/login/bg2.png'),
                    require('../../../assets/login/bg3.png'),
                ]}
            />

            {/* BOTTOM SECTION */}
            <View style={[styles.bottomSection, { height: height - imageSectionHeight }]}>
                <View
                    style={[
                        styles.card,
                        {
                            width: isTablet ? '75%' : '92%',
                            maxWidth: isTablet ? 800 : 460,
                            alignSelf: 'center',
                            top: isTablet ? -height * 0.32 : -height * 0.289,
                        },
                    ]}
                >
                    <View style={styles.mb22}>
                        <BrandLogo
                            size={isTablet ? 36 : 28}
                            align="left"
                        />
                    </View>
                    <SocialAuthButtons
                        isTablet={isTablet}
                        onGooglePress={() => console.log('Google Pressed')}
                        onApplePress={() => console.log('Apple Pressed')}
                    />

                    <DividerWithText />

                    <PhoneNumberInput
                        isTablet={isTablet}
                        onSubmit={() => navigation.navigate('Otp')}
                    />

                </View>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#CEB9FF',
    },

    bottomSection: {
        backgroundColor: '#CEB9FF',
        alignItems: 'center',
        position: 'relative',
    },

    card: {
        width: '92%',
        maxWidth: 460,
        backgroundColor: '#fff',
        borderRadius: 28,
        paddingVertical: 16,
        paddingHorizontal: 22,
        position: 'absolute',
        elevation: 12,
    },

    mb22: {
        marginBottom: 22,
    },
});



export default LoginScreen;
