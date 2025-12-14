// import * as z from "zod";
import { createAgent, tool } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { API_KEY, baseURL, modelName as defaultModelName, temperature as defaultTemperature, maxTokens as defaultMaxTokens } from "./config";
import { codeGenerationTool } from "./tools/generateCode";

// Module-scoped singletons
let modelInstance: any = null;
let agentInstance: any = null;

export type ModelOptions = {
    provider?: string; // reserved for future providers (e.g., 'anthropic')
    modelName?: string;
    temperature?: number;
    maxTokens?: number;
    baseURL?: string;
    apiKey?: string;
};

function createModel(opts?: ModelOptions) {
    const modelName = opts?.modelName ?? process.env.MODEL_NAME ?? defaultModelName;
    const temperature = opts?.temperature ?? (process.env.MODEL_TEMPERATURE ? Number(process.env.MODEL_TEMPERATURE) : defaultTemperature);
    const maxTokens = opts?.maxTokens ?? (process.env.MODEL_MAX_TOKENS ? Number(process.env.MODEL_MAX_TOKENS) : defaultMaxTokens);
    const base = opts?.baseURL ?? process.env.MODEL_BASE_URL ?? baseURL;
    const apiKey = opts?.apiKey ?? process.env.API_KEY ?? API_KEY;

    const model = new ChatOpenAI({
        apiKey,
        maxTokens,
        modelName,
        temperature,
        configuration: { baseURL: base },
    });

    return model;
}

function createAgentInstance(opts?: ModelOptions) {
    const model = createModel(opts);
    const agent = createAgent({ model, tools: [codeGenerationTool] });
    return { model, agent };
}

/**
 * Get the singleton agent (creates it on first call).
 */
export function getAgent() {
    if (!agentInstance) {
        const { model, agent } = createAgentInstance();
        modelInstance = model;
        agentInstance = agent;
    }
    return agentInstance;
}

/**
 * Get the underlying model instance.
 */
export function getModel() {
    if (!modelInstance) {
        getAgent();
    }
    return modelInstance;
}

/**
 * Reconfigure and recreate the model/agent singletons.
 * Use with care in production (may interrupt in-flight requests).
 */
export function recreateAgent(opts?: ModelOptions) {
    modelInstance = null;
    agentInstance = null;
    const { model, agent } = createAgentInstance(opts);
    modelInstance = model;
    agentInstance = agent;
    return agentInstance;
}

export default { getAgent, getModel, recreateAgent };
