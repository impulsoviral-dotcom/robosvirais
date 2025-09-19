// Configuração dos Robôs
const robots = {
    headlines: {
        title: "Gerador de Headlines",
        description: "Crie títulos magnéticos que convertem",
        fields: [
            { name: "produto", label: "Nome do Produto/Serviço", type: "text", required: true },
            { name: "beneficio", label: "Principal Benefício", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "urgencia", label: "Elemento de Urgência", type: "text", required: false },
            { name: "tipo", label: "Tipo de Headline", type: "select", options: [
                "Curiosidade", "Benefício", "Urgência", "Prova Social", "Pergunta", "Número"
            ], required: true }
        ],
        generate: function(data) {
            const templates = {
                "Curiosidade": [
                    `O Segredo que ${data.publico} Não Quer que Você Saiba Sobre ${data.produto}`,
                    `Descoberta Chocante: Como ${data.beneficio} em Apenas 30 Dias`,
                    `O Método Secreto que Transformou a Vida de Milhares de ${data.publico}`
                ],
                "Benefício": [
                    `Como ${data.beneficio} com ${data.produto} em Tempo Record`,
                    `${data.produto}: A Solução Definitiva para ${data.beneficio}`,
                    `Transforme Sua Vida: ${data.beneficio} Garantido com ${data.produto}`
                ],
                "Urgência": [
                    `ÚLTIMAS VAGAS: ${data.produto} - ${data.beneficio} ${data.urgencia || 'Hoje'}`,
                    `Oferta Expira em 24h: ${data.beneficio} com ${data.produto}`,
                    `ATENÇÃO ${data.publico}: Última Chance de ${data.beneficio}`
                ],
                "Prova Social": [
                    `+10.000 ${data.publico} Já Conseguiram ${data.beneficio} com ${data.produto}`,
                    `Comprovado: ${data.produto} Entrega ${data.beneficio} em 90% dos Casos`,
                    `Testemunho Real: Como ${data.beneficio} Mudou Minha Vida`
                ],
                "Pergunta": [
                    `Você Sabia que é Possível ${data.beneficio} em 30 Dias?`,
                    `Por Que ${data.publico} Estão Escolhendo ${data.produto}?`,
                    `Qual o Segredo para ${data.beneficio} Rapidamente?`
                ],
                "Número": [
                    `7 Passos para ${data.beneficio} com ${data.produto}`,
                    `5 Segredos que Todo ${data.publico} Deveria Saber`,
                    `3 Erros que Impedem Você de ${data.beneficio}`
                ]
            };
            
            const selectedTemplates = templates[data.tipo] || templates["Benefício"];
            return selectedTemplates.map(template => `• ${template}`).join('\n\n');
        }
    },

    scripts: {
        title: "Criador de Scripts",
        description: "Scripts para vídeos e apresentações",
        fields: [
            { name: "tema", label: "Tema do Vídeo", type: "text", required: true },
            { name: "duracao", label: "Duração (minutos)", type: "number", required: true },
            { name: "objetivo", label: "Objetivo do Vídeo", type: "select", options: [
                "Vender", "Educar", "Engajar", "Converter", "Informar"
            ], required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "cta", label: "Call to Action", type: "text", required: true }
        ],
        generate: function(data) {
            const intro = `[INTRODUÇÃO - 0:00-0:30]
Olá ${data.publico}! Hoje vou compartilhar com vocês algo revolucionário sobre ${data.tema}.
Se você quer ${data.objetivo.toLowerCase()}, este vídeo é para você.
Fique até o final porque vou revelar o segredo que mudou tudo.`;

            const desenvolvimento = `[DESENVOLVIMENTO - 0:30-${Math.floor(data.duracao * 0.8)}:00]
Vamos direto ao ponto. ${data.tema} é algo que pode transformar completamente sua vida.
Deixe-me explicar o passo a passo:

1. PROBLEMA: A maioria das pessoas não sabe como abordar ${data.tema} corretamente
2. AGITAÇÃO: Isso está custando tempo, dinheiro e oportunidades
3. SOLUÇÃO: Existe uma forma comprovada de resolver isso
4. PROVA: Vou mostrar exemplos reais de quem conseguiu resultados`;

            const fechamento = `[FECHAMENTO - ${Math.floor(data.duracao * 0.8)}:00-${data.duracao}:00]
Agora você já sabe o segredo sobre ${data.tema}.
Mas conhecimento sem ação não vale nada.
${data.cta}

Se este vídeo foi útil, deixe seu like e se inscreva no canal.
Compartilhe com quem precisa saber disso.
Nos vemos no próximo vídeo!`;

            return `${intro}\n\n${desenvolvimento}\n\n${fechamento}`;
        }
    },

    posts: {
        title: "Gerador de Posts",
        description: "Posts para redes sociais que engajam",
        fields: [
            { name: "tema", label: "Tema do Post", type: "text", required: true },
            { name: "rede", label: "Rede Social", type: "select", options: [
                "Instagram", "Facebook", "LinkedIn", "Twitter", "TikTok"
            ], required: true },
            { name: "objetivo", label: "Objetivo", type: "select", options: [
                "Engajamento", "Vendas", "Tráfego", "Autoridade", "Relacionamento"
            ], required: true },
            { name: "tom", label: "Tom de Voz", type: "select", options: [
                "Casual", "Profissional", "Inspirador", "Educativo", "Divertido"
            ], required: true }
        ],
        generate: function(data) {
            const hooks = {
                "Engajamento": [
                    "Você concorda com isso? 👇",
                    "Polêmico, mas preciso falar:",
                    "Todo mundo deveria saber isso:"
                ],
                "Vendas": [
                    "ATENÇÃO: Oferta especial!",
                    "Última chance para:",
                    "Você não pode perder isso:"
                ],
                "Tráfego": [
                    "Link na bio para:",
                    "Acesse agora:",
                    "Clique e descubra:"
                ],
                "Autoridade": [
                    "Depois de 10 anos no mercado:",
                    "A verdade que ninguém conta:",
                    "Minha experiência me ensinou:"
                ],
                "Relacionamento": [
                    "Quero dividir com vocês:",
                    "Uma reflexão importante:",
                    "Algo que mudou minha perspectiva:"
                ]
            };

            const selectedHook = hooks[data.objetivo][Math.floor(Math.random() * hooks[data.objetivo].length)];
            
            const emojis = {
                "Instagram": "📸✨💫🔥💎",
                "Facebook": "👍❤️😊🎯💡",
                "LinkedIn": "💼📈🎯💡🚀",
                "Twitter": "🔥💯⚡🎯🚀",
                "TikTok": "🔥💯✨🎵🎬"
            };

            const post = `${selectedHook}

${data.tema} é algo que pode transformar completamente sua perspectiva.

Aqui estão 3 pontos importantes:

✅ Primeiro ponto relevante sobre o tema
✅ Segunda observação crucial
✅ Terceira dica valiosa

${data.tom === 'Inspirador' ? 'Lembre-se: você é capaz de mais do que imagina!' : ''}
${data.tom === 'Educativo' ? 'Conhecimento é poder quando aplicado na prática.' : ''}
${data.tom === 'Divertido' ? 'E aí, quem mais se identifica? 😄' : ''}

${data.objetivo === 'Engajamento' ? 'Comenta aí sua opinião! 👇' : ''}
${data.objetivo === 'Vendas' ? 'Link na bio para saber mais! 🔗' : ''}

#${data.tema.replace(/\s+/g, '')} #${data.rede.toLowerCase()} ${emojis[data.rede].split('').join(' ')}`;

            return post;
        }
    },

    emails: {
        title: "Criador de E-mails",
        description: "E-mails de vendas que convertem",
        fields: [
            { name: "assunto", label: "Assunto do E-mail", type: "text", required: true },
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "beneficio", label: "Principal Benefício", type: "text", required: true },
            { name: "preco", label: "Preço", type: "text", required: false },
            { name: "urgencia", label: "Urgência", type: "text", required: false },
            { name: "tipo", label: "Tipo de E-mail", type: "select", options: [
                "Lançamento", "Promoção", "Educativo", "Relacionamento", "Recuperação"
            ], required: true }
        ],
        generate: function(data) {
            const saudacao = `Olá!

Espero que esteja bem.`;

            const abertura = {
                "Lançamento": `Tenho uma novidade incrível para compartilhar com você.
Finalmente chegou: ${data.produto}!`,
                "Promoção": `Você pediu, eu escutei.
Uma oportunidade especial para você conseguir ${data.produto} com desconto.`,
                "Educativo": `Hoje quero compartilhar algo valioso sobre ${data.produto}.
Esta informação pode fazer toda a diferença.`,
                "Relacionamento": `Quero dividir com você uma reflexão importante.
Sobre ${data.produto} e como isso pode impactar sua vida.`,
                "Recuperação": `Notei que você demonstrou interesse em ${data.produto}.
Talvez tenha perdido nossa última conversa sobre isso.`
            };

            const corpo = `${abertura[data.tipo]}

Deixe-me explicar por que isso é importante para você:

🎯 ${data.beneficio}
✅ Resultados comprovados
🚀 Método testado e aprovado
💎 Qualidade garantida

${data.urgencia ? `⚠️ ATENÇÃO: ${data.urgencia}` : ''}

${data.preco ? `Investimento: ${data.preco}` : ''}

Não deixe essa oportunidade passar.`;

            const fechamento = `Qualquer dúvida, é só responder este e-mail.

Estou aqui para ajudar.

Um abraço,
[Seu Nome]

P.S.: ${data.tipo === 'Lançamento' ? 'As primeiras vagas são sempre as melhores!' : 'Lembre-se: quem não arrisca, não petisca.'}`;

            return `ASSUNTO: ${data.assunto}\n\n${saudacao}\n\n${corpo}\n\n${fechamento}`;
        }
    },

    ads: {
        title: "Gerador de Anúncios",
        description: "Anúncios para Facebook e Google Ads",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "beneficio", label: "Principal Benefício", type: "text", required: true },
            { name: "preco", label: "Preço/Oferta", type: "text", required: false },
            { name: "plataforma", label: "Plataforma", type: "select", options: [
                "Facebook", "Instagram", "Google", "YouTube", "LinkedIn"
            ], required: true },
            { name: "objetivo", label: "Objetivo", type: "select", options: [
                "Conversão", "Tráfego", "Engajamento", "Reconhecimento", "Leads"
            ], required: true }
        ],
        generate: function(data) {
            const headlines = [
                `${data.beneficio} Garantido com ${data.produto}`,
                `Descubra Como ${data.publico} Estão Conseguindo ${data.beneficio}`,
                `${data.produto}: A Solução que ${data.publico} Estava Esperando`
            ];

            const textos = [
                `Cansado de tentar ${data.beneficio} sem sucesso?

${data.produto} é a solução definitiva para ${data.publico} que querem resultados reais.

✅ ${data.beneficio} garantido
✅ Método comprovado
✅ Suporte completo
✅ Resultados em 30 dias

${data.preco ? `🔥 Oferta especial: ${data.preco}` : ''}

Não perca tempo. Clique agora e transforme sua vida!`,

                `ATENÇÃO ${data.publico}!

Você sabia que é possível ${data.beneficio} de forma simples e eficaz?

${data.produto} já ajudou milhares de pessoas como você.

🎯 Foco no que realmente funciona
⚡ Resultados rápidos
💎 Qualidade premium
🛡️ Garantia total

${data.preco ? `Investimento: ${data.preco}` : ''}

Clique e saiba mais!`,

                `Por que ${data.publico} estão escolhendo ${data.produto}?

Simples: RESULTADOS REAIS.

${data.beneficio} não é mais um sonho distante.
É uma realidade ao seu alcance.

🚀 Método exclusivo
📈 Resultados comprovados
👥 Comunidade ativa
🎓 Suporte especializado

${data.preco ? `Promoção limitada: ${data.preco}` : ''}

Sua transformação começa agora!`
            ];

            const ctas = {
                "Conversão": ["Compre Agora", "Garanta Sua Vaga", "Aproveite a Oferta"],
                "Tráfego": ["Saiba Mais", "Clique Aqui", "Acesse Agora"],
                "Engajamento": ["Comente", "Compartilhe", "Curta"],
                "Reconhecimento": ["Conheça", "Descubra", "Explore"],
                "Leads": ["Cadastre-se", "Baixe Grátis", "Receba Agora"]
            };

            const selectedHeadline = headlines[Math.floor(Math.random() * headlines.length)];
            const selectedTexto = textos[Math.floor(Math.random() * textos.length)];
            const selectedCTA = ctas[data.objetivo][Math.floor(Math.random() * ctas[data.objetivo].length)];

            return `PLATAFORMA: ${data.plataforma}
OBJETIVO: ${data.objetivo}

HEADLINE:
${selectedHeadline}

TEXTO DO ANÚNCIO:
${selectedTexto}

CALL TO ACTION:
${selectedCTA}

PÚBLICO-ALVO:
${data.publico}

PALAVRAS-CHAVE SUGERIDAS:
${data.produto.toLowerCase()}, ${data.beneficio.toLowerCase()}, ${data.publico.toLowerCase()}`;
        }
    },

    landing: {
        title: "Criador de Landing Pages",
        description: "Páginas de captura otimizadas",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "beneficio", label: "Principal Benefício", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "oferta", label: "Oferta/Lead Magnet", type: "text", required: true },
            { name: "urgencia", label: "Elemento de Urgência", type: "text", required: false }
        ],
        generate: function(data) {
            return `ESTRUTURA DA LANDING PAGE: ${data.produto}

=== CABEÇALHO ===
HEADLINE: ${data.beneficio} Garantido para ${data.publico}
SUBHEADLINE: Descubra o método que já transformou a vida de milhares de pessoas

=== SEÇÃO HERO ===
🎯 PROBLEMA: Você está cansado de tentar ${data.beneficio} sem sucesso?
⚡ AGITAÇÃO: Enquanto você espera, outros estão conseguindo resultados
✅ SOLUÇÃO: ${data.produto} é a resposta que você procurava

BOTÃO CTA: "QUERO ${data.oferta.toUpperCase()}"

=== BENEFÍCIOS ===
✅ ${data.beneficio} em tempo record
✅ Método comprovado e testado
✅ Suporte completo incluído
✅ Garantia de satisfação
✅ Resultados em 30 dias

=== PROVA SOCIAL ===
"Consegui ${data.beneficio} em apenas 2 semanas!" - Cliente Satisfeito
"Melhor investimento que já fiz!" - Outro Cliente
"Recomendo para todos os ${data.publico}!" - Mais um Depoimento

=== URGÊNCIA ===
${data.urgencia || 'Oferta por tempo limitado - Não perca!'}

=== FORMULÁRIO ===
[Nome]
[Email]
[WhatsApp]

BOTÃO: "GARANTIR MINHA VAGA AGORA"

=== RODAPÉ ===
© 2024 - Todos os direitos reservados
Política de Privacidade | Termos de Uso`;
        }
    },

    webinars: {
        title: "Gerador de Webinars",
        description: "Estrutura completa para webinars",
        fields: [
            { name: "tema", label: "Tema do Webinar", type: "text", required: true },
            { name: "duracao", label: "Duração (minutos)", type: "number", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "produto", label: "Produto a Vender", type: "text", required: true },
            { name: "preco", label: "Preço do Produto", type: "text", required: false }
        ],
        generate: function(data) {
            const intro = Math.floor(data.duracao * 0.1);
            const conteudo = Math.floor(data.duracao * 0.7);
            const oferta = Math.floor(data.duracao * 0.2);

            return `ROTEIRO WEBINAR: ${data.tema}
DURAÇÃO: ${data.duracao} minutos
PÚBLICO: ${data.publico}

=== INTRODUÇÃO (0-${intro} min) ===
• Boas-vindas e apresentação pessoal
• Quem sou eu e por que estou aqui
• O que você vai aprender hoje
• Regras do webinar (chat, perguntas, etc.)
• Promessa: "Ao final, você saberá exatamente como ${data.tema}"

=== CONTEÚDO PRINCIPAL (${intro}-${intro + conteudo} min) ===

PARTE 1: O PROBLEMA
• A realidade atual de ${data.publico}
• Os 3 maiores erros que impedem o sucesso
• Por que os métodos tradicionais não funcionam

PARTE 2: A SOLUÇÃO
• Apresentação do método/sistema
• Os 3 pilares fundamentais
• Casos de sucesso reais
• Demonstração prática

PARTE 3: PROVA
• Resultados de clientes
• Depoimentos em vídeo
• Dados e estatísticas
• Minha própria jornada

=== OFERTA (${intro + conteudo}-${data.duracao} min) ===
• Apresentação do ${data.produto}
• O que está incluído
• Bônus exclusivos
• Garantia
${data.preco ? `• Preço: ${data.preco}` : ''}
• Urgência e escassez
• Call to action final

=== PERGUNTAS E RESPOSTAS ===
• Responder dúvidas do chat
• Reforçar a oferta
• Último call to action

=== FECHAMENTO ===
• Agradecimentos
• Próximos passos
• Contatos`;
        }
    },

    funnels: {
        title: "Criador de Funis",
        description: "Funis de vendas completos",
        fields: [
            { name: "produto", label: "Produto Principal", type: "text", required: true },
            { name: "preco", label: "Preço do Produto", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "leadmagnet", label: "Lead Magnet", type: "text", required: true },
            { name: "tipo", label: "Tipo de Funil", type: "select", options: [
                "Tripwire", "Webinar", "VSL", "Quiz", "Masterclass"
            ], required: true }
        ],
        generate: function(data) {
            const funnelStructures = {
                "Tripwire": `FUNIL TRIPWIRE: ${data.produto}

PÁGINA 1: CAPTURA (Lead Magnet)
• Oferta: ${data.leadmagnet}
• Headline: "Baixe Grátis: ${data.leadmagnet}"
• Formulário: Nome + Email
• CTA: "BAIXAR AGORA"

PÁGINA 2: TRIPWIRE (Oferta Baixo Valor)
• Produto: Versão básica do ${data.produto}
• Preço: R$ 27,00
• Urgência: "Oferta especial só para novos cadastros"
• CTA: "APROVEITAR OFERTA"

PÁGINA 3: UPSELL 1 (Produto Principal)
• Produto: ${data.produto} Completo
• Preço: ${data.preco}
• Benefícios: Lista completa
• CTA: "UPGRADE AGORA"

PÁGINA 4: UPSELL 2 (Complemento)
• Produto: Bônus/Consultoria
• Preço: 50% do valor principal
• Urgência: "Última chance"
• CTA: "ADICIONAR AO PEDIDO"

PÁGINA 5: DOWNSELL
• Produto: Versão parcelada
• Preço: ${data.preco} em 3x
• CTA: "PARCELAR AGORA"`,

                "Webinar": `FUNIL WEBINAR: ${data.produto}

PÁGINA 1: INSCRIÇÃO NO WEBINAR
• Headline: "Webinar Gratuito: Como ${data.publico} Podem ${data.produto}"
• Data e horário
• Formulário: Nome + Email + WhatsApp
• CTA: "GARANTIR MINHA VAGA"

PÁGINA 2: CONFIRMAÇÃO
• "Vaga confirmada!"
• Instruções de acesso
• Calendário para adicionar
• Expectativa do conteúdo

PÁGINA 3: WEBINAR AO VIVO
• Conteúdo de valor
• Apresentação da oferta
• Urgência e escassez
• CTA durante apresentação

PÁGINA 4: OFERTA ESPECIAL
• ${data.produto} com desconto
• Preço: ${data.preco}
• Bônus exclusivos
• Garantia
• CTA: "APROVEITAR DESCONTO"

PÁGINA 5: ÚLTIMA CHANCE
• Replay por 24h
• Desconto ainda maior
• Urgência máxima
• CTA: "ÚLTIMA CHANCE"`
            };

            return funnelStructures[data.tipo] || funnelStructures["Tripwire"];
        }
    },

    storytelling: {
        title: "Gerador de Storytelling",
        description: "Histórias que vendem e conectam",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "problema", label: "Problema que Resolve", type: "text", required: true },
            { name: "transformacao", label: "Transformação Prometida", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "tipo", label: "Tipo de História", type: "select", options: [
                "Jornada do Herói", "Antes e Depois", "Descoberta", "Superação", "Transformação"
            ], required: true }
        ],
        generate: function(data) {
            const stories = {
                "Jornada do Herói": `A JORNADA DE TRANSFORMAÇÃO

Era uma vez um ${data.publico} comum, como você.
Ele enfrentava o mesmo problema: ${data.problema}.

Todos os dias, acordava com a sensação de que algo estava faltando.
Tentou várias soluções, mas nada funcionava.

Até que um dia, descobriu ${data.produto}.
No início, estava cético. "Será que isso realmente funciona?"

Mas decidiu tentar. E foi a melhor decisão da sua vida.

Em poucas semanas, começou a ver ${data.transformacao}.
Sua vida mudou completamente.

Hoje, ele é um exemplo de sucesso.
E você pode seguir o mesmo caminho.

${data.produto} é a ferramenta que faltava na sua jornada.
Sua transformação começa agora.`,

                "Antes e Depois": `ANTES E DEPOIS: UMA TRANSFORMAÇÃO REAL

ANTES:
• Lutava diariamente com ${data.problema}
• Sentia-se frustrado e sem esperança
• Tentou várias soluções sem sucesso
• Estava prestes a desistir

O MOMENTO DA VIRADA:
Foi quando descobriu ${data.produto}.
Uma solução diferente de tudo que havia tentado.

DEPOIS:
• Conseguiu ${data.transformacao}
• Recuperou a confiança
• Transformou sua realidade
• Agora ajuda outros a fazer o mesmo

A diferença? ${data.produto}.
A mesma ferramenta que pode transformar sua vida.

Se funcionou para ele, pode funcionar para você.
Sua transformação está a um clique de distância.`,

                "Descoberta": `A DESCOBERTA QUE MUDOU TUDO

Por anos, ${data.publico} sofriam com ${data.problema}.
Acreditavam que era "normal" viver assim.

Até que uma descoberta revolucionária mudou tudo.
Pesquisadores descobriram que ${data.transformacao} era possível.

Mas havia um problema: essa informação estava restrita.
Apenas alguns privilegiados tinham acesso.

Foi então que ${data.produto} nasceu.
Para democratizar essa descoberta.

Agora, qualquer ${data.publico} pode ter acesso.
Pode experimentar a mesma transformação.

Você não precisa mais aceitar ${data.problema}.
A solução existe. E está ao seu alcance.

${data.produto}: sua porta de entrada para uma nova realidade.`
            };

            return stories[data.tipo] || stories["Jornada do Herói"];
        }
    },

    objections: {
        title: "Criador de Objeções",
        description: "Respostas para objeções comuns",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "preco", label: "Preço", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "beneficio", label: "Principal Benefício", type: "text", required: true }
        ],
        generate: function(data) {
            return `MANUAL DE OBJEÇÕES: ${data.produto}

=== OBJEÇÃO: "ESTÁ MUITO CARO" ===
RESPOSTA:
"Entendo sua preocupação com o investimento. Mas vamos pensar juntos:
Quanto você já gastou tentando resolver isso por conta própria?
Quanto vale ${data.beneficio} na sua vida?
${data.preco} é um investimento que se paga sozinho.
Além disso, temos opções de parcelamento para facilitar."

=== OBJEÇÃO: "NÃO TENHO TEMPO" ===
RESPOSTA:
"Essa é exatamente a razão pela qual você PRECISA do ${data.produto}.
Ele foi criado para ${data.publico} ocupados como você.
São apenas 15 minutos por dia.
Você tem tempo para redes sociais? Então tem tempo para mudar sua vida.
O tempo que você 'não tem' hoje, será multiplicado amanhã."

=== OBJEÇÃO: "VOU PENSAR" ===
RESPOSTA:
"Claro, é uma decisão importante. Mas me permite uma pergunta:
Há quanto tempo você está 'pensando' em resolver ${data.problema}?
Enquanto você pensa, outros estão agindo e conseguindo resultados.
Esta oferta tem prazo limitado. Não deixe a oportunidade passar."

=== OBJEÇÃO: "JÁ TENTEI OUTRAS COISAS" ===
RESPOSTA:
"Perfeito! Isso significa que você sabe o que NÃO funciona.
${data.produto} é diferente porque [explicar diferencial].
Seus fracassos anteriores foram investimentos em aprendizado.
Agora você está pronto para o que realmente funciona."

=== OBJEÇÃO: "NÃO FUNCIONA PARA MIM" ===
RESPOSTA:
"Entendo sua preocupação. Por isso oferecemos garantia total.
Se em 30 dias você não conseguir ${data.beneficio}, devolvemos seu dinheiro.
Você não tem nada a perder e tudo a ganhar.
O risco é todo nosso."

=== OBJEÇÃO: "PRECISO CONVERSAR COM MINHA ESPOSA/MARIDO" ===
RESPOSTA:
"Que bom que vocês tomam decisões juntos! Isso é admirável.
Mas me permite sugerir algo? Mostre este material para ela/ele.
Explique como ${data.beneficio} vai impactar a família toda.
Tenho certeza de que ela/ele vai apoiar sua decisão."

=== OBJEÇÃO: "NÃO ENTENDO DE TECNOLOGIA" ===
RESPOSTA:
"Relaxe! ${data.produto} foi criado pensando em pessoas como você.
É tão simples que até uma criança consegue usar.
Além disso, nosso suporte está sempre disponível.
Você nunca estará sozinho nessa jornada."`;
        }
    },

    vsl: {
        title: "Gerador de VSL",
        description: "Video Sales Letters que convertem",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "problema", label: "Problema Principal", type: "text", required: true },
            { name: "solucao", label: "Solução Oferecida", type: "text", required: true },
            { name: "preco", label: "Preço", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "duracao", label: "Duração (minutos)", type: "number", required: true }
        ],
        generate: function(data) {
            const intro = Math.floor(data.duracao * 0.1);
            const problema = Math.floor(data.duracao * 0.2);
            const solucao = Math.floor(data.duracao * 0.4);
            const prova = Math.floor(data.duracao * 0.2);
            const oferta = Math.floor(data.duracao * 0.1);

            return `ROTEIRO VSL: ${data.produto}
DURAÇÃO: ${data.duracao} minutos
PÚBLICO: ${data.publico}

=== INTRODUÇÃO (0-${intro} min) ===
"Se você é ${data.publico} e está cansado de ${data.problema}, 
este vídeo vai mudar sua vida.

Nos próximos ${data.duracao} minutos, vou revelar o segredo que 
transformou a vida de milhares de pessoas como você.

Mas ATENÇÃO: assista até o final, porque vou fazer uma oferta 
especial que pode desaparecer a qualquer momento."

=== IDENTIFICAÇÃO DO PROBLEMA (${intro}-${intro + problema} min) ===
"Deixe-me adivinhar...

Você acorda todos os dias pensando em ${data.problema}.
Já tentou várias soluções, mas nada funcionou.
Está frustrado, cansado, quase desistindo.

Eu sei exatamente como você se sente.
Porque eu já estive no seu lugar.

A verdade é que ${data.problema} não é culpa sua.
O sistema está quebrado.
E eu vou provar isso para você."

=== APRESENTAÇÃO DA SOLUÇÃO (${intro + problema}-${intro + problema + solucao} min) ===
"Depois de anos de pesquisa, descobri algo revolucionário.
Um método que vai contra tudo que você aprendeu.

Apresento: ${data.produto}

Este não é mais um curso comum.
É um sistema completo que entrega ${data.solucao}.

Deixe-me explicar como funciona:

PASSO 1: [Explicar primeiro passo]
PASSO 2: [Explicar segundo passo]  
PASSO 3: [Explicar terceiro passo]

É simples, mas poderoso."

=== PROVA SOCIAL (${intro + problema + solucao}-${intro + problema + solucao + prova} min) ===
"Mas você não precisa acreditar só na minha palavra.

Veja o que nossos alunos estão dizendo:

[Depoimento 1]
[Depoimento 2]
[Depoimento 3]

Estes são apenas alguns dos milhares de casos de sucesso.
Pessoas comuns que conseguiram resultados extraordinários."

=== OFERTA (${intro + problema + solucao + prova}-${data.duracao} min) ===
"Agora você deve estar se perguntando: 
'Quanto custa ter acesso a tudo isso?'

Se você fosse contratar um especialista, pagaria pelo menos R$ 5.000.
Se fosse fazer um curso presencial, gastaria R$ 3.000.

Mas hoje, por ser um dos primeiros a assistir este vídeo,
você pode ter acesso completo por apenas ${data.preco}.

MAS ATENÇÃO: Esta oferta é limitada.
Apenas para as próximas 100 pessoas.

Clique no botão abaixo AGORA e garante sua vaga.

Sua transformação começa hoje!"

=== URGÊNCIA E ESCASSEZ ===
"Lembre-se: apenas 100 vagas disponíveis.
Quando acabar, acabou.
Não perca esta oportunidade única."`;
        }
    },

    sequences: {
        title: "Criador de Sequências",
        description: "Sequências de e-mail marketing",
        fields: [
            { name: "produto", label: "Produto/Serviço", type: "text", required: true },
            { name: "publico", label: "Público-Alvo", type: "text", required: true },
            { name: "objetivo", label: "Objetivo da Sequência", type: "select", options: [
                "Vendas", "Relacionamento", "Educação", "Reativação", "Onboarding"
            ], required: true },
            { name: "dias", label: "Número de E-mails", type: "number", required: true }
        ],
        generate: function(data) {
            const sequences = {
                "Vendas": [
                    "Bem-vindo! Sua jornada começa aqui",
                    "O maior erro que ${data.publico} cometem",
                    "A verdade que ninguém conta sobre ${data.produto}",
                    "Caso de sucesso: Como Maria transformou sua vida",
                    "Você está cometendo estes 3 erros?",
                    "URGENTE: Oferta especial termina amanhã",
                    "Última chance - Não perca esta oportunidade"
                ],
                "Relacionamento": [
                    "Obrigado por se juntar à nossa comunidade",
                    "Minha história pessoal com ${data.produto}",
                    "Dica valiosa para ${data.publico}",
                    "Pergunta importante para você",
                    "Conteúdo exclusivo para assinantes",
                    "Como posso ajudar você ainda mais?",
                    "Vamos continuar juntos nesta jornada"
                ],
                "Educação": [
                    "Aula 1: Fundamentos de ${data.produto}",
                    "Aula 2: Estratégias avançadas",
                    "Aula 3: Casos práticos",
                    "Aula 4: Erros comuns e como evitar",
                    "Aula 5: Ferramentas essenciais",
                    "Aula 6: Próximos passos",
                    "Certificado e recursos extras"
                ]
            };

            const selectedSequence = sequences[data.objetivo] || sequences["Vendas"];
            let result = `SEQUÊNCIA DE E-MAIL MARKETING: ${data.produto}\nOBJETIVO: ${data.objetivo}\nPÚBLICO: ${data.publico}\n\n`;

            for (let i = 0; i < Math.min(data.dias, selectedSequence.length); i++) {
                result += `=== E-MAIL ${i + 1} - DIA ${i + 1} ===\n`;
                result += `ASSUNTO: ${selectedSequence[i]}\n\n`;
                result += `Olá!\n\n`;
                
                if (i === 0) {
                    result += `Seja bem-vindo à nossa comunidade!\n\nVocê tomou uma decisão incrível ao se juntar a nós.\n\nNos próximos dias, vou compartilhar conteúdos valiosos sobre ${data.produto}.\n\n`;
                } else if (data.objetivo === "Vendas" && i >= data.dias - 2) {
                    result += `Esta é uma oportunidade única para ${data.publico}.\n\n${data.produto} pode transformar sua vida.\n\nMas esta oferta é por tempo limitado.\n\nNão perca!\n\n`;
                } else {
                    result += `Hoje quero compartilhar algo importante sobre ${data.produto}.\n\nEsta informação pode fazer toda a diferença na sua jornada.\n\n`;
                }
                
                result += `Um abraço,\n[Seu Nome]\n\n`;
                result += `P.S.: Responda este e-mail se tiver alguma dúvida!\n\n`;
                result += `---\n\n`;
            }

            return result;
        }
    }
};

// Funções principais
function openRobot(robotType) {
    const robot = robots[robotType];
    if (!robot) return;

    const modal = document.getElementById('robotModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = robot.title;
    
    // Criar interface do robô
    let html = `
        <div class="robot-interface">
            <p style="margin-bottom: 20px; color: #666;">${robot.description}</p>
            <form id="robotForm">
    `;

    robot.fields.forEach(field => {
        html += `
            <div class="input-group">
                <label for="${field.name}">${field.label}${field.required ? ' *' : ''}</label>
        `;

        if (field.type === 'select') {
            html += `<select id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>`;
            html += `<option value="">Selecione...</option>`;
            field.options.forEach(option => {
                html += `<option value="${option}">${option}</option>`;
            });
            html += `</select>`;
        } else if (field.type === 'textarea') {
            html += `<textarea id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}></textarea>`;
        } else {
            html += `<input type="${field.type}" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''}>`;
        }

        html += `</div>`;
    });

    html += `
                <button type="submit" class="generate-btn">
                    <i class="fas fa-magic"></i>
                    Gerar Conteúdo
                </button>
            </form>
            
            <div id="resultSection" style="display: none;">
                <h4>Resultado:</h4>
                <div id="resultArea" class="result-area"></div>
                <button onclick="copyResult()" class="copy-btn">
                    <i class="fas fa-copy"></i>
                    Copiar Resultado
                </button>
            </div>
        </div>
    `;

    modalBody.innerHTML = html;

    // Adicionar event listener para o formulário
    document.getElementById('robotForm').addEventListener('submit', function(e) {
        e.preventDefault();
        generateContent(robotType);
    });

    modal.style.display = 'block';
}

function generateContent(robotType) {
    const robot = robots[robotType];
    const form = document.getElementById('robotForm');
    const formData = new FormData(form);
    const data = {};

    // Coletar dados do formulário
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    // Validar campos obrigatórios
    const missingFields = robot.fields
        .filter(field => field.required && !data[field.name])
        .map(field => field.label);

    if (missingFields.length > 0) {
        alert(`Por favor, preencha os campos obrigatórios: ${missingFields.join(', ')}`);
        return;
    }

    // Mostrar loading
    const generateBtn = document.querySelector('.generate-btn');
    const originalText = generateBtn.innerHTML;
    generateBtn.innerHTML = '<div class="loading"></div> Gerando...';
    generateBtn.disabled = true;

    // Simular processamento
    setTimeout(() => {
        try {
            const result = robot.generate(data);
            
            document.getElementById('resultArea').textContent = result;
            document.getElementById('resultSection').style.display = 'block';
            
            // Scroll para o resultado
            document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
        } catch (error) {
            alert('Erro ao gerar conteúdo. Tente novamente.');
            console.error(error);
        } finally {
            generateBtn.innerHTML = originalText;
            generateBtn.disabled = false;
        }
    }, 1500);
}

function copyResult() {
    const resultArea = document.getElementById('resultArea');
    const text = resultArea.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
        copyBtn.style.background = '#28a745';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '#28a745';
        }, 2000);
    }).catch(() => {
        alert('Erro ao copiar. Selecione o texto manualmente.');
    });
}

function closeModal() {
    document.getElementById('robotModal').style.display = 'none';
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Fechar modal clicando fora
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('robotModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Navegação ativa
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Adicionar animações aos cards
function addCardAnimations() {
    const cards = document.querySelectorAll('.robot-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Inicializar animações quando a página carregar
document.addEventListener('DOMContentLoaded', addCardAnimations);