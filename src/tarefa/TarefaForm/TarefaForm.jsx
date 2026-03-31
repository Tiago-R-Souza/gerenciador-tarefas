import { useState } from 'react';
import { TextField, Button, MenuItem, Box, Paper, CircularProgress } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import InputData from '../../data/InputData';

function TarefaForm({ onAdicionar }) {
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('trabalho');
  const [data, setData] = useState('');
  // Estado para controlar o carregamento do envio
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (titulo.trim() === '' || data === '') {
      alert('Por favor, preencha o título e a data da tarefa');
      return;
    }

    setEnviando(true); // Bloqueia o botão e indica processamento

    const novaTarefa = {
      titulo: titulo,
      categoria: categoria,
      data: data,
      concluida: false
    };

    try {
      // Aguarda a promessa do onAdicionar (que vem do App.jsx com addDoc)
      await onAdicionar(novaTarefa);
      
      // Limpa os campos apenas se o envio for bem-sucedido
      setTitulo('');
      setData('');
    } catch (error) {
      alert("Erro ao salvar a tarefa: " + error.message);
    } finally {
      setEnviando(false); // Libera o botão independente de sucesso ou erro
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField 
          label="O que precisa ser feito?" 
          variant="outlined"
          value={titulo} 
          onChange={(e) => setTitulo(e.target.value)} 
          fullWidth 
          required
          disabled={enviando} // Desabilita input durante envio
        />
        
        <Box sx={{ display: 'flex', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
          <TextField
            select
            label="Categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            sx={{ minWidth: 150, flex: 1 }}
            disabled={enviando}
          >
            <MenuItem value="trabalho">💼 Trabalho</MenuItem>
            <MenuItem value="estudar">📚 Estudar</MenuItem>
            <MenuItem value="lembrete">🔔 Lembrete</MenuItem>
          </TextField>

          <Box sx={{ flex: 1 }}>
            <InputData 
              value={data} 
              onChange={(e) => setData(e.target.value)} 
              disabled={enviando} // Certifique-se que seu componente InputData suporte a prop 'disabled'
            />
          </Box>
        </Box>

        <Button 
          type="submit" 
          variant="contained" 
          size="large"
          disabled={enviando} // Impede cliques duplos
          startIcon={enviando ? <CircularProgress size={20} color="inherit" /> : <AddIcon />}
          sx={{ 
            backgroundColor: '#6c63ff', 
            '&:hover': { backgroundColor: '#5650d8' },
            fontWeight: 'bold',
            py: 1.5
          }}
        >
          {enviando ? 'Salvando...' : 'Adicionar Tarefa'}
        </Button>
      </Box>
    </Paper>
  );
}

export default TarefaForm;
