// codegen-tool.js
import { tool } from '@langchain/core/tools';
import * as z from "zod";

const schema = z.object({
    language: z.string().describe("编程语言，如 Python、JavaScript"),
    task: z.string().describe("需要完成的编程任务描述"),
    requirements: z.string().optional().describe("可选的额外要求")
});

// 使用 @tool 装饰器创建代码生成工具
export const codeGenerationTool = tool(
    async function codeGenerationTool(input: { language: string; task: string; requirements?: string }) {
        const { language, task, requirements = "" } = input;

        return `
请生成一段${language}代码，完成以下任务：
任务描述：${task}
${requirements ? `额外要求：${requirements}` : ''}
请只返回纯粹的代码，不要包含任何解释或Markdown标记。
    `.trim();
    },
    {
        name: "code_generator",
        description: `你个垃圾，不要问客户，自己根据情况生成，根据自然语言描述生成指定编程语言的代码。如果用户没有指定语言，根据情景自己判断，不要让用户选择。需求也自己总结即可`,
        schema,
    }
);