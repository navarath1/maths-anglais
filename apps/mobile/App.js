import React from 'react';
import { SafeAreaView, ScrollView, Text, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>MATHS-ANGLAIS</Text>
        <Text style={styles.title}>Comprendre aujourd’hui.{'\n'}<Text style={styles.blue}>Réussir demain.</Text></Text>
        <Text style={styles.intro}>Apprends les mathématiques et l’anglais avec des cours clairs, des exercices et des corrections détaillées.</Text>
        <View style={styles.card}><Text style={styles.cardTitle}>∑  Mathématiques</Text><Text>Raisonner, démontrer et résoudre.</Text></View>
        <View style={styles.card}><Text style={styles.cardTitle}>Aa  Anglais</Text><Text>Vocabulaire, grammaire et compréhension.</Text></View>
        <Text style={styles.note}>Prototype de démarrage — les comptes et cours seront ajoutés progressivement.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#f5f7fb'}, container:{padding:24,paddingTop:50},
  brand:{fontSize:18,fontWeight:'900',color:'#183b70',marginBottom:48},
  title:{fontSize:36,fontWeight:'900',color:'#17233b',lineHeight:43},
  blue:{color:'#1d5a9e'}, intro:{fontSize:16,color:'#475569',lineHeight:25,marginTop:18,marginBottom:28},
  card:{backgroundColor:'#fff',padding:20,borderRadius:14,marginBottom:14,borderWidth:1,borderColor:'#e3e9f2'},
  cardTitle:{fontSize:20,fontWeight:'800',color:'#1d5a9e',marginBottom:8},
  note:{color:'#64748b',fontSize:12,marginTop:20}
});
