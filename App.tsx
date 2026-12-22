import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Nombre de tu Institución Educativa</Text>
        <Text style={styles.subtitulo}>Bienvenido a nuestra aplicación oficial</Text>

        <View style={styles.botones}>
          <Button
            title="Oferta académica"
            color="#1d3557"
            onPress={() => Alert.alert('Oferta académica', 'Aquí encontrarás nuestras carreras y programas')}
          />
          <Button
            title="Horarios"
            color="#457b9d"
            onPress={() => Alert.alert('Horarios', 'Consulta aquí tus horarios de clase y atención')}
          />
          <Button
            title="Contacto"
            color="#1d3557"
            onPress={() => Alert.alert('Contacto', 'Comunícate con nosotros al correo o teléfono institucional')}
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1d3557',
    textAlign: 'center',
    marginBottom: 6,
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