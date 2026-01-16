import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Informacion(props:any) {

    function verInfo(){
        Alert.alert("Mensaje", `Id equipo: ${props.equi.id} \nTipo de deporte: ${props.equi.deporte} \nNúmero de integrantes: ${props.equi.integrantes}`)
    }

    return (
        <TouchableOpacity onPress={verInfo}>
            <View style={styles.datosContainer}>
                <Text style={styles.text}>{props.equi.nombre}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    text: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 30,
    },
    datosContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#53f532',
        margin: 10,
        padding: 10,

    },
    textContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 220
    }
})