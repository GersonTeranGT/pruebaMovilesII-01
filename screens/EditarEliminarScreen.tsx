import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../service/supabase/config';

export default function EditarEliminarScreen() {

    const [id, setId] = useState('');
    const [nombre, setNombre] = useState('');
    const [deporte, setDeporte] = useState('');
    const [integrantes, setIntegrantes] = useState(0);

    function guardado() {
        actuaizarEquipo()
        Alert.alert("Editar", "El equipo se actualizado correctamente")
    }

    async function actuaizarEquipo() {
        const { error } = await supabase
            .from('equipos')
            .update({
                nombre: nombre,
                deporte: deporte,
                integrantes: integrantes
            })
            .eq('id', id)
        console.log(error)
    }

    async function eliminar() {
        const response = await supabase
            .from('equipos')
            .delete()
            .eq('id', id)
    }

    function eliminarVehiculo() {
        Alert.alert("Mensaje", "Estas seguro de eliminar este equipo", [
            {
                text: "Salir"
            },
            {
                text: "Eliminar",
                onPress: () => eliminar()
            }
        ])

    }
    return (
        <View>
            <View>


                <Text style={styles.title}>Editar equipo</Text>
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
                    <Button title="Actualizar" onPress={() => guardado()} />
                </View>
            </View>
            <View>
                <Text style={styles.title}>Eliminar equipo</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Id equipo"
                    value={id}
                    onChangeText={setId}
                    autoCapitalize="characters"
                />



                <View style={styles.buttonContainer}>
                    <Button title="Eliminar" color={'red'} onPress={() => eliminarVehiculo()} />
                </View>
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