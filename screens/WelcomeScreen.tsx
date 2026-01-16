import { Alert, ImageBackground, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({ navigation }: any) {

    function navegar() {
        Alert.alert("BIENVENIDO", "BIENVENIDO DE NUEVO")
        navigation.navigate("Tab", Vibration.vibrate(100))
    }
    return (
        <ImageBackground
        source={{ uri: "https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg" }}
        style={styles.container}
        >
            <View>
                <Text style={styles.title}>Welcome</Text>
            <Text style={styles.subtitle}>Gerson Teran</Text>
            </View>
            <View>
                <TouchableOpacity style={styles.button} onPress={navegar}>
                <Text style={styles.buttonText}>INGRESAR</Text>
            </TouchableOpacity>
            </View>
            
        
        </ImageBackground>
       

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems:'center'
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#f8f4f4',
        textAlign: 'center'
    },
    subtitle: {
        fontSize: 30,
        marginBottom: 30,
        color: '#eeeaea',
        textAlign: 'center'
    },
    button: {
        backgroundColor: '#4CAF50', // verde agradable
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    }
})