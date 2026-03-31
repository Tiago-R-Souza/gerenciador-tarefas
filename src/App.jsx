import { useState, useEffect } from 'react'
// CORREÇÃO DOS CAMINHOS:
import TarefaForm from './tarefa/TarefaForm/TarefaForm' 
import TarefaItem from './tarefa/TarefaItem/TarefaItem' 
import Login from './auth/Login' 

// Material UI - Adicionado Paper ao import
import { Container, Typography, Box, ToggleButton, ToggleButtonGroup, Stack, Button, CircularProgress, Paper } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'

// Firebase
import { db, auth } from './services/firebase' 
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, onSnapshot, addDoc, doc, deleteDoc, updateDoc, query, orderBy, where } from 'firebase/firestore'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [tarefas, setTarefas] = useState([])
  const [filtro, setFiltro] = useState('todas')

  // 1. MONITORAR AUTENTICAÇÃO
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUsuario(user)
      setCarregando(false)
    })
    return () => unsubscribeAuth()
  }, [])

  // 2. CARREGAR TAREFAS (Apenas do usuário logado)
  useEffect(() => {
    if (!usuario) {
      setTarefas([])
      return
    }

    const q = query(
      collection(db, "tarefas"), 
      where("userId", "==", usuario.uid), 
      orderBy("data", "asc")
    )
    
    const unsubscribeDb = onSnapshot(q, (querySnapshot) => {
      const tarefasArray = []
      querySnapshot.forEach((doc) => {
        tarefasArray.push({ ...doc.data(), id: doc.id })
      })
      setTarefas(tarefasArray)
    }, (error) => {
      console.error("Erro no Snapshot: ", error)
    })

    return () => unsubscribeDb()
  }, [usuario])

  // REQUISITO: ANÁLISE DE DADOS
  const totalTarefas = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const porcentagem = totalTarefas > 0 ? Math.round((concluidas / totalTarefas) * 100) : 0;

  const adicionarTarefa = async (novaTarefa) => {
    try {
      await addDoc(collection(db, "tarefas"), {
        ...novaTarefa,
        userId: usuario.uid 
      })
    } catch (e) { console.error("Erro ao adicionar: ", e) }
  }

  const removerTarefa = async (id) => {
    try { await deleteDoc(doc(db, "tarefas", id)) } catch (e) { console.error(e) }
  }

  const alternarConcluida = async (id, statusAtual) => {
    try {
      await updateDoc(doc(db, "tarefas", id), { concluida: !statusAtual })
    } catch (e) { console.error(e) }
  }

  const handleLogout = () => signOut(auth)

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  if (carregando) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (!usuario) {
    return <Login />
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#6c63ff' }}>
          📝 Tarefas
        </Typography>
        <Button 
          variant="outlined" 
          color="inherit" 
          size="small" 
          startIcon={<LogoutIcon />} 
          onClick={handleLogout}
        >
          Sair
        </Button>
      </Box>

      {/* BLOCO DE ANÁLISE DE DADOS */}
      <Paper elevation={1} sx={{ p: 2, mb: 3, textAlign: 'center', bgcolor: '#f0efff', borderRadius: 2 }}>
        <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 'bold' }}>
          Sua Produtividade
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Você concluiu <strong>{concluidas}</strong> de <strong>{totalTarefas}</strong> tarefas ({porcentagem}%)
        </Typography>
      </Paper>
      
      <TarefaForm onAdicionar={adicionarTarefa} />

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <ToggleButtonGroup value={filtro} exclusive onChange={(e, v) => v && setFiltro(v)} color="primary">
          <ToggleButton value="todas">Todas</ToggleButton>
          <ToggleButton value="pendentes">Pendentes</ToggleButton>
          <ToggleButton value="concluidas">Concluídas</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Stack spacing={2}>
        {tarefasFiltradas.length === 0 ? (
          <Typography align="center" color="textSecondary">Nenhuma tarefa encontrada.</Typography>
        ) : (
          tarefasFiltradas.map(tarefa => (
            <TarefaItem 
              key={tarefa.id} 
              tarefa={tarefa} 
              onRemover={removerTarefa} 
              onAlternar={alternarConcluida} 
            />
          ))
        )}
      </Stack>
    </Container>
  )
}

export default App
