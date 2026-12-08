import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import colors from '@/constants/colors';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Página perfil</Text>

      <Pressable style={styles.button} onPress={() => router.replace('/')}>
        <Text style={styles.buttonText}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.branco,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.azulEscuro,
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.laranja,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: colors.branco,
    fontWeight: '600',
  },
});