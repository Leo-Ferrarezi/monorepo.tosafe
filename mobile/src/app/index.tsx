import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import colors from '@/constants/colors';
import { Link } from 'expo-router';

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Entrar no TôSafe  🤙 </Text>
      </View>

      {/* Removida a View extra sem estilo! Agora o form é filho direto do container */}
      <View style={styles.form}>
        <View>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            placeholder="Digite o seu email..."
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            placeholder="Digite sua senha..."
            style={styles.input}
            secureTextEntry={true}
          />
        </View>

        <Text style={{ color:colors.azulMedio}}>Esqueci minha senha</Text>



        {/* Botão agora está DENTRO do form */}
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </Pressable>

        <Link href='/(auth)/signup/page' style={styles.link}>
        
        <Text style={{color:colors.azulMedio}}>Ainda não tem conta?</Text>
         <Text style={{color:colors.laranja}}>  Cadastre-se</Text>
        </Link>
      </View>
    </View>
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
    
}





    


    


});