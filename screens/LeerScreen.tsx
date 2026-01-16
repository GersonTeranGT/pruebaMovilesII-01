import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '../service/supabase/config'
import Informacion from '../components/Informacion'

export default function LeerScreen() {

    const [equipos, setEquipos] = useState([])
    const [lista, setLista] = useState([])
    const [id, setId] = useState('')
    const [nombre, setNombre] = useState('');
    const [deporte, setDeporte] = useState('');
    const [integrantes, setIntegrantes] = useState(0);

    useEffect(() => {
        leerEquipos();
    }, [])


    async function leerEquipos() {
        const { data, error } = await supabase
            .from('equipos')
            .select()

        setLista(data)
    }

    async function leerEquipoPorId() {
        const { data, error } = await supabase
            .from('equipos')
            .select()
            .eq('id', id)

        if (error) {
            console.log(error)
        } else {
            setEquipos(data)
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ver equipos</Text>

            <View style={styles.formContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Ingrese ID del equipo"
                    value={id}
                    onChangeText={setId}
                    keyboardType="numeric"
                />
                <TouchableOpacity style={styles.button} onPress={leerEquipoPorId}>
                    <Text style={styles.buttonText}>Buscar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.listContainer}>
                <FlatList
                    data={equipos}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.item}>
                            <Text>ID: {item.id}</Text>
                            <Text>Nombre: {item.nombre}</Text>
                            <Text>Deporte: {item.deporte}</Text>
                            <Text>Integrantes: {item.integrantes}</Text>
                        </View>
                    )}
                    ListEmptyComponent={<Text>No hay datos</Text>}
                />
            </View>
            <View  style={styles.listContainer}>
                <FlatList
                    data={lista}
                    renderItem={({ item }) =>
                        <Informacion equi={item} />
                    }
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    formContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    button: {
        marginLeft: 10,
        backgroundColor: '#4CAF50',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    listContainer: {
        flex: 1,
        marginTop: 10,
    },
    item: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },

})