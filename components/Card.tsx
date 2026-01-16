import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Card(props:any) {
    return (
        <TouchableOpacity
            style={styles.container}
            
        >
            <Text style={styles.text}>{props.libros.titulo}</Text>
            <View style={styles.datosContainer}>
                <Image
                    style={styles.img}
                    source={{ uri: props.libros.detalles.imagen_portada }} />
                <View style={styles.textContainer}>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Autor: {props.libros.autor.nombre}</Text>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Género: {props.libros.género}</Text>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Descripció: {props.libros.descripción}</Text>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Año: {props.libros.año}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#1bb16bff",
        height: 250,
        margin: 5,
        borderRadius: 20,
        elevation: 5,
        shadowColor: "red",

    },
    img: {
        height: 190,
        width: 90,
        resizeMode: "contain",
        marginLeft: 18
    },
    text: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 30,
        color: "#cecb0aff"
    },
    datosContainer: {
        flexDirection: 'row',

    },
    textContainer: {
        justifyContent: 'center',
        alignItems: 'flex-start',
        width: 220
    }
})