import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Presiona el botón para recibir un saludo</Text>
        <View style={styles.boton}>
          <Button
            title="Holaaa"
            color="#1d3557"
            onPress={() => Alert.alert('¡Hola :V!', 'Bienvenido a mi aplicación67')}
          />
        </View>
      </View>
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
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d3557',
    textAlign: 'center',
  },
  boton: {
    width: '100%',
  },
});