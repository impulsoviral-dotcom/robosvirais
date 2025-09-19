#!/usr/bin/env node

/**
 * Cliente de Exemplo MCP para Gemini
 * Demonstra como usar o servidor MCP Gemini
 */

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { spawn } from 'child_process';

class GeminiMCPClient {
  constructor() {
    this.client = new Client(
      {
        name: 'gemini-mcp-client',
        version: '1.0.0',
      },
      {
        capabilities: {},
      }
    );
  }

  async connect() {
    // Inicia o servidor MCP
    const serverProcess = spawn('node', ['./mcp-servers/gemini-mcp.js'], {
      stdio: ['pipe', 'pipe', 'inherit'],
      env: {
        ...process.env,
        GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      },
    });

    // Conecta ao servidor via stdio
    const transport = new StdioClientTransport({
      reader: serverProcess.stdout,
      writer: serverProcess.stdin,
    });

    await this.client.connect(transport);
    console.log('Conectado ao servidor MCP Gemini');

    return serverProcess;
  }

  async listTools() {
    const response = await this.client.request(
      { method: 'tools/list' },
      {}
    );
    return response.tools;
  }

  async generateText(prompt, options = {}) {
    const response = await this.client.request(
      { method: 'tools/call' },
      {
        name: 'gemini_generate_text',
        arguments: {
          prompt,
          ...options,
        },
      }
    );
    return JSON.parse(response.content[0].text);
  }

  async analyzeContent(content, analysisType = 'summary') {
    const response = await this.client.request(
      { method: 'tools/call' },
      {
        name: 'gemini_analyze_content',
        arguments: {
          content,
          analysisType,
        },
      }
    );
    return JSON.parse(response.content[0].text);
  }

  async createMarketingCopy(product, audience, options = {}) {
    const response = await this.client.request(
      { method: 'tools/call' },
      {
        name: 'gemini_create_marketing_copy',
        arguments: {
          product,
          audience,
          ...options,
        },
      }
    );
    return JSON.parse(response.content[0].text);
  }

  async optimizeContent(content, goal = 'conversion', targetKeywords = []) {
    const response = await this.client.request(
      { method: 'tools/call' },
      {
        name: 'gemini_optimize_content',
        arguments: {
          content,
          goal,
          targetKeywords,
        },
      }
    );
    return JSON.parse(response.content[0].text);
  }

  async disconnect() {
    await this.client.close();
  }
}

// Exemplo de uso
async function exemploUso() {
  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY não encontrada nas variáveis de ambiente');
    console.log('💡 Configure sua chave API do Gemini:');
    console.log('   export GEMINI_API_KEY="sua_chave_aqui"');
    process.exit(1);
  }

  const client = new GeminiMCPClient();
  let serverProcess;

  try {
    console.log('🚀 Iniciando cliente MCP Gemini...');
    serverProcess = await client.connect();

    console.log('\n📋 Listando ferramentas disponíveis...');
    const tools = await client.listTools();
    console.log('Ferramentas:', tools.map(t => t.name).join(', '));

    console.log('\n✨ Testando geração de texto...');
    const textResult = await client.generateText(
      'Escreva um slogan criativo para um curso de marketing digital'
    );
    console.log('Texto gerado:', textResult.generated_text);

    console.log('\n🔍 Testando análise de conteúdo...');
    const analysisResult = await client.analyzeContent(
      'Este curso de marketing digital vai transformar sua vida profissional!',
      'sentiment'
    );
    console.log('Análise:', analysisResult.analysis);

    console.log('\n📢 Testando criação de copy de marketing...');
    const copyResult = await client.createMarketingCopy(
      'Método Igoriano - Curso de Anúncios com IA',
      'Empreendedores digitais',
      { copyType: 'ad', tone: 'persuasive' }
    );
    console.log('Copy criado:', copyResult.generated_copy);

    console.log('\n⚡ Testando otimização de conteúdo...');
    const optimizationResult = await client.optimizeContent(
      'Aprenda a criar anúncios que vendem',
      'conversion',
      ['anúncios', 'vendas', 'marketing']
    );
    console.log('Conteúdo otimizado:', optimizationResult.optimized_content);

  } catch (error) {
    console.error('❌ Erro:', error.message);
  } finally {
    await client.disconnect();
    if (serverProcess) {
      serverProcess.kill();
    }
    console.log('\n✅ Cliente desconectado');
  }
}

// Executar exemplo se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  exemploUso().catch(console.error);
}

export { GeminiMCPClient };