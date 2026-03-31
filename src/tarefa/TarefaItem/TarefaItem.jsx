import './TarefaItem.scss';
import { Card, CardContent, Checkbox, IconButton, Typography, Stack, Box, Chip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

function TarefaItem({ tarefa, onRemover, onAlternar }) {
  const dataTarefa = new Date(tarefa.data);
  const agora = new Date();
  const estaAtrasada = !tarefa.concluida && dataTarefa < agora;

  const formatarData = (dataStr) => {
    if (!dataStr) return "Sem data";
    return new Date(dataStr).toLocaleString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };

  return (
    <Card className={`tarefa-card ${tarefa.concluida ? "concluida" : ""} ${estaAtrasada ? "atrasada" : ""}`}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Checkbox 
            checked={tarefa.concluida} 
            onChange={() => onAlternar(tarefa.id, tarefa.concluida)} 
          />
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 'bold', textDecoration: tarefa.concluida ? 'line-through' : 'none' }}>
              {tarefa.titulo}
            </Typography>
            <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              📅 {formatarData(tarefa.data)}
              {estaAtrasada && <span className="aviso-atraso"><WarningAmberIcon sx={{ fontSize: 14 }} /> ATRASADA</span>}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <Chip label={tarefa.categoria} size="small" variant="outlined" />
          <IconButton onClick={() => onRemover(tarefa.id)} color="error">
            <DeleteIcon />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default TarefaItem;
