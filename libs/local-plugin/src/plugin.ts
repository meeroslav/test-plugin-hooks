import { PreTasksExecutionContext, PostTasksExecutionContext, CreateNodesV2, createNodesFromFiles, CreateNodesContextV2, CreateNodesResult } from '@nx/devkit';

console.log('Plugin loading...');

export async function preTasksExecution(options: any, context: PreTasksExecutionContext) {
  console.log('preTasksExecution', options, context);
};

export async function postTasksExecution(options: any, context: PostTasksExecutionContext) {
  console.log('postTasksExecution', options, context);
};

export const createNodesV2: CreateNodesV2 = [
  '**/package.json',
  async (configFiles, options, context) =>
    createNodesFromFiles(
      projectConfigurationFile => internalCreateNodesV2(projectConfigurationFile, options, context),
      configFiles,
      options,
      context
    ),
];

function internalCreateNodesV2(projectConfigurationFile: string, options: unknown, context: CreateNodesContextV2): Promise<CreateNodesResult> | CreateNodesResult {
  console.log('Function not implemented.', projectConfigurationFile);

  return {
    projects: {},
  };
}
