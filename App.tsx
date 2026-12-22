import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Mi Agenda</Text>
        <Text style={styles.subtitulo}>Mauricio Aucapiña</Text>

        <View style={styles.botones}>
          <Button
            title="Clases"
            color="#1d3557"
            onPress={() => Alert.alert('CLASES', 'Tienes clases a la una')}
          />
          <Button
            title="Actividades"
            color="#457b9d"
            onPress={() => Alert.alert('Actividad', 'Ir a hacer paser a tu perro')}
          />
          <Button
            title="Recordatorios"
            color="#1d3557"
            onPress={() => Alert.alert('Recuerda', 'Recuerda Hacer el deber de Mate')}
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
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1d3557',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 20,
  },
  botones: {
    width: '100%',
    gap: 12,
  },
});