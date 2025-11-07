// Função para atualizar o relógio
    function atualizarRelogio() {
      const agora = new Date(); // Cria um novo objeto Date com a hora atual
      let horas = agora.getHours();
      let minutos = agora.getMinutes();
      let segundos = agora.getSeconds();

      // Adiciona um zero à esquerda se o número for menor que 10
      if (horas < 10) horas = '0' + horas;
      if (minutos < 10) minutos = '0' + minutos;
      if (segundos < 10) segundos = '0' + segundos;

      // Monta a string do relógio
      const horario = `${horas}:${minutos}:${segundos}`;

      // Atualiza o conteúdo do elemento HTML
      document.getElementById('relogio').textContent = horario;
    }

    // Atualiza o relógio a cada 1 segundo (1000 milissegundos)
    setInterval(atualizarRelogio, 1000);

    // Chama a função uma vez para exibir o horário imediatamente
    atualizarRelogio();
  