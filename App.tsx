import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8eef5',
    padding: 20,
    gap: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1d3557',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
  },
});