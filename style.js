    if (risco === 'baixo' && horizonte === 'curto') {
        recomendacao = "Perfil: Conservador | Foco: Curto Prazo. Sugestão: 80% Renda Fixa Pós-Fixada (Tesouro Selic/CDBs), 20% Fundos de Renda Fixa de Baixa Volatilidade.";
    
    } else if (risco === 'medio' && horizonte === 'longo') {
        recomendacao = "Perfil: Moderado | Foco: Longo Prazo. Sugestão: 40% Renda Fixa (IPCA), 30% Fundos Multimercado, 30% Ações (Foco em Dividendos e BDRs).";
    
    } else if (risco === 'alto' && horizonte === 'longo') {
(Caixa), 50% Ações (Crescimento/Tech), 25% Fundos de Ações Internacionais, 15% Criptoativos/Venture Capital (Alto Risco).";
    
    } else if (risco === 'baixo') {
        recomendacao = "Perfil: Conservador. Sugestão: Alta alocação em Renda Fixa de baixo risco, buscando proteger o capital.";
    
    } else if (risco === 'medio') {
        recomendacao = "Perfil: Moderado. Sugestão: Equilíbrio entre Renda Fixa e Variável, buscando crescimento moderado com controle de risco.";
    
    } else if (risco === 'alto') {
        recomendacao = "Perfil: Agressivo. Sugestão: Maior exposição à Renda Variável e ativos de alto crescimento para maximizar o potencial de retorno.";
    
    } else {
        recomendacao = "Por favor, selecione as opções do seu perfil para gerar a recomendação.";
    }
