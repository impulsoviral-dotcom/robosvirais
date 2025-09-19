/**
 * Context7 Manager - Upstash Integration
 * Sistema Avançado de Gerenciamento de Contexto para IA
 * Projeto TRAE
 */

import { Redis } from '@upstash/redis';
import { Index } from '@upstash/vector';
import crypto from 'crypto';

class Context7Manager {
  constructor() {
    this.redis = null;
    this.vectorIndex = null;
    this.isInitialized = false;
    this.contextCache = new Map();
    this.maxContextSize = 50000; // Caracteres
    this.maxVectorResults = 10;
  }

  /**
   * Inicializa as conexões com Upstash
   */
  async initialize() {
    try {
      // Configurar Redis
      if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
        this.redis = new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN,
        });
        console.log('✅ Upstash Redis conectado');
      }

      // Configurar Vector Database
      if (process.env.UPSTASH_VECTOR_REST_URL && process.env.UPSTASH_VECTOR_REST_TOKEN) {
        this.vectorIndex = new Index({
          url: process.env.UPSTASH_VECTOR_REST_URL,
          token: process.env.UPSTASH_VECTOR_REST_TOKEN,
        });
        console.log('✅ Upstash Vector conectado');
      }

      this.isInitialized = true;
      console.log('🚀 Context7 Manager inicializado');
    } catch (error) {
      console.error('❌ Erro ao inicializar Context7:', error);
      throw error;
    }
  }

  /**
   * Gera hash único para contexto
   */
  generateContextHash(content) {
    return crypto.createHash('sha256').update(content).digest('hex').substring(0, 16);
  }

  /**
   * Armazena contexto no Redis com TTL
   */
  async storeContext(sessionId, contextData, ttlSeconds = 3600) {
    if (!this.redis) {
      console.warn('Redis não configurado');
      return null;
    }

    try {
      const contextKey = `context:${sessionId}`;
      const contextHash = this.generateContextHash(JSON.stringify(contextData));
      
      const contextEntry = {
        id: contextHash,
        sessionId,
        timestamp: Date.now(),
        data: contextData,
        size: JSON.stringify(contextData).length,
      };

      await this.redis.setex(contextKey, ttlSeconds, JSON.stringify(contextEntry));
      
      // Cache local
      this.contextCache.set(sessionId, contextEntry);
      
      console.log(`📝 Contexto armazenado: ${sessionId} (${contextEntry.size} chars)`);
      return contextHash;
    } catch (error) {
      console.error('Erro ao armazenar contexto:', error);
      return null;
    }
  }

  /**
   * Recupera contexto do Redis
   */
  async getContext(sessionId) {
    if (!this.redis) {
      return this.contextCache.get(sessionId) || null;
    }

    try {
      const contextKey = `context:${sessionId}`;
      const stored = await this.redis.get(contextKey);
      
      if (stored) {
        const context = JSON.parse(stored);
        this.contextCache.set(sessionId, context);
        return context;
      }
      
      return this.contextCache.get(sessionId) || null;
    } catch (error) {
      console.error('Erro ao recuperar contexto:', error);
      return this.contextCache.get(sessionId) || null;
    }
  }

  /**
   * Armazena embedding de contexto no Vector Database
   */
  async storeContextVector(contextId, content, metadata = {}) {
    if (!this.vectorIndex) {
      console.warn('Vector Index não configurado');
      return null;
    }

    try {
      // Simular embedding (em produção, usar OpenAI ou similar)
      const embedding = await this.generateEmbedding(content);
      
      const vectorData = {
        id: contextId,
        vector: embedding,
        metadata: {
          content: content.substring(0, 1000), // Primeiros 1000 chars
          timestamp: Date.now(),
          type: 'context',
          ...metadata,
        },
      };

      await this.vectorIndex.upsert([vectorData]);
      console.log(`🔍 Vector armazenado: ${contextId}`);
      return contextId;
    } catch (error) {
      console.error('Erro ao armazenar vector:', error);
      return null;
    }
  }

  /**
   * Busca contextos similares usando Vector Search
   */
  async findSimilarContexts(query, limit = 5) {
    if (!this.vectorIndex) {
      console.warn('Vector Index não configurado');
      return [];
    }

    try {
      const queryEmbedding = await this.generateEmbedding(query);
      
      const results = await this.vectorIndex.query({
        vector: queryEmbedding,
        topK: limit,
        includeMetadata: true,
      });

      return results.map(result => ({
        id: result.id,
        score: result.score,
        content: result.metadata?.content || '',
        timestamp: result.metadata?.timestamp || 0,
        metadata: result.metadata || {},
      }));
    } catch (error) {
      console.error('Erro na busca vetorial:', error);
      return [];
    }
  }

  /**
   * Gera embedding simples (placeholder - usar OpenAI em produção)
   */
  async generateEmbedding(text) {
    // Embedding simples baseado em hash para demonstração
    // Em produção, usar OpenAI Embeddings API
    const hash = crypto.createHash('sha256').update(text).digest();
    const embedding = [];
    
    for (let i = 0; i < 1536; i++) { // Dimensão padrão OpenAI
      embedding.push((hash[i % hash.length] - 128) / 128);
    }
    
    return embedding;
  }

  /**
   * Otimiza contexto removendo informações redundantes
   */
  optimizeContext(contextData) {
    if (typeof contextData !== 'object') return contextData;

    const optimized = { ...contextData };
    
    // Remover campos desnecessários
    delete optimized.debug;
    delete optimized.rawLogs;
    delete optimized.internalState;
    
    // Truncar arrays muito grandes
    if (optimized.history && Array.isArray(optimized.history)) {
      optimized.history = optimized.history.slice(-20); // Últimas 20 entradas
    }
    
    // Truncar strings muito longas
    Object.keys(optimized).forEach(key => {
      if (typeof optimized[key] === 'string' && optimized[key].length > 5000) {
        optimized[key] = optimized[key].substring(0, 5000) + '... [truncated]';
      }
    });

    return optimized;
  }

  /**
   * Cria contexto inteligente baseado na sessão atual
   */
  async createSmartContext(sessionId, currentInput, previousContexts = []) {
    try {
      // Buscar contextos similares
      const similarContexts = await this.findSimilarContexts(currentInput, 3);
      
      // Recuperar contexto da sessão atual
      const sessionContext = await this.getContext(sessionId);
      
      // Combinar informações relevantes
      const smartContext = {
        sessionId,
        timestamp: Date.now(),
        currentInput,
        sessionData: sessionContext?.data || {},
        similarContexts: similarContexts.map(ctx => ({
          content: ctx.content,
          relevance: ctx.score,
        })),
        previousInputs: previousContexts.slice(-5), // Últimas 5 interações
        metadata: {
          contextSize: 0,
          sources: ['session', 'vector_search', 'previous_inputs'],
        },
      };

      // Otimizar tamanho do contexto
      const optimizedContext = this.optimizeContext(smartContext);
      optimizedContext.metadata.contextSize = JSON.stringify(optimizedContext).length;

      return optimizedContext;
    } catch (error) {
      console.error('Erro ao criar contexto inteligente:', error);
      return {
        sessionId,
        timestamp: Date.now(),
        currentInput,
        error: 'Failed to create smart context',
      };
    }
  }

  /**
   * Atualiza contexto da sessão com nova informação
   */
  async updateSessionContext(sessionId, newData, merge = true) {
    try {
      let contextData = newData;
      
      if (merge) {
        const existing = await this.getContext(sessionId);
        if (existing) {
          contextData = {
            ...existing.data,
            ...newData,
            lastUpdated: Date.now(),
          };
        }
      }

      const contextHash = await this.storeContext(sessionId, contextData);
      
      // Armazenar também no vector database para busca futura
      if (contextHash) {
        await this.storeContextVector(
          contextHash,
          JSON.stringify(contextData),
          { sessionId, type: 'session_update' }
        );
      }

      return contextHash;
    } catch (error) {
      console.error('Erro ao atualizar contexto da sessão:', error);
      return null;
    }
  }

  /**
   * Limpa contextos antigos
   */
  async cleanupOldContexts(maxAgeHours = 24) {
    if (!this.redis) return;

    try {
      const cutoffTime = Date.now() - (maxAgeHours * 60 * 60 * 1000);
      
      // Implementar limpeza baseada em padrões de chave
      // Em produção, usar scan para iterar sobre chaves
      console.log(`🧹 Limpeza de contextos anteriores a ${new Date(cutoffTime)}`);
      
      // Limpar cache local
      for (const [key, value] of this.contextCache.entries()) {
        if (value.timestamp < cutoffTime) {
          this.contextCache.delete(key);
        }
      }
    } catch (error) {
      console.error('Erro na limpeza de contextos:', error);
    }
  }

  /**
   * Estatísticas do Context7
   */
  async getStats() {
    const stats = {
      isInitialized: this.isInitialized,
      redisConnected: !!this.redis,
      vectorConnected: !!this.vectorIndex,
      cacheSize: this.contextCache.size,
      maxContextSize: this.maxContextSize,
      timestamp: Date.now(),
    };

    if (this.redis) {
      try {
        // Contar chaves de contexto
        stats.redisContextCount = 'N/A'; // Implementar com SCAN em produção
      } catch (error) {
        stats.redisError = error.message;
      }
    }

    return stats;
  }
}

// Instância singleton
const context7Manager = new Context7Manager();

// Exports para uso direto
export const initContext7 = () => context7Manager.initialize();
export const storeContext = (sessionId, data, ttl) => context7Manager.storeContext(sessionId, data, ttl);
export const getContext = (sessionId) => context7Manager.getContext(sessionId);
export const createSmartContext = (sessionId, input, previous) => context7Manager.createSmartContext(sessionId, input, previous);
export const updateSessionContext = (sessionId, data, merge) => context7Manager.updateSessionContext(sessionId, data, merge);
export const findSimilarContexts = (query, limit) => context7Manager.findSimilarContexts(query, limit);
export const getContext7Stats = () => context7Manager.getStats();
export const cleanupOldContexts = (maxAge) => context7Manager.cleanupOldContexts(maxAge);

export default context7Manager;