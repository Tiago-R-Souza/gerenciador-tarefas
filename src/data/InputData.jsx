function InputData({ value, onChange }) {
  // CORREÇÃO DO FUSO HORÁRIO:
  // Isso garante que o 'agora' seja exatamente o que aparece no seu relógio no Brasil
  const agoraLocal = new Date();
  agoraLocal.setMinutes(agoraLocal.getMinutes() - agoraLocal.getTimezoneOffset());
  const dataMinimaFormatada = agoraLocal.toISOString().slice(0, 16);

  return (
    <div className="campo-data-container">
      <label>Prazo final:</label>
      <input 
        type="datetime-local" 
        value={value}
        onChange={onChange}
        min={dataMinimaFormatada} // Agora você consegue selecionar horários de hoje!
        className="input-data"
      />
    </div>
  );
}

export default InputData;
