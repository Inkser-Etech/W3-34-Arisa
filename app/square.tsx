import { View,Text,Button,StyleSheet,TextInput } from "react-native";
import{useState} from "react";

import {useRouter} from "expo-router"
export default function Square(){
    const router = useRouter()
    const[width,setWidth] = useState("")
    const [length,setLenght] = useState("")
     const [area, setArea] = useState(0)

     function calSquare(){

        const w = parseFloat (width) || 0
        const l = parseFloat (length) || 0

        let result = w * l
        setArea(result)
     }

    return(
        <View style ={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
        <Text>กว้าง {width} ซม. ยาว {length} ซม. พื้นที่คือ{area}ตร.ซม.</Text>

            <Button title="กลับไปหน้าแรก"onPress={() => router.navigate('/')} />

         <Button title="ไปหน้าการหาปริมาตรลูกบาศก์"onPress={() => router.navigate('/cubicvolume')} />
                <TextInput 
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()}
                onChangeText={(W) => setWidth(W)}/>

                <TextInput 
                value={length.toString()}
                onChangeText={(l) => setLenght(l)}
                style={styles.textInput}
                placeholder="กรอกความยาว"/>

                <Button title="คำนวณ" onPress={() => calSquare()}/>
        </View>
    )
}


const styles =StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"#CCFFCC",
        justifyContent:"center",
        alignItems:"center",
        gap:20
    },
    mainTitle:
    {
        fontSize:20,
        fontWeight:"700"
    },
    textInput:{
        borderWidth:1,
        width:"80%",
        borderColor:"#33CC66",
        padding:10
    }
    
})