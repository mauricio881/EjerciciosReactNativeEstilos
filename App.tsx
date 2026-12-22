import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>EDUAPP</Text>
        <Text style={styles.subtitulo}>Menú principal</Text>

        <View style={styles.botones}>
          <Button
            title="Mis cursos"
            color="#1d3557"
            onPress={() => Alert.alert('Deberes', 'Aquí estarán tus Cursos')}
          />
          <Button
            title="Tareas"
            color="#457b9d"
            onPress={() => Alert.alert('Animes', 'Aquí estarán tus Animes')}
          />
          <Button
            title="Perfil"
            color="#1d3557"
            onPress={() => Alert.alert('USuario', 'Aquí estará tus Usuarios')}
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