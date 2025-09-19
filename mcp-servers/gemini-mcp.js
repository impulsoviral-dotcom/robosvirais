#!/usr/bin/env node

/**
 * Gemini MCP Server
 * Integração com Google AI Gemini para o projeto TRAE
 * Fornece acesso às capacidades do Gemini via MCP (Model Context Protocol)
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';

class GeminiMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'gemini-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.genAI = null;
    this.model = null;
    this.setupToolHandlers();
  }

  async initialize() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }

    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    console.error('Gemini MCP Server initialized successfully');
  }

  setupToolHandlers() {
    // Lista todas as ferramentas disponíveis
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'gemini_generate_text',
            description: 'Gera texto usando Google Gemini AI',
            inputSchema: {
              type: 'object',
              properties: {
                prompt: {
                  type: 'string',
                  description: 'O prompt para geração de texto',
                },
                temperature: {
                  type: 'number',
                  description: 'Temperatura para controle de criatividade (0.0-1.0)',
                  minimum: 0,
                  maximum: 1,
                  default: 0.7,
                },
                maxTokens: {
                  type: 'number',
                  description: 'Número máximo de tokens na resposta',
                  default: 1000,
                },
              },
              required: ['prompt'],
            },
          },
          {
            name: 'gemini_analyze_content',
            description: 'Analisa conteúdo usando Gemini AI',
            inputSchema: {
              type: 'object',
              properties: {
                content: {
                  type: 'string',
                  description: 'Conteúdo para análise',
                },
                analysisType: {
                  type: 'string',
                  description: 'Tipo de análise (sentiment, summary, keywords, etc.)',
                  enum: ['sentiment', 'summary', 'keywords', 'topics', 'quality'],
                  default: 'summary',
                },
              },
              required: ['content'],
            },
          },
          {
            name: 'gemini_create_marketing_copy',
            description: 'Cria copy de marketing usando Gemini AI',
            inputSchema: {
              type: 'object',
              properties: {
                product: {
                  type: 'string',
                  description: 'Nome ou descrição do produto/serviço',
                },
                audience: {
                  type: 'string',
                  description: 'Público-alvo',
                },
                tone: {
                  type: 'string',
                  description: 'Tom da comunicação',
                  enum: ['professional', 'casual', 'persuasive', 'friendly', 'urgent'],
                  default: 'persuasive',
                },
                copyType: {
                  type: 'string',
                  description: 'Tipo de copy',
                  enum: ['headline', 'description', 'cta', 'email', 'ad', 'social'],
                  default: 'ad',
                },
              },
              required: ['product', 'audience'],
            },
          },
          {
            name: 'gemini_optimize_content',
            description: 'Otimiza conteúdo existente usando Gemini AI',
            inputSchema: {
              type: 'object',
              properties: {
                content: {
                  type: 'string',
                  description: 'Conteúdo para otimização',
                },
                goal: {
                  type: 'string',
                  description: 'Objetivo da otimização',
                  enum: ['seo', 'conversion', 'readability', 'engagement', 'clarity'],
                  default: 'conversion',
                },
                targetKeywords: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Palavras-chave alvo (para SEO)',
                },
              },
              required: ['content'],
            },
          },
        ],
      };
    });

    // Manipula chamadas de ferramentas
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'gemini_generate_text':
            return await this.generateText(args);
          case 'gemini_analyze_content':
            return await this.analyzeContent(args);
          case 'gemini_create_marketing_copy':
            return await this.createMarketingCopy(args);
          case 'gemini_optimize_content':
            return await this.optimizeContent(args);
          default:
            throw new McpError(
              ErrorCode.MethodNotFound,
              `Unknown tool: ${name}`
            );
        }
      } catch (error) {
        throw new McpError(
          ErrorCode.InternalError,
          `Error executing tool ${name}: ${error.message}`
        );
      }
    });
  }

  async generateText(args) {
    const { prompt, temperature = 0.7, maxTokens = 1000 } = args;

    const result = await this.model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
    });

    const response = await result.response;
    const text = response.text();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            generated_text: text,
            model: 'gemini-pro',
            timestamp: new Date().toISOString(),
          }, null, 2),
        },
      ],
    };
  }

  async analyzeContent(args) {
    const { content, analysisType = 'summary' } = args;

    const prompts = {
      sentiment: `Analise o sentimento do seguinte conteúdo e classifique como positivo, negativo ou neutro. Forneça também uma pontuação de confiança:\n\n${content}`,
      summary: `Faça um resumo conciso e informativo do seguinte conteúdo:\n\n${content}`,
      keywords: `Extraia as palavras-chave mais importantes do seguinte conteúdo:\n\n${content}`,
      topics: `Identifique os principais tópicos abordados no seguinte conteúdo:\n\n${content}`,
      quality: `Avalie a qualidade do seguinte conteúdo considerando clareza, relevância e engajamento:\n\n${content}`,
    };

    const prompt = prompts[analysisType] || prompts.summary;
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const analysis = response.text();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            analysis_type: analysisType,
            analysis: analysis,
            original_content_length: content.length,
            timestamp: new Date().toISOString(),
          }, null, 2),
        },
      ],
    };
  }

  async createMarketingCopy(args) {
    const { product, audience, tone = 'persuasive', copyType = 'ad' } = args;

    const prompts = {
      headline: `Crie um headline impactante para ${product} direcionado para ${audience}. Tom: ${tone}`,
      description: `Escreva uma descrição persuasiva para ${product} que ressoe com ${audience}. Tom: ${tone}`,
      cta: `Crie um call-to-action convincente para ${product} direcionado para ${audience}. Tom: ${tone}`,
      email: `Escreva um email de marketing para ${product} direcionado para ${audience}. Tom: ${tone}`,
      ad: `Crie um anúncio completo para ${product} direcionado para ${audience}. Tom: ${tone}. Inclua headline, descrição e CTA.`,
      social: `Crie uma postagem para redes sociais promovendo ${product} para ${audience}. Tom: ${tone}`,
    };

    const prompt = prompts[copyType] || prompts.ad;
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const copy = response.text();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            copy_type: copyType,
            product,
            audience,
            tone,
            generated_copy: copy,
            timestamp: new Date().toISOString(),
          }, null, 2),
        },
      ],
    };
  }

  async optimizeContent(args) {
    const { content, goal = 'conversion', targetKeywords = [] } = args;

    const prompts = {
      seo: `Otimize o seguinte conteúdo para SEO${targetKeywords.length ? ` usando as palavras-chave: ${targetKeywords.join(', ')}` : ''}:\n\n${content}`,
      conversion: `Otimize o seguinte conteúdo para aumentar a taxa de conversão:\n\n${content}`,
      readability: `Melhore a legibilidade do seguinte conteúdo:\n\n${content}`,
      engagement: `Otimize o seguinte conteúdo para aumentar o engajamento:\n\n${content}`,
      clarity: `Melhore a clareza e compreensão do seguinte conteúdo:\n\n${content}`,
    };

    const prompt = prompts[goal] || prompts.conversion;
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const optimizedContent = response.text();

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            optimization_goal: goal,
            target_keywords: targetKeywords,
            original_content: content,
            optimized_content: optimizedContent,
            timestamp: new Date().toISOString(),
          }, null, 2),
        },
      ],
    };
  }

  async run() {
    await this.initialize();
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Gemini MCP Server running on stdio');
  }
}

// Executar o servidor
const server = new GeminiMCPServer();
server.run().catch(console.error);