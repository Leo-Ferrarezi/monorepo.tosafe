import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, Alert } from 'react-native';
import colors from '@/constants/colors';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signIn } from '@/libs/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function HandleSignIn() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Preencha e-mail e senha.');
      return;
    }

    setLoading(true);

    try {
      // Usa o signIn do api.ts, que valida o login e já guarda o token em session.token
      await signIn(email.trim(), password);

      // Login aprovado -> joga direto para a tela de profile
      router.replace('/(panel)/profile/page');
    } catch (error: any) {
      Alert.alert('Erro ao entrar', error.message || 'E-mail ou senha inválidos.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.branco }}>
      <ScrollView style={{ flex: 1, backgroundColor: colors.branco }}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.logoText}>Entrar no TôSafe 🤙</Text>
          </View>

          <View style={styles.form}>
            <View>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                placeholder="Digite o seu email..."
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View>
              <Text style={styles.label}>Senha</Text>
              <TextInput
                placeholder="Digite sua senha..."
                style={styles.input}
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <Text style={{ color: colors.azulMedio }}>Esqueci minha senha</Text>

            <Pressable
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={HandleSignIn}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Text>
            </Pressable>

            <Link href="/(auth)/signup/page" style={styles.link}>
              <Text style={{ color: colors.azulMedio }}>Ainda não tem conta?</Text>
              <Text style={{ color: colors.laranja }}>  Cadastre-se</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 34,
    backgroundColor: colors.branco,
  },
  header: {
    paddingLeft: 14,
    paddingRight: 14,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '600',
    color: colors.azulEscuro,
    marginBottom: 8,
    textAlign: 'center',
  },
  form: {
    flex: 1,
    backgroundColor: colors.branco,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 24,
    paddingLeft: 14,
    paddingRight: 14,
  },
  label: {
    color: colors.azulEscuro,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.azulEscuro,
    marginBottom: 20,
    padding: 14,
  },
  button: {
    backgroundColor: colors.laranja,
    padding: 14,
    borderRadius: 12,
    paddingLeft: 14,
    paddingRight: 14,
    alignSelf: 'center',
    alignItems: 'center',
    width: '70%',
    marginTop: 25,
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.branco,
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    marginTop: 19,
    textAlign: 'center',
  },
});