import { useState } from 'react';
import { auth, provider } from '../services/firebase'; // Importe o provider aqui
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup 
} from 'firebase/auth';
import { 
  Container, Paper, TextField, Button, 
  Typography, Box, Divider 
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google'; // Ícone do Google

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [ehCadastro, setEhCadastro] = useState(false);

  // Login com E-mail e Senha
  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (ehCadastro) {
        await createUserWithEmailAndPassword(auth, email, senha);
      } else {
        await signInWithEmailAndPassword(auth, email, senha);
      }
    } catch (error) {
      alert("Erro na autenticação: " + error.message);
    }
  };

  // Login com Google
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      // O Firebase já gerencia o estado de login automaticamente
    } catch (error) {
      alert("Erro ao logar com Google: " + error.message);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" align="center" gutterBottom>
          {ehCadastro ? "Criar Conta" : "Entrar no App"}
        </Typography>
        
        <Box component="form" onSubmit={handleAuth} sx={{ mt: 2 }}>
          <TextField
            fullWidth label="E-mail" margin="normal"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth label="Senha" type="password" margin="normal"
            value={senha} onChange={(e) => setSenha(e.target.value)}
          />
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 3, mb: 2, bgcolor: '#6c63ff' }}>
            {ehCadastro ? "Cadastrar" : "Entrar"}
          </Button>

          {/* Divisor Visual */}
          <Divider sx={{ my: 2 }}>OU</Divider>

          {/* Botão do Google */}
          <Button 
            fullWidth 
            variant="outlined" 
            startIcon={<GoogleIcon />} 
            onClick={handleGoogleLogin}
            sx={{ mb: 2, color: '#4285F4', borderColor: '#4285F4' }}
          >
            Entrar com Google
          </Button>

          <Button fullWidth onClick={() => setEhCadastro(!ehCadastro)}>
            {ehCadastro ? "Já tem conta? Entre" : "Não tem conta? Cadastre-se"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default Login;
