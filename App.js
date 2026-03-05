import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

       <View style={styles.box1}></View>
       <View style={styles.box2}></View>
       <View style={styles.box3}></View>

       <StatusBar style='auto'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-evenly'
  },

  box1:{
    width: 80,
    height:80,
    backgroundColor:'blue',
  },
  box2:{
    width: 80,
    height:80,
    backgroundColor: 'green'
  },
  box3:{
    width: 80,
    height:80,
    backgroundColor: 'red'
  },
});


