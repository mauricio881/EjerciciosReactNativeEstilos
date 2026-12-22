import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.texto}>Nombre: Mauricio Aucapiña</Text>
        <Text style={styles.texto}>Curso: Segundo E1 BGU</Text>
        <Text style={styles.texto}>Especialidad: Desarrollo de Software</Text>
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
    gap: 8,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1d3557',
    textAlign: 'center',
    marginBottom: 8,
  },
  texto: {
    fontSize: 16,
    color: '#334155',
  },
});