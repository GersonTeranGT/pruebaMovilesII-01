import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Card from '../components/Card';

export default function ApiScreen() {

    let URL = "https://jritsqmet.github.io/web-api/libros.json"

    const [data, setData] = useState([])

    async function leer() {
        //fetch: hace peticiones http
        const resp = await fetch(URL);
        const json = await resp.json();
        setData(json.libros);
    }

    //use effect
    useEffect(() => {
        leer()
        //en blanco y se carga una vez
    }, [])
    return (
        <View>
            <Text style={styles.title}>Lista externa de libros</Text>
            <FlatList
            data={data}
            renderItem={({item}) =>
                <Card libros = {item}/>
            }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#000000',
        textAlign: 'center'
    }
})