import { View, Text, StyleSheet, TextInput, Pressable , Alert,ScrollView} from 'react-native';
import colors from '@/constants/colors';
import { Link,router } from 'expo-router';
import {Ionicons} from '@expo/vector-icons'
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_URL } from '@/libs/api';


export default function signup() {

const [name,setName] = useState('');
const [email,setEmail] = useState('');
const [password,setPassword] = useState('');
const [loading,setLoading] = useState(false);

async function HandleSignUp() {
  if(!name.trim() || !email.trim() || !password.trim()) {
    Alert.alert('Preencha todos os campos') ;
    return;
  }
    
  setLoading(true)

  try {
    // ⚠️ Troque '/users' pelo caminho exato da rota de cadastro do seu backend Express
    const response = await fetch(`${API_URL}/usuarios/cadastro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      Alert.alert('Erro', data.message || 'Não foi possível criar a conta.');
      return;
    }

    Alert.alert('Sucesso', 'Conta criada com sucesso!');
    router.replace('/'); // Redireciona de volta para a tela de login
  } catch (error) {
    Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
  } finally {
    setLoading(false);
  }
}




  return (
     <SafeAreaView style={{flex:1,backgroundColor:colors.branco}}>

      <ScrollView style={{flex:1,backgroundColor:colors.branco}}>
            <View style={styles.container}>
      <View style={styles.header}>
        <Pressable 
        style={styles.backButton}
        onPress={() => router.back()}
        >
          <Ionicons name= "arrow-back" size={24} color={colors.azulEscuro} />
        </Pressable>
       
        <Text style={styles.logoText}>Criar uma conta</Text>

      </View>

      
      <View style={styles.form}>
        <View>
          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            placeholder="Digite o seu nome completo..."
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>


        <View>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            placeholder="Digite o seu email..."
            style={styles.input}
            autoCapitalize='none'
            keyboardType='email-address'
            value={email}
            onChangeText={setEmail}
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

        <Text style={{ color:colors.azulMedio}}>Mínimo de 8 caracteres</Text>



        {/* Botão agora está DENTRO do form */}
        <Pressable style={styles.button} onPress={HandleSignUp}>
          <Text style={styles.buttonText}>Cadastrar</Text>

        </Pressable>

       <Text
  style={styles.termoUso}
  onPress={() =>
    Alert.alert(
      'Termos e Privacidade (LGPD)',
      'Seus dados financeiros são armazenados de forma criptografada e utilizados exclusivamente para gerar suas análises e recomendações no TôSafe, sem compartilhamento com terceiros.'
    )
  }
>
  Ao se cadastrar, você concorda com nossos Termos de Uso e Política de Privacidade. {''}
  <Text style={{ textDecorationLine: 'none', fontWeight: '700', color:colors.laranja }}>
    Toque para ler.
  </Text>
  
</Text>
         
        
       
      
         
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
  label:{

    color: colors.azulEscuro,
    marginBottom: 6,
    fontWeight: '600',
} ,
 input:{

    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.azulEscuro,
    marginBottom: 20,
    padding: 14,
    
} , 
button:{

    backgroundColor: colors.laranja,
    padding: 14,
    borderRadius: 12,
    paddingLeft: 14,
    paddingRight: 14,
    alignSelf: 'center',
    alignItems: "center",
    width: '70%',
    marginTop : 25,
    justifyContent: "center",
} , 
buttonText:{
    color: colors.branco,
    fontSize : 16,
    fontWeight: "600",



} ,
link:{
    marginTop: 19,
    textAlign: 'center',
    
} ,


termoUso:{
    color: '#00A3A0',
  fontWeight: '600',
  fontSize: 12,
  lineHeight: 18,
  textAlign: 'center',
  alignSelf: 'center',
  width: '85%',
  marginTop: 16,
     
     
    

    


} ,
backButton:{

  backgroundColor: colors.branco,
  alignSelf: 'flex-start',
  padding: 8,
  borderRadius: 9,
  marginBottom: 8,


}




    


    


});