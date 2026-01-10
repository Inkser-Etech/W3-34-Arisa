import { View,Text,Button,StyleSheet,TextInput } from "react-native";
import{useState} from "react";

import {useRouter} from "expo-router"
export default function Square(){
    const router = useRouter()
    const[sideone,setSideone] = useState("")
    const [sidetwo,setSidetwo] = useState("")
     const [sidetree, setSidetree] = useState("")
     const [result, setResult] = useState(0)


     function calSquare(){
        const o = parseFloat(sideone) || 0
        const t = parseFloat(sidetwo) || 0
        const tr = parseFloat(sidetree) || 0
        
        let result = o * t * tr
        setResult(result)
     }

    return(
        <View style ={styles.container}>
            <Text style={styles.mainTitle}>คำนวณปริมาตรลูกบาศก์</Text>
        <Text>ด้าน {sideone} ด้าน {sidetwo} ด้าน {sidetree} คุณได้ {result}</Text>

            <Button title="ไปหน้าแรก"
        onPress={() => router.navigate('/')} />
         
         

                <TextInput 
                style={styles.textInput} 
                placeholder="กรอกด้าน1"
                value={sideone.toString()}
                onChangeText={(o) => setSideone(o)}/>

            


                <TextInput 
                style={styles.textInput} 
                placeholder="กรอกด้าน2"
                value={sidetwo.toString()}
                onChangeText={(t) => setSidetwo(t)}/>



                <TextInput 
                style={styles.textInput} 
                placeholder="กรอกด้าน3"
                value={sidetree.toString()}
                onChangeText={(e) => setSidetree(e)}/>

                
                <Button title="คำนวณ" onPress={() => calSquare()}/>
                    
        </View>
    )
}


const styles =StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"#CCFFFF",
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
        borderColor:"#00CCFF",
        padding:10
    }
    
})
