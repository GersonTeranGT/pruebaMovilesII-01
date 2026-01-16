import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../service/supabase/config';

export default function GuardarScreen() {

    const [id, setId] = useState('');
    const [nombre, setNombre] = useState('');
    const [deporte, setDeporte] = useState('');
    const [integrantes, setIntegrantes] = useState(0);


    function guardado(){
        guardarEquipo()
        Alert.alert("INFORMACIÓN", "El equipo se guardo correctamente")
    }

    async function guardarEquipo() {
        const { error } = await supabase
            .from('equipos')
            .insert({
                id: id,
                nombre: nombre,
                deporte: deporte,
                integrantes: integrantes
            })
            limpiar()
    }

    function limpiar(){
        setId("")
        setNombre("")
        setDeporte("")
        setIntegrantes(0)
    }
    return (
        <View>
            <Text style={styles.title}>Agregar equipo</Text>
            <Text>Ingresa el ID:</Text>
            <TextInput
                style={styles.input}
                placeholder="Id"
                value={id}
                onChangeText={setId}
                autoCapitalize="characters"
                keyboardType="numeric"
            />
            <Text>Nomre del equipo:</Text>
            <TextInput
                style={styles.input}
                placeholder="Nombre del equipo"
                value={nombre}
                onChangeText={setNombre}
            />
            <Text>Tipo de deporte:</Text>
            <TextInput
                style={styles.input}
                placeholder="Deporte"
                value={deporte}
                onChangeText={setDeporte}
            />
            <Text>Número de integrantes:</Text>
            <TextInput
                style={styles.input}
                placeholder=""
                value={integrantes.toString()}
                onChangeText={(texto) => setIntegrantes(+texto)}
                keyboardType="numeric"
            />

            <View style={styles.buttonContainer}>
                <Button title="Guardar" onPress={() => guardado()} />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    buttonContainer: {
        marginTop: 20,
        marginHorizontal: 30,
    }
})