import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';
import colors from '@/constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getProfile, updateProfile, clearSession } from '@/libs/api';
import { useState, useEffect } from 'react';

export default function Profile() {
  const [userName, setUserName] = useState('Usuário');
  const [monthlyIncome, setMonthlyIncome] = useState(''); // Renda total
  const [streamingCost, setStreamingCost] = useState(''); // Streamings
  const [rentCost, setRentCost] = useState('');           // Aluguel / Moradia
  const [marketCost, setMarketCost] = useState('');       // Mercado
  const [saveCash, setSaveCash] = useState('');           // Meta para guardar
  const [saving, setSaving] = useState(false);

  // Bloqueia letras e caracteres inválidos no input
  function limparValor(texto: string) {
    return texto.replace(/[^0-9.,]/g, '');
  }

  // Converte o texto ("1500,50" ou "") para número (1500.5 ou 0)
  function paraNumero(valor: string) {
    if (!valor) return 0;
    const normalizado = valor.replace(',', '.');
    const numero = parseFloat(normalizado);
    return isNaN(numero) ? 0 : numero;
  }

  // Cálculo ao vivo do card azul
  const saldoLivre =
    paraNumero(monthlyIncome) -
    (paraNumero(streamingCost) +
      paraNumero(rentCost) +
      paraNumero(marketCost) +
      paraNumero(saveCash));

  const saldoFormatado = `R$ ${saldoLivre.toFixed(2).replace('.', ',')}`;

  // Busca nome e dados financeiros do usuário ao abrir a tela
  useEffect(() => {
    async function carregarPerfil() {
      try {
        const data = await getProfile();

        if (data.name) setUserName(data.name);
        if (data.monthlyIncome !== null) setMonthlyIncome(String(data.monthlyIncome));
        if (data.streamingCost !== null) setStreamingCost(String(data.streamingCost));
        if (data.rentCost !== null) setRentCost(String(data.rentCost));
        if (data.marketCost !== null) setMarketCost(String(data.marketCost));
        if (data.saveCash !== null) setSaveCash(String(data.saveCash));
      } catch (error: any) {
        console.log('Erro ao carregar perfil:', error.message);
        console.log('Erro ao carregar perfil:', error.message);
        Alert.alert('Erro ao buscar perfil', error.message);
      }
    }

    carregarPerfil();
  }, []);

  // Salva os 5 campos financeiros no backend
  async function handleSaveData() {
    try {
      setSaving(true);

      await updateProfile({
        monthlyIncome: paraNumero(monthlyIncome),
        streamingCost: paraNumero(streamingCost),
        rentCost: paraNumero(rentCost),
        marketCost: paraNumero(marketCost),
        saveCash: paraNumero(saveCash),
      });

      Alert.alert('Tudo certo!', 'Seus dados financeiros foram salvos com sucesso.');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Não foi possível salvar os dados.');
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    clearSession();
    router.replace('/');
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.branco }}>
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.branco }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.caixaTitulo}>
            <Text style={styles.title}>🤙 Seja Bem-vindo ao TôSafe</Text>
            <Text style={styles.titleDois}>
              {' '}
              Proporcionando finanças fáceis e seguras para todos!
            </Text>
          </View>

          {/* Saudação logo abaixo do caixaTitulo */}
          <View style={styles.greetingContainer}>
            <Text style={styles.greetingText}>
              Olá, <Text style={styles.greetingName}>{userName}</Text>! Pronto para organizar o mês?
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryText}>
              Você tem <Text style={styles.summaryValue}>{saldoFormatado}</Text> livres para gastar
            </Text>
            <Text style={styles.summaryHint}>
              Cálculo atualizado com base nos seus dados abaixo.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Configure suas finanças</Text>

          <View style={styles.formContainer}>
            {/* 1. Renda total */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>Qual sua renda total por mês?</Text>
              <View style={styles.inputBox}>
                <Text style={styles.currencyTag}>R$</Text>
                <TextInput
                  style={styles.inputField}
                  placeholder="0,00"
                  placeholderTextColor="#99B0B5"
                  keyboardType="numeric"
                  value={monthlyIncome}
                  onChangeText={(text) => setMonthlyIncome(limparValor(text))}
                />
              </View>
            </View>

            {/* 2. Streaming */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>Quanto você gasta com streaming por mês?</Text>
              <View style={styles.inputBox}>
                <Text style={styles.currencyTag}>R$</Text>
                <TextInput
                  style={styles.inputField}
                  placeholder="0,00"
                  placeholderTextColor="#99B0B5"
                  keyboardType="numeric"
                  value={streamingCost}
                  onChangeText={(text) => setStreamingCost(limparValor(text))}
                />
              </View>
            </View>

            {/* 3. Aluguel ou moradia */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>Aluguel mensal (informe 0 se não houver)</Text>
              <View style={styles.inputBox}>
                <Text style={styles.currencyTag}>R$</Text>
                <TextInput
                  style={styles.inputField}
                  placeholder="0,00"
                  placeholderTextColor="#99B0B5"
                  keyboardType="numeric"
                  value={rentCost}
                  onChangeText={(text) => setRentCost(limparValor(text))}
                />
              </View>
            </View>

            {/* 4. Mercado */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>Quanto você gasta de mercado?</Text>
              <View style={styles.inputBox}>
                <Text style={styles.currencyTag}>R$</Text>
                <TextInput
                  style={styles.inputField}
                  placeholder="0,00"
                  placeholderTextColor="#99B0B5"
                  keyboardType="numeric"
                  value={marketCost}
                  onChangeText={(text) => setMarketCost(limparValor(text))}
                />
              </View>
            </View>

            {/* 5. Meta para guardar */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>Quanto você quer guardar por mês?</Text>
              <View style={styles.inputBox}>
                <Text style={styles.currencyTag}>R$</Text>
                <TextInput
                  style={styles.inputField}
                  placeholder="0,00"
                  placeholderTextColor="#99B0B5"
                  keyboardType="numeric"
                  value={saveCash}
                  onChangeText={(text) => setSaveCash(limparValor(text))}
                />
              </View>
            </View>
          </View>

          <Pressable style={styles.saveButton} onPress={handleSaveData} disabled={saving}>
            <Text style={styles.saveButtonText}>
              {saving ? 'Salvando...' : 'Salvar dados'}
            </Text>
          </Pressable>

          {/* Botão: Consultor IA */}
          <Pressable
            style={styles.aiButton}
            onPress={() => console.log('Navegar para o chat do Consultor TôSafe')}
          >
            <Text style={styles.aiButtonText}>Consultor IA TôSafe</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={handleLogout}>
            <Text style={styles.buttonText}>Sair da minha conta</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.branco,
    paddingTop: 40,
  },
  caixaTitulo: {
    alignSelf: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: 8,
    justifyContent: 'center',
    gap: 3,
  },
  title: {
    fontSize: 25,
    fontWeight: '600',
    color: colors.azulEscuro,
    marginBottom: 10,
  },
  titleDois: {
    fontSize: 15,
    fontWeight: '300',
    color: '#48494b',
    marginBottom: 18,
    letterSpacing: -1,
  },
  greetingContainer: {
    width: '90%',
    backgroundColor: colors.branco,
    borderColor: colors.laranja,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 29,
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 18,
    color: colors.azulEscuro,
    fontWeight: '500',
  },
  greetingName: {
    fontWeight: '800',
    color: colors.laranja,
  },
  summaryCard: {
    width: '90%',
    backgroundColor: colors.azulEscuro,
    borderWidth: 1.5,
    borderColor: colors.branco,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 25,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.branco,
    textAlign: 'center',
    lineHeight: 24,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.laranja,
  },
  summaryHint: {
    fontSize: 12,
    color: colors.branco,
    textAlign: 'center',
    marginTop: 6,
  },
  sectionTitle: {
    width: '90%',
    fontSize: 18,
    fontWeight: '700',
    color: colors.azulEscuro,
    marginBottom: 15,
    marginLeft: 20,
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  inputCard: {
    width: '90%',
    backgroundColor: '#F9FBFB',
    borderWidth: 1,
    borderColor: '#DCEBEB',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.azulEscuro,
    marginBottom: 8,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.azulEscuro,
    borderRadius: 10,
    backgroundColor: colors.branco,
    overflow: 'hidden',
  },
  currencyTag: {
    backgroundColor: colors.azulEscuro,
    color: colors.branco,
    fontWeight: '700',
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  inputField: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    fontWeight: '600',
    color: colors.azulEscuro,
  },
  saveButton: {
    width: '90%',
    backgroundColor: colors.azulEscuro,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  saveButtonText: {
    color: colors.branco,
    fontSize: 17,
    fontWeight: '800',
  },
  aiButton: {
    width: '90%',
    backgroundColor: colors.laranja,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 35,
  },
  aiButtonText: {
    color: colors.branco,
    fontSize: 16,
    fontWeight: '700',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 55,
  },
  buttonText: {
    color: '#D9534F',
    fontSize: 14,
    fontWeight: '700',
  },
});