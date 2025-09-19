/**
 * Configuração do Sentry para Monitoramento de Erros
 * Projeto TRAE - Sistema de Monitoramento e Observabilidade
 */

import * as Sentry from '@sentry/node';
import { nodeProfilingIntegration } from '@sentry/profiling-node';

class SentryConfig {
  constructor() {
    this.isInitialized = false;
  }

  /**
   * Inicializa o Sentry com configurações otimizadas
   */
  initialize() {
    if (this.isInitialized) {
      console.warn('Sentry já foi inicializado');
      return;
    }

    const dsn = process.env.SENTRY_DSN;
    if (!dsn) {
      console.warn('⚠️ SENTRY_DSN não configurado - Monitoramento desabilitado');
      return;
    }

    Sentry.init({
      dsn,
      environment: process.env.NODE_ENV || 'development',
      
      // Performance Monitoring
      tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
      
      // Profiling
      profilesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
      
      integrations: [
        // Profiling integration
        nodeProfilingIntegration(),
        
        // HTTP integration para rastrear requests
        Sentry.httpIntegration({ tracing: true }),
        
        // Express integration (se usando Express)
        Sentry.expressIntegration(),
      ],

      // Configurações de release e versioning
      release: process.env.npm_package_version || '1.0.0',
      
      // Tags globais
      initialScope: {
        tags: {
          component: 'ai-tools-integrator',
          project: 'trae',
        },
      },

      // Filtros de erro
      beforeSend(event, hint) {
        // Filtrar erros conhecidos ou irrelevantes
        const error = hint.originalException;
        
        if (error && error.message) {
          // Ignorar erros de conexão temporários
          if (error.message.includes('ECONNREFUSED') || 
              error.message.includes('ETIMEDOUT')) {
            return null;
          }
          
          // Ignorar erros de API key inválida (já logados)
          if (error.message.includes('API key') || 
              error.message.includes('authentication')) {
            return null;
          }
        }

        return event;
      },

      // Configurações de breadcrumbs
      maxBreadcrumbs: 50,
      
      // Configurações de contexto
      attachStacktrace: true,
      
      // Debug mode para desenvolvimento
      debug: process.env.NODE_ENV === 'development',
    });

    this.isInitialized = true;
    console.log('✅ Sentry inicializado com sucesso');
  }

  /**
   * Captura uma exceção manualmente
   */
  captureException(error, context = {}) {
    if (!this.isInitialized) {
      console.error('Sentry não inicializado:', error);
      return;
    }

    Sentry.withScope((scope) => {
      // Adicionar contexto específico
      if (context.user) scope.setUser(context.user);
      if (context.tags) scope.setTags(context.tags);
      if (context.extra) scope.setExtras(context.extra);
      if (context.level) scope.setLevel(context.level);

      Sentry.captureException(error);
    });
  }

  /**
   * Captura uma mensagem personalizada
   */
  captureMessage(message, level = 'info', context = {}) {
    if (!this.isInitialized) {
      console.log('Sentry não inicializado:', message);
      return;
    }

    Sentry.withScope((scope) => {
      if (context.user) scope.setUser(context.user);
      if (context.tags) scope.setTags(context.tags);
      if (context.extra) scope.setExtras(context.extra);

      Sentry.captureMessage(message, level);
    });
  }

  /**
   * Adiciona breadcrumb para rastreamento
   */
  addBreadcrumb(breadcrumb) {
    if (!this.isInitialized) return;

    Sentry.addBreadcrumb({
      timestamp: Date.now() / 1000,
      ...breadcrumb,
    });
  }

  /**
   * Inicia uma transação para performance monitoring
   */
  startTransaction(name, op = 'custom') {
    if (!this.isInitialized) return null;

    return Sentry.startTransaction({
      name,
      op,
    });
  }

  /**
   * Middleware para Express
   */
  getRequestHandler() {
    if (!this.isInitialized) {
      return (req, res, next) => next();
    }
    return Sentry.Handlers.requestHandler();
  }

  /**
   * Middleware de erro para Express
   */
  getErrorHandler() {
    if (!this.isInitialized) {
      return (err, req, res, next) => next(err);
    }
    return Sentry.Handlers.errorHandler();
  }

  /**
   * Configura contexto do usuário
   */
  setUser(user) {
    if (!this.isInitialized) return;

    Sentry.setUser(user);
  }

  /**
   * Configura tags globais
   */
  setTags(tags) {
    if (!this.isInitialized) return;

    Sentry.setTags(tags);
  }

  /**
   * Configura contexto extra
   */
  setExtras(extras) {
    if (!this.isInitialized) return;

    Sentry.setExtras(extras);
  }

  /**
   * Flush de eventos pendentes (útil antes de encerrar a aplicação)
   */
  async flush(timeout = 2000) {
    if (!this.isInitialized) return true;

    return await Sentry.flush(timeout);
  }

  /**
   * Encerra o Sentry
   */
  async close(timeout = 2000) {
    if (!this.isInitialized) return true;

    const result = await Sentry.close(timeout);
    this.isInitialized = false;
    return result;
  }
}

// Instância singleton
const sentryConfig = new SentryConfig();

// Helpers para uso direto
export const initSentry = () => sentryConfig.initialize();
export const captureException = (error, context) => sentryConfig.captureException(error, context);
export const captureMessage = (message, level, context) => sentryConfig.captureMessage(message, level, context);
export const addBreadcrumb = (breadcrumb) => sentryConfig.addBreadcrumb(breadcrumb);
export const startTransaction = (name, op) => sentryConfig.startTransaction(name, op);
export const setUser = (user) => sentryConfig.setUser(user);
export const setTags = (tags) => sentryConfig.setTags(tags);
export const setExtras = (extras) => sentryConfig.setExtras(extras);
export const getSentryRequestHandler = () => sentryConfig.getRequestHandler();
export const getSentryErrorHandler = () => sentryConfig.getErrorHandler();
export const flushSentry = (timeout) => sentryConfig.flush(timeout);
export const closeSentry = (timeout) => sentryConfig.close(timeout);

export default sentryConfig;