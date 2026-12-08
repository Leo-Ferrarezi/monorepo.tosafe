import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import colors from '@/constants/colors';
import { askConsultant, ChatMessage } from '@/libs/api';

const INITIAL_PROMPT =
  'Olá, acabei de abrir o consultor. Analise minha situação financeira.';

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList<ChatMessage>>(null);

  // Dispara a análise inicial automaticamente ao entrar na tela
  useEffect(() => {
    async function iniciarConsulta() {
      setLoading(true);
      try {
        const initialHistory: ChatMessage[] = [
          { role: 'user', text: INITIAL_PROMPT },
        ];
        const reply = await askConsultant(initialHistory);

        // Exibe direto a resposta personalizada do consultor na tela
        setMessages([{ role: 'model', text: reply }]);
      } catch (error: any) {
        Alert.alert(
          'Erro no Consultor',
          error.message || 'Não foi possível iniciar o Consultor IA.'
        );
      } finally {
        setLoading(false);
      }
    }

    iniciarConsulta();
  }, []);

  async function handleSend() {
    const texto = input.trim();
    if (!texto || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: texto };
    const updatedMessages = [...messages, userMsg];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      // Garante que o histórico enviado ao Gemini comece sempre com uma mensagem 'user'
      const apiHistory: ChatMessage[] = [
        { role: 'user', text: INITIAL_PROMPT },
        ...updatedMessages,
      ];

      const reply = await askConsultant(apiHistory);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Falha ao enviar mensagem.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Voltar</Text>
          </Pressable>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Consultor IA TôSafe</Text>
            <Text style={styles.headerSubtitle}>Análise baseada nas suas finanças</Text>
          </View>
          <View style={{ width: 60 }} />
        </View>

        {/* Lista de mensagens */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(_, index) => String(index)}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          renderItem={({ item }) => {
            const isUser = item.role === 'user';
            return (
              <View
                style={[
                  styles.bubble,
                  isUser ? styles.userBubble : styles.aiBubble,
                ]}
              >
                {!isUser && <Text style={styles.aiTag}>Consultor TôSafe</Text>}
                <Text
                  style={[
                    styles.messageText,
                    isUser ? styles.userText : styles.aiText,
                  ]}
                >
                  {item.text}
                </Text>
              </View>
            );
          }}
          ListFooterComponent={
            loading ? (
              <View style={styles.typingContainer}>
                <ActivityIndicator size="small" color={colors.laranja} />
                <Text style={styles.typingText}>
                  Analisando suas finanças...
                </Text>
              </View>
            ) : undefined
          }
        />

        {/* Barra de envio */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.textInput}
            placeholder="Pergunte sobre seus gastos, metas..."
            placeholderTextColor="#8FA3A8"
            value={input}
            onChangeText={setInput}
            multiline
          />
          <Pressable
            style={[
              styles.sendButton,
              (!input.trim() || loading) && { opacity: 0.5 },
            ]}
            onPress={handleSend}
            disabled={!input.trim() || loading}
          >
            <Text style={styles.sendButtonText}>Enviar</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.azulEscuro,
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F7F8',
  },
  header: {
    backgroundColor: colors.azulEscuro,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backButton: {
    width: 60,
    paddingVertical: 4,
  },
  backText: {
    color: colors.laranja,
    fontSize: 15,
    fontWeight: '700',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.branco,
    fontSize: 17,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#BFD2D6',
    fontSize: 12,
    marginTop: 2,
  },
  messagesList: {
    padding: 16,
    paddingBottom: 24,
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.laranja,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.branco,
    borderWidth: 1,
    borderColor: '#DCEBEB',
    borderBottomLeftRadius: 4,
  },
  aiTag: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.laranja,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: colors.branco,
    fontWeight: '600',
  },
  aiText: {
    color: colors.azulEscuro,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  typingText: {
    fontSize: 13,
    color: '#5C7277',
    fontStyle: 'italic',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.branco,
    borderTopWidth: 1,
    borderTopColor: '#DCEBEB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    backgroundColor: '#F4F7F8',
    borderWidth: 1,
    borderColor: '#CBDCE0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.azulEscuro,
  },
  sendButton: {
    backgroundColor: colors.azulEscuro,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: colors.branco,
    fontWeight: '700',
    fontSize: 15,
  },
});